
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ShoppingCart, Menu as MenuIcon, X, Plus, Minus, Send, Phone, Star, Sparkles, ChefHat, Play, MessageCircle, ArrowRight, Home, Users, UtensilsCrossed, CreditCard } from 'lucide-react';
import { PIZZAS, INITIAL_REVIEWS, CHEFS, HOUSE_GALLERY } from './constants';
import { Pizza, CartItem, Review } from './types';
import { GoogleGenAI, Type } from "@google/genai";

const WHATSAPP_NUMBER = "5511999999999";

const openWhatsApp = (msg: string) => {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
};

const Navbar: React.FC<{ cartCount: number, onOpenCart: () => void }> = ({ cartCount, onOpenCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const links = [
    { label: "Início", href: "#inicio" },
    { label: "Cardápio", href: "#cardapio" },
    { label: "Cozinha", href: "#cozinha" },
    { label: "A Casa", href: "#sobre" },
    { label: "Avaliações", href: "#avaliacoes" }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-neutral-950/90 backdrop-blur-xl border-b border-neutral-900 transition-all duration-300 h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ChefHat className="text-amber-500 w-8 h-8" />
          <span className="text-2xl font-serif font-bold text-white uppercase tracking-tighter">
            BELLA <span className="text-amber-500">NOTTE</span>
          </span>
        </div>
        
        <div className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)} className="hover:text-amber-500 transition-colors">{l.label}</a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={onOpenCart} className="relative p-2 text-white hover:text-amber-500 transition-colors">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-black text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-white">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden absolute top-20 left-0 w-full bg-neutral-950 border-b border-neutral-900 transition-all duration-300 ${isMobileMenuOpen ? 'max-h-screen' : 'max-h-0'} overflow-hidden`}>
        <div className="p-8 flex flex-col gap-6 text-center">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)} className="text-white text-sm font-black uppercase tracking-widest">{l.label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'Tudo' | 'Tradicional' | 'Gourmet' | 'Doce'>('Tudo');
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Review form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formComment, setFormComment] = useState("");
  const [formRating, setFormRating] = useState(5);

  const addToCart = (pizza: Pizza) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === pizza.id);
      if (existing) return prev.map(item => item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...pizza, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item).filter(item => item.quantity > 0));
  };

  const cartTotal = useMemo(() => cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0), [cart]);
  const filteredPizzas = useMemo(() => activeCategory === 'Tudo' ? PIZZAS : PIZZAS.filter(p => p.category === activeCategory), [activeCategory]);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlayingVideo) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlayingVideo(!isPlayingVideo);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: Date.now().toString(),
      name: formName,
      email: formEmail,
      phone: formPhone,
      comment: formComment,
      rating: formRating,
      date: new Date().toLocaleDateString('pt-BR')
    };
    
    // Simulating sending data to pizzeria's email
    console.log("Enviando avaliação para o sistema da Bella Notte...", newReview);
    setReviews([newReview, ...reviews]);
    alert("Obrigado, " + formName + "! Sua avaliação foi enviada diretamente para nossa equipe.");
    
    // Reset form
    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setFormComment("");
    setFormRating(5);
  };

  const handleMercadoPago = () => {
    alert("Redirecionando para o ambiente seguro do Mercado Pago...");
    window.open("https://www.mercadopago.com.br", "_blank");
  };

  const handleWhatsAppPay = () => {
    const message = `Olá! Gostaria de finalizar meu pedido de R$ ${cartTotal} e pagar via WhatsApp/PIX. Itens: ${cart.map(i => `${i.quantity}x ${i.name}`).join(', ')}`;
    openWhatsApp(message);
  };

  return (
    <div className="bg-neutral-950 min-h-screen text-white selection:bg-amber-500 selection:text-black">
      <Navbar cartCount={cart.reduce((acc, c) => acc + c.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} />

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-60 saturate-150 brightness-110" 
            alt="Pizzaria Bella Notte" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-neutral-950"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-7xl sm:text-9xl font-serif font-bold mb-8 tracking-tighter animate-in fade-in slide-in-from-bottom-10 duration-1000">
            A Arte da <span className="text-amber-500 italic">Pizza</span>
          </h1>
          <p className="text-neutral-300 text-lg sm:text-2xl mb-12 font-light max-w-2xl mx-auto">Experiência gastronômica vibrante com o autêntico sabor da Itália.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => openWhatsApp("Olá! Quero pedir agora.")} className="bg-amber-500 text-black px-12 py-5 font-black uppercase tracking-widest text-[11px] shadow-2xl hover:bg-amber-400 active:scale-95 transition-all">Fazer Pedido Agora</button>
            <button onClick={(e) => {
              e.preventDefault();
              document.querySelector('#cardapio')?.scrollIntoView({ behavior: 'smooth' });
            }} className="border border-white/20 text-white px-12 py-5 font-black uppercase tracking-widest text-[11px] hover:bg-white hover:text-black transition-all">Ver Cardápio</button>
          </div>
        </div>
      </section>

      {/* Cardápio Section */}
      <section id="cardapio" className="py-24 sm:py-32 px-4 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Gourmet Selection</span>
            <h2 className="text-4xl sm:text-6xl font-serif mb-8">Nossas Pizzas</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {['Tudo', 'Tradicional', 'Gourmet', 'Doce'].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat as any)}
                  className={`px-8 py-3 border transition-all text-[10px] font-black uppercase tracking-widest ${activeCategory === cat ? 'bg-amber-500 border-amber-500 text-black shadow-xl shadow-amber-500/20' : 'text-neutral-500 border-neutral-900 hover:text-white'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredPizzas.map(pizza => (
              <div key={pizza.id} className="group bg-neutral-900 border border-neutral-800 overflow-hidden hover:border-amber-500/40 transition-all rounded-sm shadow-lg">
                <div className="h-64 overflow-hidden relative cursor-pointer" onClick={() => addToCart(pizza)}>
                  <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover saturate-150 brightness-110 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                    <span className="bg-amber-500 text-black px-4 py-2 text-[10px] font-black uppercase tracking-widest shadow-xl">Adicionar</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-serif font-bold group-hover:text-amber-500 transition-colors leading-tight">{pizza.name}</h3>
                    <span className="text-amber-500 font-black text-sm whitespace-nowrap">R$ {pizza.price}</span>
                  </div>
                  <p className="text-neutral-500 text-xs font-light leading-relaxed mb-6 h-10 overflow-hidden italic">"{pizza.description}"</p>
                  <div className="flex gap-2">
                    <button onClick={() => addToCart(pizza)} className="flex-1 py-3 bg-neutral-950 border border-neutral-800 text-neutral-400 text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">Add Cesta</button>
                    <button onClick={() => openWhatsApp(`Olá! Gostaria de pedir agora a pizza ${pizza.name}`)} className="flex-1 py-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[9px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-black transition-all">WhatsApp</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cozinha Section */}
      <section id="cozinha" className="py-24 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-6xl font-serif mb-4">Mestres Pizzaiolos</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group rounded-sm overflow-hidden shadow-2xl border border-neutral-800">
              <video 
                ref={videoRef}
                className="w-full aspect-video object-cover saturate-150"
                poster="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200"
                loop muted
              >
                <source src="https://player.vimeo.com/external/370331493.sd.mp4?s=27d73983da3e144a1e944d67356247072e17163f&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
              </video>
              <div className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity ${isPlayingVideo ? 'opacity-0' : 'opacity-100'}`}>
                <button onClick={toggleVideo} className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </button>
              </div>
            </div>
            <div className="space-y-12">
              {CHEFS.map(chef => (
                <div key={chef.name} className="flex gap-6 items-center border-b border-neutral-900 pb-8">
                  <img src={chef.image} className="w-24 h-24 rounded-full object-cover saturate-150 border-2 border-amber-500/20" alt={chef.name} />
                  <div>
                    <h4 className="text-xl font-serif font-bold text-white">{chef.name}</h4>
                    <span className="text-amber-500 text-[10px] font-black uppercase tracking-widest block mb-2">{chef.role}</span>
                    <p className="text-neutral-400 text-sm font-light italic leading-relaxed">{chef.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* A Casa Section (Sobre) */}
      <section id="sobre" className="py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Nossa Estrutura</span>
            <h2 className="text-4xl sm:text-6xl font-serif mb-4">A Casa Bella Notte</h2>
            <div className="w-20 h-1 bg-amber-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOUSE_GALLERY.map((img, i) => (
              <div key={i} className="overflow-hidden shadow-2xl rounded-sm group">
                <img src={img} className="w-full h-80 object-cover saturate-150 brightness-110 group-hover:scale-110 transition-transform duration-700" alt="Ambiente" />
              </div>
            ))}
          </div>
          <div className="mt-16 text-center max-w-3xl mx-auto space-y-6">
            <p className="text-neutral-400 font-light text-lg">Localizado nos Jardins, nosso ambiente une a rusticidade das pizzarias napolitanas com a sofisticação da arquitetura moderna. Cada detalhe foi pensado para criar uma atmosfera de puro luxo.</p>
            <button onClick={() => openWhatsApp("Olá! Gostaria de reservar uma mesa.")} className="inline-flex items-center gap-3 bg-white text-black px-12 py-5 font-black uppercase tracking-widest text-[10px] hover:bg-amber-500 transition-colors active:scale-95">Reservar Mesa <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* Avaliações Section */}
      <section id="avaliacoes" className="py-24 bg-neutral-900/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-6xl font-serif mb-4">Sua Experiência</h2>
            <p className="text-neutral-500 uppercase tracking-[0.3em] text-[10px] font-black">A voz de quem nos honra com a visita</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {reviews.map(review => (
              <div key={review.id} className="bg-neutral-950 p-10 border border-neutral-900 rounded-sm">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-amber-500 fill-current' : 'text-neutral-800'}`} />)}
                </div>
                <p className="text-neutral-300 font-light italic mb-8 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center justify-between border-t border-neutral-900 pt-6">
                  <div className="flex flex-col">
                    <span className="text-white font-serif font-bold">{review.name}</span>
                    <span className="text-neutral-600 text-[9px] uppercase font-bold tracking-widest">{review.email}</span>
                  </div>
                  <span className="text-neutral-700 text-[10px] font-bold uppercase">{review.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Review Form */}
          <div className="max-w-2xl mx-auto bg-neutral-900 p-8 sm:p-12 border border-neutral-800 shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-center mb-10 uppercase tracking-widest">Deixe sua Avaliação</h3>
            <form onSubmit={handleReviewSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase font-black tracking-widest text-neutral-500 mb-2 block">Primeiro Nome</label>
                  <input required value={formName} onChange={e => setFormName(e.target.value)} type="text" className="w-full bg-neutral-950 border border-neutral-800 p-4 text-sm outline-none focus:border-amber-500 transition-colors" placeholder="Ex: João" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-black tracking-widest text-neutral-500 mb-2 block">Celular / WhatsApp</label>
                  <input required value={formPhone} onChange={e => setFormPhone(e.target.value)} type="tel" className="w-full bg-neutral-950 border border-neutral-800 p-4 text-sm outline-none focus:border-amber-500 transition-colors" placeholder="(11) 99999-9999" />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase font-black tracking-widest text-neutral-500 mb-2 block">Seu E-mail</label>
                <input required value={formEmail} onChange={e => setFormEmail(e.target.value)} type="email" className="w-full bg-neutral-950 border border-neutral-800 p-4 text-sm outline-none focus:border-amber-500 transition-colors" placeholder="contato@exemplo.com" />
              </div>
              <div>
                <label className="text-[10px] uppercase font-black tracking-widest text-neutral-500 mb-2 block">Nota (1 a 5)</label>
                <div className="flex gap-4">
                  {[1, 2, 3, 4, 5].map(num => (
                    <button type="button" key={num} onClick={() => setFormRating(num)} className={`flex-1 py-3 border transition-all font-black text-xs ${formRating === num ? 'bg-amber-500 border-amber-500 text-black' : 'border-neutral-800 text-neutral-500 hover:text-white'}`}>{num}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase font-black tracking-widest text-neutral-500 mb-2 block">Seu Comentário</label>
                <textarea required value={formComment} onChange={e => setFormComment(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 p-4 text-sm h-32 outline-none focus:border-amber-500 transition-colors resize-none" placeholder="Conte-nos sua experiência..."></textarea>
              </div>
              <button type="submit" className="w-full bg-amber-500 text-black py-5 font-black uppercase text-xs tracking-[0.2em] shadow-xl active:scale-95 transition-all">Enviar Avaliação para a Pizzaria</button>
            </form>
          </div>
        </div>
      </section>

      {/* Cart Sidebar */}
      <div className={`fixed inset-0 z-[200] transition-opacity duration-500 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-neutral-950/90 backdrop-blur-md" onClick={() => setIsCartOpen(false)}></div>
        <div className={`absolute top-0 right-0 w-full sm:max-w-md h-full bg-neutral-950 shadow-2xl transition-transform duration-500 border-l border-neutral-900 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col h-full">
            <div className="p-8 border-b border-neutral-900 flex items-center justify-between">
              <h2 className="text-2xl font-serif font-bold uppercase">Sua Cesta</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-neutral-500 hover:text-white"><X className="w-8 h-8" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? <p className="text-neutral-600 text-center py-20 italic">Sua cesta está vazia.</p> : cart.map(item => (
                <div key={item.id} className="flex gap-6 border-b border-neutral-900 pb-8">
                  <img src={item.image} className="w-24 h-24 object-cover saturate-150 rounded-sm" alt={item.name} />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-serif font-bold text-white text-lg">{item.name}</h4>
                      <span className="text-amber-500 font-black text-sm whitespace-nowrap">R$ {item.price * item.quantity}</span>
                    </div>
                    <div className="flex items-center border border-neutral-800 w-fit">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-2 text-neutral-500 hover:text-white"><Minus className="w-3 h-3" /></button>
                      <span className="px-4 text-xs font-bold text-white">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-2 text-neutral-500 hover:text-white"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="p-8 border-t border-neutral-900 bg-neutral-900/20 space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-neutral-500 font-black uppercase text-[10px] tracking-widest">Subtotal</span>
                  <span className="text-3xl font-serif font-bold">R$ {cartTotal}</span>
                </div>
                <div className="flex flex-col gap-3">
                   <button onClick={handleWhatsAppPay} className="w-full bg-amber-500 text-black py-4 font-black uppercase text-[10px] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2">Pagar via WhatsApp / PIX <Phone className="w-3.5 h-3.5" /></button>
                   <button onClick={handleMercadoPago} className="w-full bg-blue-600 text-white py-4 font-black uppercase text-[10px] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-blue-500 transition-colors"><CreditCard className="w-3.5 h-3.5" /> Pagar com Mercado Pago</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="bg-neutral-950 border-t border-neutral-900 py-24 px-4 text-center">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          <div className="space-y-6">
            <h4 className="text-white font-serif text-2xl font-bold">Bella Notte</h4>
            <p className="text-neutral-500 text-sm italic leading-relaxed">"O sabor da verdadeira paixão italiana em cada detalhe artesanal."</p>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-serif text-2xl font-bold">Horários</h4>
            <div className="text-neutral-500 text-sm space-y-2">
              <p>Ter - Qui: 18:00 - 23:30</p>
              <p>Sex - Sáb: 18:00 - 01:00</p>
              <p>Domingo: 18:00 - 00:00</p>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-serif text-2xl font-bold">Localização</h4>
            <p className="text-neutral-500 text-sm">Av. Paulista, 1000 - Jardins, SP</p>
            <button className="text-amber-500 text-[10px] font-black uppercase tracking-widest border-b border-amber-500/20 pb-1">Ver no Maps</button>
          </div>
        </div>
        <p className="text-neutral-800 text-[9px] uppercase font-black tracking-widest">© 2024 Bella Notte Pizzaria Gourmet - Premium Dining Experience</p>
      </footer>

      {/* Botão WhatsApp Pulsante */}
      <div className="fixed bottom-8 right-8 z-[110]">
        <button onClick={() => openWhatsApp("Olá! Gostaria de fazer um pedido imediato.")} className="bg-green-500 text-white w-16 h-16 rounded-full flex items-center justify-center shadow-3xl animate-pulse-custom active:scale-90 transition-transform">
          <Phone className="w-8 h-8 fill-current" />
        </button>
      </div>
    </div>
  );
}
