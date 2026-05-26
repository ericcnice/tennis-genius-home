import React, { useState } from 'react';
import { GrandSlam, SlamType } from './types';
import { TennisGeniusLogo } from './components/Logo';
import { TennisCourt } from './components/TennisCourt';
import { MatchesSimulator } from './components/MatchesSimulator';
import { LeaderboardAndStats } from './components/LeaderboardAndStats';
import { 
  Trophy, 
  Users, 
  Calendar, 
  ChevronDown, 
  Zap, 
  Sparkles, 
  ArrowRight,
  ShieldAlert,
  Mail,
  CheckCircle,
  Smartphone,
  Check,
  Award,
  BookOpen,
  TrendingUp,
  Globe2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Predefined Grand Slams list from Figma Palette details
const GRAND_SLAMS_DATA: GrandSlam[] = [
  {
    id: 'wimbledon',
    name: 'Wimbledon',
    location: 'Londres, Reino Unido',
    surface: 'Grama Natural',
    primaryColor: '#52724D', // Classic lawn green
    accentColor: '#FEC901', // Yellow
    lineColor: '#FFFFFF',
    courtColor: '#52724D', // Grass green inner
    outerColor: '#3a5336', // Darker green outer
    textColor: '#FFFFFF',
    iconBg: 'bg-emerald-600',
  },
  {
    id: 'roland_garros',
    name: 'Roland Garros',
    location: 'Paris, França',
    surface: 'Saibro Batido',
    primaryColor: '#A1573C', // Clay orange-brown
    accentColor: '#FEC901', // Yellow
    lineColor: '#FFFFFF',
    courtColor: '#A1573C', // Clay brown inner
    outerColor: '#8a4329', // Dark clay outer
    textColor: '#FFFFFF',
    iconBg: 'bg-amber-800',
  },
  {
    id: 'us_open',
    name: 'US Open',
    location: 'Nova York, EUA',
    surface: 'Quadra Rápida',
    primaryColor: '#14B0D8', // Hard court blue
    accentColor: '#1DFF00', // Neon ball lime
    lineColor: '#FFFFFF',
    courtColor: '#14B0D8',
    outerColor: '#0a80a0', // Deep blue outer
    textColor: '#FFFFFF',
    iconBg: 'bg-sky-500',
  },
  {
    id: 'australian_open',
    name: 'Australian Open',
    location: 'Melbourne, Austrália',
    surface: 'Piso Rápido',
    primaryColor: '#222222', // Slate dark court styling from palette
    accentColor: '#1DFF00', // Tennis ball highlighter highlight
    lineColor: '#FFFFFF',
    courtColor: '#222222',
    outerColor: '#000000', // Pure black
    textColor: '#FFFFFF',
    iconBg: 'bg-zinc-800',
  },
];

export default function App() {
  const [activeSlamId, setActiveSlamId] = useState<SlamType>('wimbledon');
  const [userScore, setUserScore] = useState<number>(1400); // Initial simulated rank score
  const [requestedEmail, setRequestedEmail] = useState<string>('');
  const [submittedForm, setSubmittedForm] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Active Slam information
  const currentSlam = GRAND_SLAMS_DATA.find(s => s.id === activeSlamId) || GRAND_SLAMS_DATA[0];

  // Callback to increase score on match simulation pick
  const handleAddScore = (points: number) => {
    setUserScore((prev) => prev + points);
  };

  // Pre-access Form Handler
  const handleSubmitEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!requestedEmail || !requestedEmail.includes('@')) return;
    setSubmittedForm(true);
  };

  const handleToggleFaq = (index: number) => {
    setOpenFaqIndex(prev => prev === index ? null : index);
  };

  const faqData = [
    {
      q: 'Como funciona o sistema de pontuação para os palpites?',
      a: 'Cada partida sorteia pontos de acordo com a sua importância no Grand Slam (ex: oitavas de final valem 50 pontos, final vale 200 pontos). Se você acertar o vencedor da partida em cheio, ganha a pontuação inteira. Também ganha bônus por set-chaves de precisão estatística!'
    },
    {
      q: 'O aplicativo é totalmente gratuito?',
      a: 'Sim! Baixar o app e participar da Liga Geral é 100% gratuito. Oferecemos pacotes premium apenas para criação de ligas privadas corporativas e análises estatísticas aprofundadas com tecnologia Gemini AI.'
    },
    {
      q: 'Consigo ver os placares dos jogos se não tiver feito nenhum palpite?',
      a: 'Com certeza! O Tennis Genius serve como um feed esportivo em tempo real ultrarrápido com notificações push integradas para você acompanhar cada ponto de Wimbledon, US Open, Roland Garros e Australian Open.'
    },
    {
      q: 'Com quanto tempo de antecedência as partidas de tênis são liberadas para palpites?',
      a: 'As partidas são geradas assim que a ATP e a WTA definem os chaveamentos oficiais da próxima rodada. Você pode alterar seu palpite livremente até a quadra ser acionada para o jogo.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F0F0F0] text-zinc-900 font-sans selection:bg-yellow-200">
      
      {/* Dynamic top bar stating the active court theme slam */}
      <div 
        className="text-center py-2 px-4 transition-all duration-500 font-mono text-xs font-black tracking-widest text-white uppercase flex items-center justify-center gap-2 relative overflow-hidden"
        style={{ backgroundColor: currentSlam.primaryColor }}
      >
        <motion.div 
          animate={{ x: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="w-2 h-2 rounded-full bg-[#1DFF00]"
        />
        <span>Atmosfera Ativa: Grand Slam de {currentSlam.name} ({currentSlam.surface})</span>
        <div className="absolute right-4 hidden md:flex items-center gap-1.5 opacity-90">
          <Globe2 className="h-3 w-3" />
          <span>Ranking Ativo: Copa dos Gênios</span>
        </div>
      </div>

      {/* HEADER / NAVIGATION BAR */}
      <header className="border-b-4 border-black bg-white sticky top-0 z-40 transition-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          
          {/* horizontal classic logo variant from input_file_1 */}
          <TennisGeniusLogo variant="horizontal" themeColor={currentSlam.primaryColor} />

          {/* Nav Links - Desktop */}
          <nav className="hidden md:flex items-center gap-6 font-display font-bold text-sm text-zinc-800 tracking-wide">
            <a href="#como-funciona" className="hover:text-black hover:underline cursor-pointer transition-all">Como Funciona</a>
            <a href="#simulador" className="hover:text-black hover:underline cursor-pointer transition-all">Simulador</a>
            <a href="#ranking" className="hover:text-black hover:underline cursor-pointer transition-all">Ranking Competidores</a>
            <a href="#faq" className="hover:text-black hover:underline cursor-pointer transition-all">Perguntas</a>
          </nav>

          {/* Navigation Action Buttons CTA */}
          <div className="flex items-center gap-3">
            <a 
              href="#download"
              className="hidden lg:inline-flex items-center gap-2 border-2 border-black font-display font-extrabold text-xs tracking-wider uppercase bg-[#F6F6F6] hover:bg-zinc-100 py-2.5 px-4 rounded-xl transition-all hover:translate-x-0.5 hover:translate-y-0.5"
            >
              Baixar App
            </a>
            <a 
              href="#simulador" 
              className="inline-flex items-center gap-2 border-3 border-black font-display font-black text-xs tracking-widest uppercase bg-black text-[#1DFF00] hover:bg-zinc-900 py-2.5 px-5 rounded-xl transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5"
            >
              Jogar Agora
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative py-12 md:py-20 overflow-hidden bg-white border-b-4 border-black">
        {/* Subtle decorative tennis court gridlines backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-5 flex items-center justify-center">
          <div className="w-[800px] h-[600px] border-4 border-black relative rounded-3xl">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-black" />
            <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-black" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Copy Text */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <div className="inline-flex self-start items-center gap-2 px-3 py-1 bg-zinc-100 border-2 border-black rounded-lg text-xs font-mono font-black uppercase text-zinc-900">
                <Trophy className="h-3.5 w-3.5 text-[#FEC901] fill-[#FEC901]" />
                O App Nº1 de Palpites de Tênis
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black tracking-tight text-neutral-900 leading-[1.1] select-none">
                Escolha os <span className="underline decoration-4" style={{ decorationColor: currentSlam.primaryColor }}>Ganhadores</span>.<br />
                Acompanhe o Jogo.<br />
                Domine o Ranking.
              </h1>

              <p className="text-base md:text-lg text-zinc-600 font-sans max-w-2xl leading-relaxed">
                Mostre que você realmente entende de tênis. Escolha o vencedor de cada partida rodada por rodada em Wimbledon, Roland Garros, US Open, Australian Open e muito mais. Ganhe pontos com placares em tempo real e dispute a liderança global!
              </p>

              {/* Dynamic Registration Form widget */}
              <div id="download" className="bg-[#F6F6F6] p-5 rounded-2xl border-3 border-black shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] max-w-xl">
                <h3 className="font-display font-bold text-sm text-black mb-3">
                  🔥 Receba o link para download direto no seu e-mail:
                </h3>

                <AnimatePresence mode="wait">
                  {!submittedForm ? (
                    <motion.form 
                      key="form-access"
                      onSubmit={handleSubmitEmail} 
                      className="flex flex-col sm:flex-row gap-2.5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="relative flex-1">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                        <input
                          type="email"
                          required
                          placeholder="Digite seu melhor e-mail..."
                          value={requestedEmail}
                          onChange={(e) => setRequestedEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-zinc-200 focus:border-black outline-none rounded-xl text-sm font-sans placeholder-zinc-400 transition-colors"
                        />
                      </div>
                      <button
                        type="submit"
                        className="py-3 px-6 bg-black text-[#1DFF00] font-display font-black text-xs tracking-widest uppercase rounded-xl border-3 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
                      >
                        Enviar Convite <ArrowRight className="h-4.5 w-4.5" />
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="form-success"
                      className="text-center sm:text-left py-2 font-mono"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                    >
                      <div className="flex flex-col sm:flex-row items-center gap-3 text-emerald-800 bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
                        <CheckCircle className="h-6 w-6 text-emerald-600 shrink-0" />
                        <div>
                          <p className="text-xs font-bold font-sans">Acesso Garantido com Sucesso!</p>
                          <p className="text-[11px] text-emerald-600 font-sans">Enviamos as credenciais beta exclusivas do Tennis Genius para <span className="font-mono font-bold text-emerald-900">{requestedEmail}</span>!</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Micro proof status */}
                <div className="flex items-center gap-6 mt-3.5 text-[11px] text-zinc-500 font-mono">
                  <span className="flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-zinc-600" /> Disponível para iOS & Android
                  </span>
                  <span className="flex items-center gap-1">
                    <Check className="h-3.5 w-3.5 text-zinc-600" /> 100% Clássico sem Ads
                  </span>
                </div>
              </div>

              {/* Badges and platforms */}
              <div className="flex items-center gap-4 py-1.5 opacity-90">
                <span className="text-zinc-500 font-mono text-xs font-bold uppercase select-none shrink-0">BAIXE JÁ:</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 border border-zinc-200 bg-zinc-50 py-1.5 px-3 rounded-lg text-xs font-mono font-semibold">
                    <Smartphone className="h-3.5 w-3.5 text-zinc-600" /> Apple App Store
                  </div>
                  <div className="flex items-center gap-1.5 border border-zinc-200 bg-zinc-50 py-1.5 px-3 rounded-lg text-xs font-mono font-semibold">
                    <Smartphone className="h-3.5 w-3.5 text-zinc-600" /> Google Play
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column App Logo Card Branding, as attached in figma style */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                initial={{ y: 0 }}
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="w-full max-w-[340px]"
              >
                {/* Variant vertical from logo images */}
                <TennisGeniusLogo variant="vertical" className="w-[300px] md:w-[340px] shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] rounded-xl" />
                <div className="text-center mt-4">
                  <span className="text-[11px] font-mono tracking-widest text-zinc-400 bg-zinc-100 py-1 px-3 border border-zinc-200 rounded-full inline-block">
                    LOGO CLÁSSICO TENNIS COURT Badges
                  </span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* THREE VALUE PROP QUICK FEATURES HERO */}
      <section id="como-funciona" className="py-12 bg-[#F6F6F6] border-b-4 border-black font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="w-12 h-12 bg-black text-[#1DFF00] rounded-xl flex items-center justify-center font-display font-black text-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-4">
                1
              </div>
              <h3 className="text-lg font-display font-black text-black">Preveja os Ganhadores</h3>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Navegue pelas disputas oficiais e registre quem você acha que avançará para a próxima fase. Ganhe pontuações robustas de bônus apostando na quantidade de sets!
              </p>
            </div>

            <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="w-12 h-12 bg-black text-[#1DFF00] rounded-xl flex items-center justify-center font-display font-black text-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-4">
                2
              </div>
              <h3 className="text-lg font-display font-black text-black">Acompanhe em Tempo Real</h3>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Nossa engine de live scores acompanha ponto a ponto o andamento das quadras tradicionais de Wimbledon de maneira ultra-rápida. Seu palpite atualiza conforme os aces!
              </p>
            </div>

            <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="w-12 h-12 bg-black text-[#1DFF00] rounded-xl flex items-center justify-center font-display font-black text-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-4">
                3
              </div>
              <h3 className="text-lg font-display font-black text-black">Suba as Ligas</h3>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Ganhe XP, mostre sua consistência estatística de acertos de forma competitiva, dispute o pódio na tabela mundial e crie ligas e chaves exclusivas para o seu grupo de amigos!
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CORE INTERACTIVE COURTS SELECTOR SECTIONS */}
      <section className="py-16 md:py-24 bg-white border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col gap-10">
          
          <div className="max-w-3xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-mono font-black tracking-widest text-zinc-500 uppercase">
              VIVENCIE TODOS OS GRAND SLAMS
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-black leading-tight select-none">
              A Atmosfera do Tênis Clássico nas suas mãos
            </h2>
            <p className="text-sm text-zinc-500 font-sans max-w-xl mx-auto">
              Cada torneio possui um ecossistema próprio. Clique nas abas abaixo para alterar a quadra e o esquema de cores interativo do app de acordo com a fita oficial!
            </p>
          </div>

          <TennisCourt
            selectedSlam={currentSlam}
            activeSlamId={activeSlamId}
            onSelectSlam={(id) => setActiveSlamId(id)}
            slamsList={GRAND_SLAMS_DATA}
          />

        </div>
      </section>

      {/* INTERACTIVE PLAY MATCHES SIMULATORS */}
      <section id="simulador" className="py-16 bg-[#F0F0F0] border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          
          <div className="max-w-3xl flex flex-col gap-1">
            <span className="text-xs font-mono font-black tracking-widest text-zinc-500 uppercase">
              ARENA INTERATIVA DE PREVISÃO
            </span>
            <h2 className="text-3xl font-display font-black text-black leading-tight">
              Simule seus Palpites de Tênis
            </h2>
            <p className="text-sm text-zinc-500 font-sans">
              As partidas abaixo estão ativas. Simule seu palpite clicando no jogador de sua escolha e veja seu score de bônus subir em tempo real na aba!
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 md:p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <MatchesSimulator
              onAddScore={handleAddScore}
              userScore={userScore}
              highlightColor={currentSlam.accentColor}
              accentColor={currentSlam.primaryColor}
              activeSlamId={activeSlamId}
            />
          </div>

        </div>
      </section>

      {/* GLOBAL LEADERBOARD AND COMPETITORS SECTIONS */}
      <section id="ranking" className="py-16 md:py-24 bg-white border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          
          <div className="max-w-3xl flex flex-col gap-1 select-none">
            <span className="text-xs font-mono font-black tracking-widest text-zinc-500 uppercase">
              CONCORRA COM EX-JOGADORES E ESPECIALISTAS
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-black text-black">
              Dispute a Liderança do Ranking Global
            </h2>
            <p className="text-sm text-zinc-500 font-sans">
              Cada acerto de palpite te move posições acima. À medida que você participa no simulador acima, veja seu avatar de competidor subir na tabela do Grand Slam de {currentSlam.name}!
            </p>
          </div>

          <LeaderboardAndStats userScore={userScore} />

        </div>
      </section>

      {/* WHY TENNIS GENIUS APP CARD OVERVIEW */}
      <section className="py-16 bg-[#F6F6F6] border-b-4 border-black font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-3">
            <h2 className="text-3xl font-display font-black text-black">
              Por Que Escolher o Jogo de Tênis do Pro?
            </h2>
            <p className="text-sm text-zinc-500">
              Desenhado por e para fanáticos das quadras de saibro, grama e carpete. Conheça as vantagens de vivenciar as quadras oficiais:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white border-2 border-zinc-200 p-5 rounded-2xl flex flex-col gap-3">
              <div className="p-3 bg-zinc-50 rounded-lg border border-zinc-100 self-start">
                <TrendingUp className="h-5 w-5 text-zinc-700" />
              </div>
              <h4 className="text-base font-display font-extrabold text-[#222222]">Estatísticas de Head-to-Head</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Consulte análises pré-jogo extensas sobre o histórico direto de vitórias em cada tipo de piso antes de validar seu palpite decisivo.
              </p>
            </div>

            <div className="bg-white border-2 border-zinc-200 p-5 rounded-2xl flex flex-col gap-3">
              <div className="p-3 bg-zinc-50 rounded-lg border border-zinc-100 self-start">
                <Award className="h-5 w-5 text-zinc-700" />
              </div>
              <h4 className="text-base font-display font-extrabold text-[#222222]">Prêmios por Temporada</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Os 10 melhores colocados de cada Grand Slam oficial são presenteados com raquetes oficiais exclusivas, bonés autografados e ingressos.
              </p>
            </div>

            <div className="bg-white border-2 border-zinc-200 p-5 rounded-2xl flex flex-col gap-3">
              <div className="p-3 bg-zinc-50 rounded-lg border border-zinc-100 self-start">
                <Users className="h-5 w-5 text-zinc-700" />
              </div>
              <h4 className="text-base font-display font-extrabold text-[#222222]">Ligas Privadas Licenciadas</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Crie de forma rápida ligas internas para o seu clube de tênis local ou sua comunidade, acompanhando de perto quem é o verdadeiro campeão.
              </p>
            </div>

            <div className="bg-white border-2 border-zinc-200 p-5 rounded-2xl flex flex-col gap-3">
              <div className="p-3 bg-zinc-50 rounded-lg border border-zinc-100 self-start">
                <BookOpen className="h-5 w-5 text-zinc-700" />
              </div>
              <h4 className="text-base font-display font-extrabold text-[#222222]">Copa dos Palpiteores</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Participe de copas simultâneas cruzando previsões da ATP e da WTA ao longo de todo o calendário da temporada de tênis internacional.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 bg-white border-b-4 border-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10 flex flex-col gap-2">
            <span className="text-xs font-mono font-black tracking-widest text-zinc-400 uppercase">
              RECURSOS DO USUAL
            </span>
            <h2 className="text-3xl font-display font-black text-black select-none">
              Dúvidas Frequentes
            </h2>
            <p className="text-sm text-zinc-500 font-sans">
              Algumas respostas diretas para você começar a prever os matches de tênis imediatamente.
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            {faqData.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div 
                  key={index} 
                  className="border-2 border-black rounded-xl bg-[#F6F6F6] overflow-hidden transition-all duration-200"
                >
                  <button 
                    onClick={() => handleToggleFaq(index)}
                    className="w-full text-left p-4 md:p-5 flex items-center justify-between font-display font-extrabold text-sm md:text-base text-zinc-900 cursor-pointer hover:bg-zinc-100 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`h-5 w-5 text-zinc-600 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="border-t-2 border-black bg-white"
                      >
                        <p className="p-4 md:p-5 text-xs md:text-sm text-zinc-600 leading-relaxed font-sans">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-16 bg-black text-white relative overflow-hidden">
        {/* Neon Tennis Ball visual ambient detail */}
        <div className="absolute -right-32 -bottom-32 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: '#1DFF00' }} />
        <div className="absolute -left-32 -top-32 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: currentSlam.primaryColor }} />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center gap-7">
          
          {/* Classic small app logo representation inside CTA */}
          <TennisGeniusLogo variant="icon" className="h-20 w-20 mx-auto" themeColor={currentSlam.primaryColor} />

          <h2 className="text-3xl md:text-5xl font-display font-black leading-tight max-w-3xl select-none">
            Pronto para se Tornar o Verdadeiro <span className="text-[#1DFF00]">Tennis Genius</span>?
          </h2>

          <p className="text-zinc-400 text-sm md:text-base font-sans max-w-xl mx-auto leading-relaxed">
            Não assista aos Grand Slams passivamente. Faça parte de cada ace, quebra de serviço e match-point. Baixe agora e garanta sua vaga exclusiva na próxima temporada de palpites clássicos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md pt-2">
            <a 
              href="#download" 
              className="w-full sm:w-auto text-center py-3.5 px-8 bg-[#1DFF00] hover:bg-lime-400 text-black font-display font-black text-xs tracking-widest uppercase rounded-xl transition-all shadow-md transform hover:scale-102 cursor-pointer"
            >
              Garantir Meu Acesso
            </a>
            <a 
              href="#simulador" 
              className="w-full sm:w-auto text-center py-3.5 px-8 bg-transparent border-2 border-white/40 hover:border-white text-white font-display font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer"
            >
              Simular Partida
            </a>
          </div>

          <div className="pt-2 text-zinc-500 font-mono text-xs">
            Disponível para iOS e Android • Licenciado oficialmente para os fãs de tênis
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111111] border-t-4 border-black text-zinc-500 text-xs py-10 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <div className="flex items-center gap-2">
              <span className="text-white font-display font-black tracking-widest">TENNIS GENIUS</span>
              <span className="bg-zinc-800 text-[#1DFF00] px-2 py-0.5 rounded text-[9px] font-bold border border-zinc-700">CLASSIC VERSION v1.0</span>
            </div>
            <p className="text-[11px] text-zinc-600 font-sans mt-1">
              Copyright © 2026 Tennis Genius App. Todos os direitos reservados.
            </p>
          </div>

          <div className="flex items-center gap-6 font-semibold select-none">
            <a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a>
            <a href="#simulador" className="hover:text-white transition-colors">Simular</a>
            <a href="#ranking" className="hover:text-white transition-colors">Ligas</a>
            <a href="#faq" className="hover:text-white transition-colors">Termos</a>
          </div>

          <div className="text-zinc-600 text-center md:text-right text-[11px] font-sans">
            Feito com carinho para todos os fãs de Grand Slams e apaixonados pelo esporte da raquete.
          </div>

        </div>
      </footer>

    </div>
  );
}
