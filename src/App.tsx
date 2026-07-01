import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  CheckCircle2,
  Lock,
  ShieldCheck,
  ArrowRight,
  Clock,
  Plus,
  Minus,
  Info,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Coins,
  Award,
  Users,
  Smartphone,
  HeartHandshake,
  BookOpen,
  Sparkles,
  Star,
  ThumbsUp,
  Check,
  CreditCard,
  QrCode,
  FileText,
  AlertCircle
} from 'lucide-react';

// Interfaces
interface Testimonial {
  id: number;
  name: string;
  age: number;
  role: string;
  rating: number;
  text: string;
  extraIncome: string;
  avatar: string;
  likes: number;
  hasLiked?: boolean;
}

export default function App() {
  // Page States
  const [isAnnual, setIsAnnual] = useState<boolean>(false); // Switch between à vista (false) and parcelado (true)
  const [showCheckout, setShowCheckout] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'processing' | 'success'>('form');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card' | 'boleto'>('pix');
  const [scarcityTimer, setScarcityTimer] = useState<number>(899); // 14:59 in seconds
  const [stickyVisible, setStickyVisible] = useState<boolean>(false);
  
  // Testimonials Filters & Custom Input
  const [selectedRating, setSelectedRating] = useState<number | 'all'>('all');
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: 1,
      name: "Mariana Costa",
      age: 34,
      role: "Mãe e Assistente Administrativa (CLT)",
      rating: 5,
      text: "O método me ajudou a respirar! Consegui fazer R$ 450 extra no primeiro mês vendendo o que estava parado em casa e fazendo pequenas tarefas. Paguei a conta de energia e fiz compras sem aperto. Recomendo muito para quem precisa de alívio no fim do mês.",
      extraIncome: "+ R$ 450,00/mês",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120",
      likes: 42,
    },
    {
      id: 2,
      name: "Thiago Souza",
      age: 22,
      role: "Universitário",
      rating: 5,
      text: "Como estudante, a grana é sempre curta. Dedicando uns 40 minutos por dia em duas plataformas do guia, consegui acumular R$ 620 no mês passado. Já garante meu aluguel e o lanche! Incrível a velocidade do método.",
      extraIncome: "+ R$ 620,00/mês",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120&h=120",
      likes: 29,
    },
    {
      id: 3,
      name: "Roberto Mendes",
      age: 41,
      role: "Motorista de Aplicativo",
      rating: 4,
      text: "O combustível subiu e sobrou menos no bolso. Esse guia me mostrou aplicativos que eu nem sabia que pagavam por indicação e microtarefas rápidas. Fiz R$ 850 de renda extra rodando menos horas no carro.",
      extraIncome: "+ R$ 850,00/mês",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120",
      likes: 18,
    }
  ]);
  const [newReviewName, setNewReviewName] = useState<string>('');
  const [newReviewRole, setNewReviewRole] = useState<string>('');
  const [newReviewText, setNewReviewText] = useState<string>('');
  const [newReviewRating, setNewReviewRating] = useState<number>(5);
  const [newReviewIncome, setNewReviewIncome] = useState<string>('');
  const [newReviewSubmitted, setNewReviewSubmitted] = useState<boolean>(false);

  // Calculator States
  const [calcMinutes, setCalcMinutes] = useState<number>(45);
  const [calcStrategy, setCalcStrategy] = useState<'micro' | 'selling' | 'cashback' | 'intermediary'>('micro');

  // FAQ states
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Checkout Form States
  const [buyerName, setBuyerName] = useState<string>('');
  const [buyerEmail, setBuyerEmail] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardHolder, setCardHolder] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvv, setCardCvv] = useState<string>('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Scarcity Timer Countdown Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setScarcityTimer((prev) => {
        if (prev <= 1) {
          return 899; // Loop back to 14:59 to maintain continuous urgency
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sticky CTA bar visibility on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setStickyVisible(true);
      } else {
        setStickyVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Format timer
  const formattedTimer = useMemo(() => {
    const minutes = Math.floor(scarcityTimer / 60);
    const seconds = scarcityTimer % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }, [scarcityTimer]);

  // Handle accordion toggle
  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  // Calculator Logic
  const calculatedIncome = useMemo(() => {
    // Base returns per minute per strategy
    const multipliers = {
      micro: 8.5,       // Microtasks yield solid steady return
      selling: 14.0,    // Selling unused items has high early return
      cashback: 6.0,    // Cashback is standard
      intermediary: 19.5 // Intermediation scales very high
    };
    
    const baseVal = calcMinutes * multipliers[calcStrategy];
    // Add minor random-looking variation based on strategy to feel realistic
    const monthlyTotal = Math.round(baseVal + (calcMinutes * 1.2));
    
    // Cap results realistically
    const finalVal = Math.min(Math.max(monthlyTotal, 180), 2200);
    return finalVal;
  }, [calcMinutes, calcStrategy]);

  const paybackDays = useMemo(() => {
    // Calculate how many days of applying the method to pay off R$ 97
    const dailyIncome = calculatedIncome / 30;
    const days = Math.ceil(97 / dailyIncome);
    return Math.max(days, 1);
  }, [calculatedIncome]);

  // Interactive Review Likes
  const handleLikeReview = (id: number) => {
    setTestimonials(prev => prev.map(t => {
      if (t.id === id) {
        const isLiked = !t.hasLiked;
        return {
          ...t,
          likes: isLiked ? t.likes + 1 : t.likes - 1,
          hasLiked: isLiked
        };
      }
      return t;
    }));
  };

  // Review Filter
  const filteredTestimonials = useMemo(() => {
    if (selectedRating === 'all') return testimonials;
    return testimonials.filter(t => t.rating === selectedRating);
  }, [testimonials, selectedRating]);

  // Handle Review Submit
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewText) {
      alert("Por favor, preencha seu nome e depoimento.");
      return;
    }
    setNewReviewSubmitted(true);
    setTimeout(() => {
      const newTestimonial: Testimonial = {
        id: Date.now(),
        name: newReviewName,
        age: 28,
        role: newReviewRole || "Membro Oficial",
        rating: newReviewRating,
        text: newReviewText,
        extraIncome: newReviewIncome ? `+ R$ ${newReviewIncome}/mês` : "+ R$ 380,00/mês",
        avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&q=80&w=120&h=120`,
        likes: 0
      };
      setTestimonials(prev => [newTestimonial, ...prev]);
      setNewReviewName('');
      setNewReviewRole('');
      setNewReviewText('');
      setNewReviewIncome('');
      setNewReviewSubmitted(false);
    }, 1000);
  };

  // Validate and submit simulated purchase
  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!buyerName.trim()) errors.buyerName = "Nome completo é obrigatório";
    if (!buyerEmail.trim() || !buyerEmail.includes('@')) errors.buyerEmail = "E-mail válido é obrigatório";

    if (paymentMethod === 'card') {
      if (!cardNumber.replace(/\s/g, '')) errors.cardNumber = "Número do cartão inválido";
      if (!cardHolder.trim()) errors.cardHolder = "Nome do titular é obrigatório";
      if (!cardExpiry.trim()) errors.cardExpiry = "Validade necessária";
      if (cardCvv.length < 3) errors.cardCvv = "CVV inválido";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setCheckoutStep('processing');

    setTimeout(() => {
      setCheckoutStep('success');
    }, 2000);
  };

  return (
    <div id="sales-page-root" className="min-h-screen bg-[#F3F4F6] font-sans selection:bg-brand-green selection:text-white">
      
      {/* 1. SCARCITY ALERT BANNER */}
      <div id="scarcity-top-banner" className="bg-brand-green text-white py-2.5 px-4 text-center text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-all">
        <Clock className="w-4 h-4 animate-pulse shrink-0 text-emerald-100" />
        <span>OFERTA DE LANÇAMENTO EXCLUSIVA: Restam poucas vagas com desconto de 67%.</span>
        <span className="bg-black/35 text-white py-0.5 px-2.5 rounded-full font-mono text-sm shadow-inner ml-1 tracking-wider">
          {formattedTimer}
        </span>
      </div>

      {/* STICKY ACCENT MENU / HEADER */}
      <header id="main-header" className="bg-white border-b border-slate-200/80 py-4 px-6 sticky top-0 z-30 shadow-xs backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg md:text-xl text-brand-dark tracking-tight flex items-center gap-1.5">
              💰 <span className="text-brand-green">RENDA MESTRE</span>
              <span className="hidden sm:inline-block text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md ml-1 text-xs uppercase">
                Acesso Seguro
              </span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#o-que-vai-receber" className="hover:text-brand-green transition-colors">Conteúdo</a>
            <a href="#por-que-funciona" className="hover:text-brand-green transition-colors">Vantagens</a>
            <a href="#simulador" className="hover:text-brand-green transition-colors">Simulador</a>
            <a href="#depoimentos" className="hover:text-brand-green transition-colors">Depoimentos</a>
            <a href="#faq" className="hover:text-brand-green transition-colors">Dúvidas</a>
          </div>

          <div>
            <a
              id="header-cta-btn"
              href="https://pay.kiwify.com.br/BZgjAdK"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-green hover:bg-emerald-700 text-white font-bold text-xs md:text-sm py-2 px-4 md:px-5 rounded-lg transition-all transform hover:scale-[1.02] shadow-[0_4px_12px_rgba(16,185,129,0.2)] flex items-center gap-1.5 cursor-pointer"
            >
              Garantir Minha Vaga
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section id="hero-section" className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-6 overflow-hidden bg-gradient-to-b from-white via-[#F9FAFB] to-[#F3F4F6]">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          
          <div className="inline-flex items-center gap-2 bg-[#F0FDF4] border border-[#DCFCE7] rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-brand-green" />
            <span className="text-xs md:text-sm text-brand-green font-bold uppercase tracking-wider">
              Acesso 100% Digital e Vitalício
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-dark tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Respire aliviado no fim do mês com uma <span className="text-brand-green">nova fonte de renda</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#4B5563] font-normal max-w-3xl mx-auto leading-relaxed mb-10">
            Descubra o passo a passo simples para acumular renda extra sem precisar de grandes investimentos ou conhecimentos técnicos. Coloque <span className="text-brand-dark font-bold">de R$ 500 a R$ 1.500 a mais na sua conta</span> todos os meses dedicando apenas 30 minutos por dia.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 mb-10">
            <a
              id="hero-cta-main"
              href="https://pay.kiwify.com.br/BZgjAdK"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full max-w-md bg-accent hover:bg-brand-green text-white font-bold text-base md:text-lg py-4 md:py-5 px-8 rounded-xl shadow-[0_10px_15px_-3px_rgba(16,185,129,0.3)] transition-all transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-3 relative overflow-hidden uppercase tracking-wide"
            >
              <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
              Quero meu acesso agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Trust and safety indicators */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4.5 h-4.5 text-brand-green" /> Acesso imediato e seguro
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-green" /> Garantia risco zero de 7 dias
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-4.5 h-4.5 text-brand-green" /> Transação 100% protegida
              </span>
            </div>
          </div>

          {/* Value Anchoring Switch Visual */}
          <div className="flex items-center justify-center gap-3 bg-white p-2.5 rounded-xl max-w-xs mx-auto border border-slate-200/80 shadow-xs">
            <span className={`text-xs font-semibold ${!isAnnual ? 'text-brand-green' : 'text-slate-400'}`}>À vista (R$ 97,00)</span>
            <button
              id="pricing-toggle-switch"
              onClick={() => setIsAnnual(!isAnnual)}
              className={`w-11 h-6 rounded-full p-1 transition-colors focus:outline-hidden relative cursor-pointer ${isAnnual ? 'bg-brand-green' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isAnnual ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
            <span className={`text-xs font-semibold ${isAnnual ? 'text-brand-green' : 'text-slate-400'}`}>Até 12x de R$ 9,74</span>
          </div>
        </div>

        {/* Minimal aesthetic background accent elements */}
        <div className="absolute top-1/4 left-5 w-64 h-64 bg-emerald-100/20 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-5 w-80 h-80 bg-teal-100/15 rounded-full filter blur-3xl pointer-events-none" />
      </section>

      {/* 3. SECTION: WHAT YOU WILL RECEIVE */}
      <section id="o-que-vai-receber" className="py-20 md:py-28 px-6 bg-white border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-green bg-[#F0FDF4] px-3.5 py-1.5 rounded-full">
              O Conteúdo do Método
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mt-4 mb-4">
              Tudo o que você precisa para começar a faturar ainda esta semana
            </h2>
            <p className="text-[#4B5563] text-base md:text-lg max-w-2xl mx-auto">
              Um método direto ao ponto, dividido em 4 pilares práticos e testados, desenhados para que você tenha retorno rápido com poucos minutos por dia:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Module 1 */}
            <div id="modulo-1-card" className="bg-[#F0FDF4] border border-[#DCFCE7] p-6 md:p-8 rounded-xl shadow-xs hover:shadow-md hover:border-brand-green transition-all group flex gap-5">
              <div className="bg-brand-green text-white w-12 h-12 rounded-lg flex items-center justify-center shrink-0 shadow-xs font-bold text-lg group-hover:scale-105 transition-transform">
                01
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl text-brand-dark mb-2">
                  O Despertar Financeiro <span className="text-[10px] font-bold text-brand-green bg-[#DCFCE7] py-0.5 px-2 rounded-md ml-1 uppercase">Início Rápido</span>
                </h3>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  Como remapear seus hábitos digitais para encontrar oportunidades de renda extra ocultas no seu dia a dia em menos de 24 horas. O guia de mentalidade prático para sair do sufoco.
                </p>
              </div>
            </div>

            {/* Module 2 */}
            <div id="modulo-2-card" className="bg-[#F0FDF4] border border-[#DCFCE7] p-6 md:p-8 rounded-xl shadow-xs hover:shadow-md hover:border-brand-green transition-all group flex gap-5">
              <div className="bg-brand-green text-white w-12 h-12 rounded-lg flex items-center justify-center shrink-0 shadow-xs font-bold text-lg group-hover:scale-105 transition-transform">
                02
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl text-brand-dark mb-2">
                  O Garimpo Digital <span className="text-[10px] font-bold text-brand-green bg-[#DCFCE7] py-0.5 px-2 rounded-md ml-1 uppercase">Foco em Prática</span>
                </h3>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  Lista detalhada e tutorial de plataformas confiáveis e seguras para microtarefas, pesquisas bem-remuneradas e avaliação de mídia que realmente pagam rápido via Pix ou dólar.
                </p>
              </div>
            </div>

            {/* Module 3 */}
            <div id="modulo-3-card" className="bg-[#F0FDF4] border border-[#DCFCE7] p-6 md:p-8 rounded-xl shadow-xs hover:shadow-md hover:border-brand-green transition-all group flex gap-5">
              <div className="bg-brand-green text-white w-12 h-12 rounded-lg flex items-center justify-center shrink-0 shadow-xs font-bold text-lg group-hover:scale-105 transition-transform">
                03
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl text-brand-dark mb-2">
                  O Desapego Lucrativo <span className="text-[10px] font-bold text-brand-green bg-[#DCFCE7] py-0.5 px-2 rounded-md ml-1 uppercase">Caixa Rápido</span>
                </h3>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  O passo a passo estratégico para garimpar itens que você não usa em casa e transformá-los de R$ 300 a R$ 1.000 em dinheiro na conta usando inteligência de desapego rápido.
                </p>
              </div>
            </div>

            {/* Module 4 */}
            <div id="modulo-4-card" className="bg-[#F0FDF4] border border-[#DCFCE7] p-6 md:p-8 rounded-xl shadow-xs hover:shadow-md hover:border-brand-green transition-all group flex gap-5">
              <div className="bg-brand-green text-white w-12 h-12 rounded-lg flex items-center justify-center shrink-0 shadow-xs font-bold text-lg group-hover:scale-105 transition-transform">
                04
              </div>
              <div>
                <h3 className="font-bold text-lg md:text-xl text-brand-dark mb-2">
                  O Multiplicador <span className="text-[10px] font-bold text-brand-green bg-[#DCFCE7] py-0.5 px-2 rounded-md ml-1 uppercase">Escala Sem Estoque</span>
                </h3>
                <p className="text-[#4B5563] text-sm leading-relaxed">
                  Estratégias de intermediação de serviços simples e sistemas de indicação recorrente. Como faturar sem precisar comprar produtos físicos ou investir em publicidade.
                </p>
              </div>
            </div>

          </div>

          <div className="mt-12 bg-slate-50 border border-slate-200/80 rounded-xl p-6 flex flex-col md:flex-row gap-4 items-center justify-between text-center md:text-left shadow-2xs">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-brand-green shrink-0" />
              <div>
                <h4 className="font-bold text-brand-dark text-base">Material Digital Completo e Atualizado</h4>
                <p className="text-[#4B5563] text-sm">Leitura fluida no celular ou tablet com links diretos e suporte a dúvidas.</p>
              </div>
            </div>
            <a
              href="https://pay.kiwify.com.br/BZgjAdK"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-brand-green text-white font-bold text-sm py-3 px-6 rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-sm uppercase tracking-wider text-center"
            >
              Garantir Meu Guia Completo
            </a>
          </div>

        </div>
      </section>

      {/* 4. SECTION: WHY CHOOSE THIS PRODUCT? */}
      <section id="por-que-funciona" className="py-20 md:py-28 px-6 bg-[#F3F4F6]">
        <div className="max-w-5xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6">
              <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-green bg-[#F0FDF4] px-3.5 py-1.5 rounded-full">
                Sua Melhor Decisão
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mt-4 mb-6 leading-tight">
                Por que este método funciona de verdade para você?
              </h2>
              <p className="text-[#4B5563] text-base md:text-lg mb-6 leading-relaxed">
                Nós sabemos que a sua rotina é corrida e que você provavelmente já ouviu promessas mirabolantes de enriquecimento fácil na internet. Este método foi desenvolvido com base no <strong>pé no chão, realismo e simplicidade de execução</strong>.
              </p>
              <p className="text-[#4B5563] text-base md:text-lg mb-8 leading-relaxed">
                Você não precisa de uma faculdade, não precisa abrir empresa, nem investir fortunas em estoque. É apenas um guia com atividades práticas e diretas para levantar dinheiro lícito nas suas horas vagas.
              </p>

              {/* Comparison box */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand-green mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-brand-dark block">Não tem tempo livre?</span>
                    <span className="text-[#4B5563] text-sm">Basta de 20 a 30 minutos por dia. Use seu tempo de transporte, hora do almoço ou antes de dormir.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand-green mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-brand-dark block">Não entende de finanças ou tecnologia?</span>
                    <span className="text-[#4B5563] text-sm">Escrito com palavras simples. Se você sabe enviar uma mensagem no WhatsApp ou fazer um Pix, você já tem tudo o que precisa.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand-green mt-1 shrink-0" />
                  <div>
                    <span className="font-bold text-brand-dark block">Custa menos do que uma pizza por mês</span>
                    <span className="text-[#4B5563] text-sm">O preço promocional de R$ 97,00 (ou até 12x de R$ 9,74) representa menos de 33 centavos por dia. Um valor simbólico pelo tamanho do retorno.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* INTERACTIVE VALUE ANCHORING AND COMPARISON GRAPHIC */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <h3 className="font-bold text-brand-dark text-base md:text-lg flex items-center gap-2">
                  <TrendingUp className="text-brand-green w-5 h-5" />
                  Equação do Valor Real
                </h3>
                <span className="text-xs bg-slate-100 text-slate-600 font-bold py-1 px-2.5 rounded-full">Comparativo</span>
              </div>

              {/* Bad approach card */}
              <div className="bg-red-50/50 border border-red-100 rounded-xl p-4 mb-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-red-800 text-sm">Outros Métodos do Mercado</span>
                  <span className="text-xs text-red-600 font-bold">R$ 997,00+</span>
                </div>
                <p className="text-xs text-red-700">
                  Cursos longos de marketing, esquemas de investimentos arriscados, pirâmides e promessas que exigem seu dinheiro inicial sem garantia real.
                </p>
              </div>

              {/* Good approach card */}
              <div className="bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-5 mb-6 relative overflow-hidden">
                <div className="absolute right-0 top-0 bg-brand-green text-white text-[10px] font-bold py-1 px-3 rounded-bl-xl uppercase tracking-wider">
                  Nossa Proposta
                </div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-brand-green text-sm md:text-base">Método Acumular Renda Extra</span>
                  <span className="text-sm md:text-base text-brand-green font-bold">R$ 97,00</span>
                </div>
                <p className="text-xs md:text-sm text-brand-green leading-relaxed">
                  Acesso imediato de um passo a passo objetivo de execução imediata. Sem custo oculto, sem investimentos obrigatórios adicionais, risco zero e suporte humanizado.
                </p>
              </div>

              {/* Interactive anchoring visualizer */}
              <div className="border-t border-slate-100 pt-5 text-center">
                <p className="text-slate-500 text-xs mb-3 font-medium">O que você economiza deixando de tomar só 1 cafezinho por semana:</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/50">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Cafezinho Semanal</span>
                    <span className="text-brand-dark font-bold text-sm">R$ 28,00/mês</span>
                  </div>
                  <div className="bg-brand-green text-white p-3 rounded-xl shadow-xs">
                    <span className="text-[10px] uppercase font-bold text-emerald-150 block tracking-wider">Seu Investimento</span>
                    <span className="font-bold text-sm">R$ 9,74/mês</span>
                  </div>
                </div>
                <p className="text-slate-500 text-[11px] mt-3">Ou seja, o método custa 3x MENOS que seu cafezinho mais barato.</p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. INTERACTIVE CRO WIDGET: INCOME CALCULATOR */}
      <section id="simulador" className="py-20 md:py-28 px-6 bg-white border-y border-slate-200/80">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-green bg-[#F0FDF4] px-3.5 py-1.5 rounded-full">
              Simulador de Ganhos
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mt-4 mb-4">
              Faça sua simulação de acúmulo mensal
            </h2>
            <p className="text-[#4B5563] text-base md:text-lg max-w-xl mx-auto">
              Ajuste as opções para simular de forma realista quanto você pode gerar extra no mês aplicando o guia passo a passo:
            </p>
          </div>

          <div className="bg-[#F9FAFB] border border-slate-200/80 rounded-xl p-6 md:p-10 shadow-2xs grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Slide and Options */}
            <div className="md:col-span-7 space-y-6">
              
              {/* Slider for minutes */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[#4B5563] font-medium text-sm md:text-base">Tempo dedicado por dia:</span>
                  <span className="text-brand-green font-bold text-base md:text-lg bg-[#F0FDF4] px-3 py-1 rounded-lg">
                    {calcMinutes} minutos
                  </span>
                </div>
                <input
                  id="calc-minutes-slider"
                  type="range"
                  min="15"
                  max="120"
                  step="15"
                  value={calcMinutes}
                  onChange={(e) => setCalcMinutes(parseInt(e.target.value))}
                  className="w-full accent-brand-green h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>15 min</span>
                  <span>45 min</span>
                  <span>90 min</span>
                  <span>120 min</span>
                </div>
              </div>

              {/* Strategy selectors */}
              <div>
                <span className="text-[#4B5563] font-medium text-sm block mb-2">Pilar de Atuação Principal:</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="calc-strategy-micro"
                    onClick={() => setCalcStrategy('micro')}
                    className={`p-3 rounded-lg border text-xs md:text-sm font-semibold text-center transition-all cursor-pointer ${
                      calcStrategy === 'micro'
                        ? 'border-brand-green bg-[#F0FDF4] text-brand-green shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                    }`}
                  >
                    Microtarefas Digitais
                  </button>
                  <button
                    id="calc-strategy-selling"
                    onClick={() => setCalcStrategy('selling')}
                    className={`p-3 rounded-lg border text-xs md:text-sm font-semibold text-center transition-all cursor-pointer ${
                      calcStrategy === 'selling'
                        ? 'border-brand-green bg-[#F0FDF4] text-brand-green shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                    }`}
                  >
                    Desapego Inteligente
                  </button>
                  <button
                    id="calc-strategy-cashback"
                    onClick={() => setCalcStrategy('cashback')}
                    className={`p-3 rounded-lg border text-xs md:text-sm font-semibold text-center transition-all cursor-pointer ${
                      calcStrategy === 'cashback'
                        ? 'border-brand-green bg-[#F0FDF4] text-brand-green shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                    }`}
                  >
                    Milhas e Cashbacks
                  </button>
                  <button
                    id="calc-strategy-intermediary"
                    onClick={() => setCalcStrategy('intermediary')}
                    className={`p-3 rounded-lg border text-xs md:text-sm font-semibold text-center transition-all cursor-pointer ${
                      calcStrategy === 'intermediary'
                        ? 'border-brand-green bg-[#F0FDF4] text-brand-green shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                    }`}
                  >
                    Intermediação Direta
                  </button>
                </div>
              </div>

            </div>

            {/* Results card */}
            <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-6 text-center shadow-xs">
              <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                Renda Extra Estimada
              </span>
              <div className="text-3xl md:text-4xl font-bold text-brand-dark mt-2 mb-1">
                R$ {calculatedIncome},00
              </div>
              <span className="text-xs font-semibold text-brand-green bg-[#F0FDF4] py-1 px-3 rounded-full inline-block">
                Estimativa Mensal Média
              </span>

              <div className="border-t border-slate-100 my-4 pt-4 text-left space-y-3 text-xs md:text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Recuperação do Investimento:</span>
                  <span className="font-bold text-brand-dark">
                    Apenas {paybackDays} {paybackDays === 1 ? 'dia' : 'dias'} de uso
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Custo do Método:</span>
                  <span className="font-bold text-brand-green">R$ 97,00 (único)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Sua meta de faturamento:</span>
                  <span className="font-bold text-brand-dark">100% de lucro líquido</span>
                </div>
              </div>

              <a
                id="calc-cta-btn"
                href="https://pay.kiwify.com.br/BZgjAdK"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-accent hover:bg-brand-green text-white font-bold py-3.5 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(16,185,129,0.2)] uppercase tracking-wide text-xs text-center animate-pulse"
              >
                Garantir Esse Resultado
              </a>
            </div>

          </div>

        </div>
      </section>
       {/* 6. SECTION: EXCLUSIVE BONUSES */}
      <section id="bonus-exclusivos" className="py-20 md:py-28 px-6 bg-[#F3F4F6]">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-green bg-[#F0FDF4] px-3.5 py-1.5 rounded-full">
              Presentes Exclusivos para Hoje
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mt-4 mb-4">
              Ao garantir seu acesso hoje, você leva R$ 247 em bônus totalmente GRÁTIS
            </h2>
            <p className="text-[#4B5563] text-base md:text-lg max-w-2xl mx-auto">
              Como CRO e Copywriter, eu me certifiquei de adicionar dois aceleradores incríveis para acelerar os seus primeiros resultados de faturamento:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Bonus 1 */}
            <div id="bonus-1-card" className="bg-white border border-slate-200/80 rounded-xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300">
              <div className="absolute right-0 top-0 bg-amber-400 text-slate-950 font-bold text-xs py-1.5 px-4 rounded-bl-xl">
                GRÁTIS
              </div>
              
              <div>
                <div className="bg-amber-100 text-amber-800 text-[10px] uppercase font-bold py-1 px-3 rounded-md inline-block mb-4">
                  Bônus Especial #1
                </div>
                <h3 className="font-bold text-xl text-brand-dark mb-3">
                  Manual do Desapego Rápido em 24h
                </h3>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-6">
                  Descubra os scripts prontos de anúncios, truques de fotografia pelo celular e títulos magnéticos de vendas que fazem qualquer item encostado na sua casa ser vendido em menos de 24 horas em plataformas como OLX, Mercado Livre e Enjoei.
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <span className="text-slate-400 text-xs line-through">Valor individual: R$ 97,00</span>
                <span className="text-brand-green font-bold text-sm">Leve de graça hoje</span>
              </div>
            </div>

            {/* Bonus 2 */}
            <div id="bonus-2-card" className="bg-white border border-slate-200/80 rounded-xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300">
              <div className="absolute right-0 top-0 bg-amber-400 text-slate-950 font-bold text-xs py-1.5 px-4 rounded-bl-xl">
                GRÁTIS
              </div>
              
              <div>
                <div className="bg-amber-100 text-amber-800 text-[10px] uppercase font-bold py-1 px-3 rounded-md inline-block mb-4">
                  Bônus Especial #2
                </div>
                <h3 className="font-bold text-xl text-brand-dark mb-3">
                  O Guia de Cashbacks e Milhas Inteligentes
                </h3>
                <p className="text-[#4B5563] text-sm leading-relaxed mb-6">
                  Como remapear seus gastos diários invisíveis (supermercado, farmácia, transporte, lanches) para acumular cashbacks gordos e milhas sem mudar sua rotina de gastos e sem precisar gastar mais por isso. Dinheiro de volta garantido.
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <span className="text-slate-400 text-xs line-through">Valor individual: R$ 150,00</span>
                <span className="text-brand-green font-bold text-sm">Leve de graça hoje</span>
              </div>
            </div>

          </div>

          <div className="text-center mt-12">
            <span className="text-[#4B5563] text-xs block mb-4">Atenção: Os bônus estarão disponíveis apenas para quem concluir a inscrição hoje.</span>
          </div>

        </div>
      </section>

      {/* 7. SECTION: OFFER AND PRICE */}
      <section id="oferta" className="py-20 md:py-32 px-6 bg-[#111827] text-white relative overflow-hidden">
        
        {/* Subtle background graphics */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-green/10 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="text-xs font-bold bg-[#F0FDF4]/10 text-brand-green border border-brand-green/20 px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-6 inline-block">
            CONDIÇÃO EXCLUSIVA E LIMITADA
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Mude o rumo do seu final de mês hoje mesmo
          </h2>
          <p className="text-slate-300 text-sm md:text-lg mb-10 max-w-xl mx-auto">
            Não tome essa decisão amanhã. Comece a construir sua renda extra agora e leve todos os bônus inclusos por uma fração simbólica de seu valor real.
          </p>

          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-8 md:p-12 mb-10 shadow-xl max-w-xl mx-auto">
            <span className="text-slate-400 text-xs uppercase font-bold tracking-widest line-through">De R$ 297,00</span>
            
            {/* Dynamic Price Render */}
            {!isAnnual ? (
              <div id="price-vista-render" className="my-3">
                <span className="text-slate-400 text-sm block">Por apenas à vista:</span>
                <span className="text-4xl md:text-5xl font-bold text-brand-green">R$ 97,00</span>
                <span className="text-slate-300 text-xs block mt-1">no Pix ou Cartão de Crédito</span>
              </div>
            ) : (
              <div id="price-parcelado-render" className="my-3">
                <span className="text-slate-400 text-sm block">Ou em até:</span>
                <span className="text-4xl md:text-5xl font-bold text-brand-green">12x de R$ 9,74</span>
                <span className="text-slate-300 text-xs block mt-1">(menos de R$ 0,33 centavos por dia)</span>
              </div>
            )}

            <div className="border-t border-slate-700/60 my-6 pt-6 text-slate-300 text-xs space-y-2">
              <p className="flex items-center justify-center gap-1.5 font-bold text-brand-green">
                <Check className="w-4 h-4" /> Acesso Vitalício ao Método + Atualizações Sem Custos
              </p>
              <p className="flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4 text-brand-green" /> Bônus Especial #1 (Manual Desapego R$97) - <strong className="text-white">GRÁTIS</strong>
              </p>
              <p className="flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4 text-brand-green" /> Bônus Especial #2 (Guia Cashback R$150) - <strong className="text-white">GRÁTIS</strong>
              </p>
            </div>

            <a
              id="offer-cta-btn"
              href="https://pay.kiwify.com.br/BZgjAdK"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-accent hover:bg-brand-green text-white font-bold text-base md:text-lg py-4 rounded-lg transition-all shadow-[0_10px_15px_-3px_rgba(16,185,129,0.3)] hover:shadow-[0_12px_25px_-3px_rgba(16,185,129,0.45)] cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider text-center"
            >
              GARANTIR MINHA VAGA AGORA
              <ArrowRight className="w-5 h-5" />
            </a>

            {/* Micro badges below buy button */}
            <div className="flex items-center justify-center gap-3 mt-4 text-[10px] md:text-xs text-slate-400">
              <span>🔒 Ambiente de pagamento criptografado</span>
              <span>•</span>
              <span>⚡ Entrega do link imediata</span>
            </div>
          </div>

          {/* Scarcity countdown reminder */}
          <div className="inline-flex items-center gap-2 bg-[#F0FDF4]/10 text-brand-green py-1.5 px-4 rounded-full text-xs font-semibold border border-brand-green/20">
            <Clock className="w-4 h-4 animate-pulse" />
            <span>O preço promocional expira em: {formattedTimer} minutos</span>
          </div>

        </div>
      </section>

      {/* 8. SECTION: TESTIMONIALS (DEPOIMENTOS / PROVA SOCIAL) */}
      <section id="depoimentos" className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-green bg-[#F0FDF4] px-3.5 py-1.5 rounded-full">
              Histórias Reais de Sucesso
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mt-4 mb-4">
              Quem já aplicou, hoje respira mais aliviado no fim do mês
            </h2>
            <p className="text-[#4B5563] text-sm md:text-base max-w-xl mx-auto">
              Veja o impacto real na vida financeira de pessoas comuns que decidiram dedicar apenas alguns minutos do seu dia aplicando nosso método:
            </p>
          </div>

          {/* Filter Reviews tabs */}
          <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2">
            <button
              id="filter-all-reviews"
              onClick={() => setSelectedRating('all')}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedRating === 'all'
                  ? 'bg-brand-dark text-white'
                  : 'bg-[#F3F4F6] text-slate-600 hover:bg-slate-200'
              }`}
            >
              Todos os Depoimentos ({testimonials.length})
            </button>
            <button
              id="filter-5star-reviews"
              onClick={() => setSelectedRating(5)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                selectedRating === 5
                  ? 'bg-brand-dark text-white'
                  : 'bg-[#F3F4F6] text-slate-600 hover:bg-slate-200'
              }`}
            >
              5 Estrelas ({testimonials.filter(t => t.rating === 5).length})
            </button>
            <button
              id="filter-4star-reviews"
              onClick={() => setSelectedRating(4)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                selectedRating === 4
                  ? 'bg-brand-dark text-white'
                  : 'bg-[#F3F4F6] text-slate-600 hover:bg-slate-200'
              }`}
            >
              4 Estrelas ({testimonials.filter(t => t.rating === 4).length})
            </button>
          </div>

          {/* Testimonial List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {filteredTestimonials.map((t) => (
              <div key={t.id} id={`testimonial-card-${t.id}`} className="bg-[#F9FAFB] border border-slate-200/80 p-6 rounded-xl flex flex-col justify-between hover:border-brand-green hover:shadow-md transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-11 h-11 rounded-full object-cover border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-bold text-brand-dark text-sm md:text-base leading-tight">{t.name}</h4>
                        <span className="text-slate-500 text-[11px] block">{t.role}</span>
                      </div>
                    </div>
                  </div>
 
                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < t.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`}
                      />
                    ))}
                  </div>

                  <p className="text-[#4B5563] text-xs md:text-sm leading-relaxed mb-6 italic">
                    "{t.text}"
                  </p>
                </div>

                <div className="border-t border-slate-200/50 pt-4 flex items-center justify-between">
                  <div className="bg-[#F0FDF4] text-brand-green text-xs font-bold py-1 px-2.5 rounded-lg">
                    {t.extraIncome}
                  </div>
                  
                  {/* Interactive Like Counter */}
                  <button
                    onClick={() => handleLikeReview(t.id)}
                    className={`flex items-center gap-1 text-xs font-bold py-1 px-2 rounded-md transition-colors cursor-pointer ${
                      t.hasLiked ? 'text-brand-green bg-[#DCFCE7]' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200/50'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{t.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Testimonial Form for users */}
          <div className="bg-[#F3F4F6] border border-slate-200/80 rounded-xl p-6 md:p-8 max-w-2xl mx-auto">
            <h3 className="font-bold text-brand-dark text-lg mb-2 text-center">Já aplicou o método? Deixe seu depoimento</h3>
            <p className="text-slate-500 text-xs text-center mb-6">Ajude a inspirar outras pessoas a conquistarem o alívio financeiro.</p>
            
            <form onSubmit={handleAddReview} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase mb-1">Nome Completo</label>
                  <input
                    type="text"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="Ex: Ana Souza"
                    className="w-full bg-white border border-slate-200/80 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase mb-1">Ocupação / Idade</label>
                  <input
                    type="text"
                    value={newReviewRole}
                    onChange={(e) => setNewReviewRole(e.target.value)}
                    placeholder="Ex: Professora, 32 anos"
                    className="w-full bg-white border border-slate-200/80 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase mb-1">Nota</label>
                  <select
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(parseInt(e.target.value))}
                    className="w-full bg-white border border-slate-200/80 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5 Estrelas)</option>
                    <option value={4}>⭐⭐⭐⭐ (4 Estrelas)</option>
                    <option value={3}>⭐⭐⭐ (3 Estrelas)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-brand-dark uppercase mb-1">Renda extra obtida (opcional)</label>
                  <input
                    type="text"
                    value={newReviewIncome}
                    onChange={(e) => setNewReviewIncome(e.target.value)}
                    placeholder="Ex: R$ 400"
                    className="w-full bg-white border border-slate-200/80 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-dark uppercase mb-1">Seu depoimento sincero</label>
                <textarea
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Conte um pouco de como o guia ajudou você no seu faturamento ou no desapego rápido..."
                  rows={3}
                  className="w-full bg-white border border-slate-200/80 rounded-lg p-2.5 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent hover:bg-brand-green text-white font-bold py-3 rounded-lg transition-all text-xs md:text-sm cursor-pointer uppercase tracking-wide shadow-xs"
              >
                {newReviewSubmitted ? 'Enviando depoimento...' : 'Publicar Depoimento'}
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* 9. SECTION: SELO DE GARANTIA (RISCO ZERO) */}
      <section id="garantia" className="py-20 md:py-28 px-6 bg-[#F3F4F6] border-y border-slate-200/80">
        <div className="max-w-4xl mx-auto bg-white border border-slate-200/80 rounded-xl p-6 md:p-12 shadow-xs flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
          
          {/* Visual seal medal graphic mockup */}
          <div className="shrink-0 bg-[#F0FDF4] p-6 rounded-full border-4 border-[#DCFCE7] flex items-center justify-center relative">
            <div className="bg-brand-green text-white w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-xs select-none font-bold text-center">
              <Award className="w-8 h-8" />
              <span className="text-[10px] uppercase font-bold leading-none mt-1">7 DIAS</span>
            </div>
            {/* badge decorative ribbon */}
            <div className="absolute -bottom-2 bg-amber-400 text-slate-950 font-bold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
              Garantido
            </div>
          </div>

          <div className="space-y-4 text-center md:text-left">
            <span className="text-xs font-bold uppercase text-brand-green bg-[#F0FDF4] py-1.5 px-3 rounded-md inline-block">
              Satisfação Garantida ou Seu Dinheiro de Volta
            </span>
            <h2 className="text-xl md:text-3xl font-bold text-brand-dark leading-tight">
              Sua Compra Sem Risco: 7 Dias de Garantia Incondicional
            </h2>
            <p className="text-[#4B5563] text-sm md:text-base leading-relaxed">
              O risco está 100% nas minhas costas. Nós confiamos tanto na qualidade deste material e no impacto que ele pode ter no seu final de mês, que oferecemos uma garantia integral de 7 dias. 
            </p>
            <p className="text-[#4B5563] text-sm md:text-base leading-relaxed">
              Adquira hoje o guia "Como Acumular Renda Extra", leia, aplique as técnicas e, se por qualquer motivo você achar que não valeu o investimento de R$ 97,00, nos envie um único e-mail. Nós devolveremos todo seu dinheiro imediatamente com apenas um clique, sem burocracias e sem perguntas inconvenientes.
            </p>
          </div>

        </div>
      </section>

      {/* 10. SECTION: FAQ (DÚVIDAS FREQUENTES) */}
      <section id="faq" className="py-20 md:py-28 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-brand-green bg-[#F0FDF4] px-3.5 py-1.5 rounded-full">
              Dúvidas Frequentes
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-brand-dark mt-4 mb-4">
              Perguntas e Respostas Rápidas
            </h2>
            <p className="text-[#4B5563] text-sm md:text-base max-w-md mx-auto">
              Se você ainda tem dúvidas sobre como funciona o método, confira as respostas diretas para as principais perguntas:
            </p>
          </div>

          {/* Interactive Accordion list */}
          <div className="space-y-4">
            
            {/* FAQ 1 */}
            <div id="faq-item-1" className="border border-slate-200/80 rounded-xl overflow-hidden transition-all bg-[#F9FAFB]">
              <button
                onClick={() => toggleFaq(1)}
                className="w-full text-left p-5 md:p-6 font-bold text-sm md:text-base text-brand-dark flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>1. Como eu recebo o acesso ao produto?</span>
                {expandedFaq === 1 ? (
                  <ChevronUp className="w-5 h-5 text-brand-green shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  expandedFaq === 1 ? 'max-h-[300px] border-t border-slate-200/80' : 'max-h-0'
                }`}
              >
                <div className="p-5 md:p-6 text-xs md:text-sm text-[#4B5563] leading-relaxed bg-white">
                  O envio do material é 100% automático e digital. Assim que a sua compra for aprovada pela plataforma de pagamentos (no Pix ou Cartão de Crédito é aprovado instantaneamente), você receberá um e-mail com os dados de login e um link exclusivo para fazer o download completo do guia e receber seus bônus especiais.
                </div>
              </div>
            </div>

            {/* FAQ 2 */}
            <div id="faq-item-2" className="border border-slate-200/80 rounded-xl overflow-hidden transition-all bg-[#F9FAFB]">
              <button
                onClick={() => toggleFaq(2)}
                className="w-full text-left p-5 md:p-6 font-bold text-sm md:text-base text-brand-dark flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>2. Preciso ter dinheiro para começar a aplicar?</span>
                {expandedFaq === 2 ? (
                  <ChevronUp className="w-5 h-5 text-brand-green shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  expandedFaq === 2 ? 'max-h-[300px] border-t border-slate-200/80' : 'max-h-0'
                }`}
              >
                <div className="p-5 md:p-6 text-xs md:text-sm text-[#4B5563] leading-relaxed bg-white">
                  Absolutamente não! O método ensina formas éticas e simples de gerar renda utilizando unicamente o que você já possui hoje: seu aparelho celular ou computador conectado à internet. O guia ensina tarefas lícitas gratuitas sem necessidade de investimento obrigatório ou custos ocultos.
                </div>
              </div>
            </div>

            {/* FAQ 3 */}
            <div id="faq-item-3" className="border border-slate-200/80 rounded-xl overflow-hidden transition-all bg-[#F9FAFB]">
              <button
                onClick={() => toggleFaq(3)}
                className="w-full text-left p-5 md:p-6 font-bold text-sm md:text-base text-brand-dark flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>3. Quanto tempo por dia eu preciso dedicar?</span>
                {expandedFaq === 3 ? (
                  <ChevronUp className="w-5 h-5 text-brand-green shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  expandedFaq === 3 ? 'max-h-[300px] border-t border-slate-200/80' : 'max-h-0'
                }`}
              >
                <div className="p-5 md:p-6 text-xs md:text-sm text-[#4B5563] leading-relaxed bg-white">
                  Com apenas de 20 a 30 minutos por dia já é possível executar os pilares básicos e começar a ver os primeiros retornos de renda extra caindo na sua conta. Você pode adaptar sua rotina, fazendo nos finais de semana, no intervalo do almoço ou à noite antes de dormir. O ritmo é determinado por você.
                </div>
              </div>
            </div>

            {/* FAQ 4 */}
            <div id="faq-item-4" className="border border-slate-200/80 rounded-xl overflow-hidden transition-all bg-[#F9FAFB]">
              <button
                onClick={() => toggleFaq(4)}
                className="w-full text-left p-5 md:p-6 font-bold text-sm md:text-base text-brand-dark flex justify-between items-center focus:outline-none cursor-pointer"
              >
                <span>4. O pagamento é 100% seguro?</span>
                {expandedFaq === 4 ? (
                  <ChevronUp className="w-5 h-5 text-brand-green shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  expandedFaq === 4 ? 'max-h-[300px] border-t border-slate-200/80' : 'max-h-0'
                }`}
              >
                <div className="p-5 md:p-6 text-xs md:text-sm text-[#4B5563] leading-relaxed bg-white">
                  Sim, totalmente seguro. Todas as nossas transações são processadas e intermediadas por uma das maiores e mais confiáveis redes de pagamentos de infoprodutos do Brasil. Seus dados cadastrais e de cartões são criptografados de ponta a ponta por tecnologia SSL padrão bancário, garantindo total privacidade e blindagem.
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 11. FOOTER SECTION */}
      <footer id="site-footer" className="bg-[#111827] text-slate-400 text-xs md:text-sm py-16 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto space-y-8">
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-slate-800 pb-8">
            <div className="flex items-center gap-2">
              <div className="bg-brand-green p-1.5 rounded-lg text-white">
                <Coins className="w-5 h-5" />
              </div>
              <span className="font-bold text-white text-base tracking-tight">
                💰 RENDA MESTRE
              </span>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-slate-400">
              <a href="#sales-page-root" className="hover:text-white transition-colors">Voltar ao topo</a>
              <span>•</span>
              <span className="hover:text-white cursor-pointer">Termos de Uso</span>
              <span>•</span>
              <span className="hover:text-white cursor-pointer">Políticas de Privacidade</span>
            </div>
          </div>

          <div className="space-y-4 text-center md:text-left text-slate-500 text-[11px] leading-relaxed">
            <p>
              <strong>INFORMAÇÕES DE SUPORTE:</strong> Dúvidas, reembolsos ou assistência? Entre em contato com nossa equipe pelo e-mail: <span className="text-slate-400 font-medium">suporte.rendaextra@ficticio.com</span>. Respondemos em até 24 horas úteis.
            </p>
            <p>
              CNPJ Fictício: 99.888.777/0001-66 • © {new Date().getFullYear()} Como Acumular Renda Extra. Todos os direitos reservados.
            </p>
            <p className="border-t border-slate-800/50 pt-4 text-center text-slate-600 text-[10px]">
              Este site e o produto oferecido não possuem qualquer afiliação, endosso ou vínculo administrativo com a Meta Platforms, Inc., Facebook, Google LLC ou quaisquer marcas correlatas. O uso dos métodos descritos requer dedicação prática individual e os resultados financeiros mostrados representam estimativas baseadas na aplicação do conteúdo.
            </p>
          </div>

        </div>
      </footer>

      {/* 12. FLOATING STICKY CTA ACTION BAR (FOR INCREASED CRO CONVERSION ON SCROLL) */}
      <div
        id="sticky-bottom-action-bar"
        className={`fixed bottom-0 left-0 right-0 bg-white/95 border-t border-slate-200/80 py-3.5 px-6 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] transition-transform duration-300 backdrop-blur-xs flex items-center justify-between ${
          stickyVisible && !showCheckout ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="hidden sm:block text-left">
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Garanta sua vaga hoje</span>
            <div className="flex items-center gap-2">
              <span className="text-brand-dark font-bold text-base">R$ 97,00</span>
              <span className="text-slate-400 text-xs line-through">De R$ 297,00</span>
            </div>
          </div>

          <a
            id="sticky-cta-btn"
            href="https://pay.kiwify.com.br/BZgjAdK"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-accent hover:bg-brand-green text-white font-bold text-sm py-3 px-8 rounded-lg transition-all shadow-[0_4px_12px_rgba(16,185,129,0.2)] flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-xs text-center"
          >
            Adquirir Com Desconto
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* 13. INTERACTIVE SIMULATED CHECKOUT MODAL (FUNNEL SIMULATION) */}
      {showCheckout && (
        <div
          id="checkout-modal-overlay"
          className="fixed inset-0 bg-[#111827]/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => {
            if (checkoutStep !== 'processing') setShowCheckout(false);
          }}
        >
          <div
            id="checkout-modal-container"
            className="bg-white rounded-xl w-full max-w-lg shadow-2xl border border-slate-200/80 overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Modal close */}
            {checkoutStep !== 'processing' && (
              <button
                id="close-checkout-modal"
                onClick={() => setShowCheckout(false)}
                className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full p-1.5 transition-colors focus:outline-none cursor-pointer"
              >
                <Plus className="w-5 h-5 rotate-45" />
              </button>
            )}

            {/* Header */}
            <div className="bg-[#111827] text-white p-6">
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-brand-green bg-[#F0FDF4]/10 border border-brand-green/20 py-1 px-3 rounded-full">
                Checkout 100% Seguro & Criptografado
              </span>
              <h3 className="font-bold text-lg md:text-xl mt-3 flex items-center gap-1.5">
                <Lock className="w-5 h-5 text-brand-green" />
                Seu Acesso Exclusivo ao Método
              </h3>
              <p className="text-slate-400 text-xs mt-1">Conclua sua compra promocional de R$ 97,00 para liberar seus bônus imediatos.</p>
            </div>

            {/* Content Switcher */}
            {checkoutStep === 'form' && (
              <form onSubmit={handlePurchase} className="p-6 md:p-8 space-y-6">
                
                {/* Timer scarcity banner inside checkout */}
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-3 rounded-xl flex items-center gap-2">
                  <Clock className="w-4.5 h-4.5 text-amber-600 animate-pulse shrink-0" />
                  <span>Sua vaga promocional está reservada por mais: <strong>{formattedTimer}</strong> minutos.</span>
                </div>

                {/* Buyer Info */}
                <div className="space-y-3">
                  <h4 className="font-bold text-brand-dark text-xs uppercase tracking-wider border-b border-slate-100 pb-1">1. Dados do Comprador</h4>
                  
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Nome Completo</label>
                    <input
                      id="buyer-name-input"
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Ex: João da Silva Santos"
                      className={`w-full bg-slate-50 border rounded-xl p-3 text-sm focus:outline-hidden ${
                        formErrors.buyerName ? 'border-red-400 bg-red-50/20 focus:border-red-400' : 'border-slate-200 focus:border-brand-green focus:bg-white'
                      }`}
                    />
                    {formErrors.buyerName && (
                      <span className="text-red-500 text-[10px] font-medium block mt-1">{formErrors.buyerName}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">E-mail para Receber o Acesso</label>
                    <input
                      id="buyer-email-input"
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="seu.email@dominio.com"
                      className={`w-full bg-slate-50 border rounded-xl p-3 text-sm focus:outline-hidden ${
                        formErrors.buyerEmail ? 'border-red-400 bg-red-50/20 focus:border-red-400' : 'border-slate-200 focus:border-brand-green focus:bg-white'
                      }`}
                    />
                    <span className="text-[10px] text-slate-400 block mt-1">Este e-mail será usado para enviar o link para o método e os bônus.</span>
                    {formErrors.buyerEmail && (
                      <span className="text-red-500 text-[10px] font-medium block mt-1">{formErrors.buyerEmail}</span>
                    )}
                  </div>
                </div>

                {/* Payment Selection Tabs */}
                <div className="space-y-3">
                  <h4 className="font-bold text-brand-dark text-xs uppercase tracking-wider border-b border-slate-100 pb-1">2. Forma de Pagamento</h4>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      id="pay-pix-tab"
                      onClick={() => setPaymentMethod('pix')}
                      className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                        paymentMethod === 'pix'
                          ? 'border-brand-green bg-[#F0FDF4] text-brand-green shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 text-slate-500'
                      }`}
                    >
                      <QrCode className="w-4 h-4" />
                      <span>Pix</span>
                    </button>
                    <button
                      type="button"
                      id="pay-card-tab"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'border-brand-green bg-[#F0FDF4] text-brand-green shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 text-slate-500'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Cartão</span>
                    </button>
                    <button
                      type="button"
                      id="pay-boleto-tab"
                      onClick={() => setPaymentMethod('boleto')}
                      className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                        paymentMethod === 'boleto'
                          ? 'border-brand-green bg-[#F0FDF4] text-brand-green shadow-2xs'
                          : 'border-slate-200 hover:border-slate-300 text-slate-500'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      <span>Boleto</span>
                    </button>
                  </div>

                  {/* Payment form content based on method */}
                  <div className="bg-[#F9FAFB] border border-slate-200 p-4 rounded-xl mt-3 min-h-[140px]">
                    
                    {/* Pix Simulator instructions */}
                    {paymentMethod === 'pix' && (
                      <div id="pix-instruction-content" className="space-y-2 text-center py-2">
                        <span className="text-brand-green bg-[#F0FDF4] font-bold text-xs py-1 px-3 rounded-full inline-block">
                          Aprovação imediata e envio na hora
                        </span>
                        <p className="text-slate-600 text-xs">
                          O pagamento via Pix gera um QR Code e uma chave copia-e-cola na tela final após clicar no botão abaixo.
                        </p>
                      </div>
                    )}

                    {/* Credit Card inputs */}
                    {paymentMethod === 'card' && (
                      <div id="card-form-fields" className="space-y-3 text-left">
                        
                        {/* Interactive Bank Card Live Preview */}
                        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl p-4 shadow-sm mb-4 relative overflow-hidden h-28 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] font-bold tracking-widest uppercase">Cartão Virtual Seguro</span>
                            <CreditCard className="w-6 h-6 opacity-80" />
                          </div>
                          <div>
                            <span className="font-mono text-sm tracking-wider block">
                              {cardNumber ? cardNumber : '•••• •••• •••• ••••'}
                            </span>
                            <div className="flex justify-between items-end mt-2">
                              <span className="text-[9px] uppercase tracking-wider block opacity-75">
                                {cardHolder ? cardHolder : 'NOME DO TITULAR'}
                              </span>
                              <span className="font-mono text-[10px] opacity-95">
                                {cardExpiry ? cardExpiry : 'MM/AA'}
                              </span>
                            </div>
                          </div>
                          <div className="absolute top-1/2 right-4 w-12 h-12 bg-white/5 rounded-full filter blur-md" />
                        </div>

                        {/* Card Number */}
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Número do Cartão</label>
                          <input
                            type="text"
                            maxLength={19}
                            value={cardNumber}
                            onChange={(e) => {
                              // Auto formatting card number with spaces
                              const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                              const matches = v.match(/\d{4,16}/g);
                              const match = matches && matches[0] || '';
                              const parts = [];
                              for (let i=0, len=match.length; i<len; i+=4) {
                                parts.push(match.substring(i, i+4));
                              }
                              if (parts.length > 0) {
                                setCardNumber(parts.join(' '));
                              } else {
                                setCardNumber(v);
                              }
                            }}
                            placeholder="4000 1234 5678 9010"
                            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-hidden focus:border-brand-green"
                          />
                          {formErrors.cardNumber && (
                            <span className="text-red-500 text-[10px] font-medium block mt-1">{formErrors.cardNumber}</span>
                          )}
                        </div>

                        {/* Card Holder */}
                        <div>
                          <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Nome no Cartão</label>
                          <input
                            type="text"
                            value={cardHolder}
                            onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                            placeholder="JOÃO S SANTOS"
                            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-hidden focus:border-brand-green"
                          />
                          {formErrors.cardHolder && (
                            <span className="text-red-500 text-[10px] font-medium block mt-1">{formErrors.cardHolder}</span>
                          )}
                        </div>

                        {/* Expiry & CVV */}
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Validade</label>
                            <input
                              type="text"
                              maxLength={5}
                              value={cardExpiry}
                              onChange={(e) => {
                                // format MM/YY
                                let v = e.target.value.replace(/[^0-9]/g, '');
                                if (v.length > 2) {
                                  v = v.substring(0, 2) + '/' + v.substring(2, 4);
                                }
                                setCardExpiry(v);
                              }}
                              placeholder="12/29"
                              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-hidden focus:border-brand-green"
                            />
                            {formErrors.cardExpiry && (
                              <span className="text-red-500 text-[10px] font-medium block mt-1">{formErrors.cardExpiry}</span>
                            )}
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">CVV</label>
                            <input
                              type="text"
                              maxLength={4}
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                              placeholder="123"
                              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:outline-hidden focus:border-brand-green"
                            />
                            {formErrors.cardCvv && (
                              <span className="text-red-500 text-[10px] font-medium block mt-1">{formErrors.cardCvv}</span>
                            )}
                          </div>
                        </div>

                      </div>
                    )}

                    {/* Boleto details */}
                    {paymentMethod === 'boleto' && (
                      <div id="boleto-instruction-content" className="space-y-2 text-center py-2">
                        <span className="text-slate-700 bg-slate-200 font-bold text-xs py-1 px-3 rounded-full inline-block">
                          Aprovação em até 3 dias úteis
                        </span>
                        <p className="text-slate-600 text-xs">
                          O pagamento por boleto será gerado ao clicar em concluir. O envio do acesso será feito após a compensação bancária.
                        </p>
                      </div>
                    )}

                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 text-[10px] block font-bold uppercase tracking-wider">Total a pagar:</span>
                    <span className="font-bold text-brand-dark text-xl">R$ 97,00</span>
                  </div>
                  <button
                    type="submit"
                    id="submit-payment-btn"
                    className="bg-accent hover:bg-brand-green text-white font-bold py-3.5 px-6 rounded-lg transition-all shadow-xs flex items-center gap-2 cursor-pointer uppercase tracking-wider text-xs"
                  >
                    Confirmar Compra
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                </div>

              </form>
            )}

            {/* PROCESSING STEP */}
            {checkoutStep === 'processing' && (
              <div id="checkout-processing-view" className="p-12 text-center space-y-4">
                <div className="inline-block animate-spin border-4 border-brand-green border-t-transparent rounded-full w-12 h-12" />
                <h4 className="font-bold text-brand-dark text-lg">Processando Transação...</h4>
                <p className="text-slate-500 text-xs">Aguarde, estamos estabelecendo uma conexão criptografada com a rede de pagamentos para blindar sua transação.</p>
              </div>
            )}

            {/* SUCCESS CONFIRMATION STEP */}
            {checkoutStep === 'success' && (
              <div id="checkout-success-view" className="p-8 md:p-12 text-center space-y-6 animate-fade-in">
                <div className="mx-auto bg-[#F0FDF4] p-4 rounded-full border-4 border-[#DCFCE7] w-16 h-16 flex items-center justify-center">
                  <Check className="w-8 h-8 text-brand-green" />
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] bg-[#F0FDF4] text-brand-green font-bold py-1 px-3.5 rounded-full uppercase tracking-wider">
                    COMPRA SIMULADA COM SUCESSO!
                  </span>
                  <h4 className="font-bold text-brand-dark text-xl md:text-2xl mt-2">Acesso Liberado com Sucesso!</h4>
                  <p className="text-slate-600 text-xs md:text-sm">
                    Parabéns, {buyerName}! Nós simulamos com sucesso a aprovação da sua inscrição no **Método Acumular Renda Extra** e nos bônus exclusivos.
                  </p>
                </div>

                {/* Simulated billing box receipt */}
                <div className="bg-[#F9FAFB] border border-slate-200 rounded-xl p-4 text-left space-y-2 text-xs md:text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Comprador:</span>
                    <strong className="text-brand-dark">{buyerName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">E-mail de envio:</span>
                    <strong className="text-brand-dark">{buyerEmail}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Valor Pago:</span>
                    <strong className="text-brand-green">R$ 97,00</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Status da Transação:</span>
                    <span className="text-brand-green font-bold flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" /> Aprovada
                    </span>
                  </div>
                </div>

                <div className="bg-[#F0FDF4] border border-[#DCFCE7] text-brand-green text-xs p-4 rounded-xl text-left leading-relaxed">
                  <strong>O QUE ACONTECE AGORA?</strong> Na vida real, você receberia um e-mail idêntico a este em menos de 1 minuto para acessar a área de membros. Verifique sua caixa de entrada e spam do e-mail <strong>{buyerEmail}</strong>!
                </div>

                <button
                  type="button"
                  id="success-close-btn"
                  onClick={() => {
                    setShowCheckout(false);
                    setCheckoutStep('form');
                    setBuyerName('');
                    setBuyerEmail('');
                    setCardNumber('');
                    setCardHolder('');
                    setCardExpiry('');
                    setCardCvv('');
                  }}
                  className="w-full bg-[#111827] hover:bg-brand-dark text-white font-bold py-3.5 rounded-lg transition-all cursor-pointer text-xs md:text-sm uppercase tracking-wider"
                >
                  Voltar à Página Principal
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
