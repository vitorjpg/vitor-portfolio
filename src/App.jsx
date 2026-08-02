import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Box, GraduationCap, Calendar, 
  Layout, MessageSquare, ExternalLink, Mail, 
  Code, User, Cpu, CheckCircle2, MessageCircle, 
  Smartphone, Globe, ChevronRight, Laptop
} from 'lucide-react';

// Componente de Card de Serviço
const ServiceCard = ({ icon: Icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 bg-[#121214] border border-white/5 rounded-3xl hover:border-blue-600 transition-all duration-300 group"
  >
    <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

// Componente de Passo a Passo
const Step = ({ number, title, desc }) => (
  <div className="flex gap-6 items-start">
    <div className="flex-shrink-0 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-black text-xl shadow-lg shadow-blue-600/20">
      {number}
    </div>
    <div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

function App() {
  return (
    <div className="bg-[#0a0a0c] text-white selection:bg-blue-600 scroll-smooth font-sans">
      
      {/* --- MENU / NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0c]/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-black text-blue-600 italic">VH</div>
          <div className="hidden md:flex gap-8 text-sm font-bold text-gray-400">
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="#projetos" className="hover:text-white transition-colors">Projetos</a>
            <a href="#como-funciona" className="hover:text-white transition-colors">Como Funciona</a>
            <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
          </div>
          <a href="#contato" className="bg-blue-600 px-5 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all">Orçamento</a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 text-center relative overflow-hidden pt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[130px] rounded-full"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <span className="text-blue-600 font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs mb-6 block">Especialista em Desenvolvimento de Software</span>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[0.85] tracking-tighter">
            Vitor <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">Hugo</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
            Desenvolvimento de sistemas personalizados para empresas. Automatizo processos e transformo planilhas em aplicações inteligentes.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a href="#contato" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl active:scale-95">Solicitar orçamento</a>
            <a href="#projetos" className="bg-white/5 hover:bg-white/10 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all border border-white/10 active:scale-95">Ver projetos</a>
          </div>
        </motion.div>
      </section>

      {/* --- SEÇÃO SERVIÇOS --- */}
      <section id="servicos" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">Soluções que eu entrego</h2>
          <p className="text-gray-500 max-w-xl mx-auto font-medium font-lg">Sistemas robustos focados em resolver problemas reais de gestão.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard icon={TrendingUp} title="Financeiros" desc="Dashboards e controle de caixa inteligente como o FinPilot IA." />
          <ServiceCard icon={Box} title="Estoque" desc="Gestão de inventário e alertas de reposição automáticos." />
          <ServiceCard icon={GraduationCap} title="Escolares" desc="Plataformas para gestão de alunos, notas e frequências." />
          <ServiceCard icon={Calendar} title="Agendamento" desc="Sistemas de reserva para barbearias, clínicas e consultórios." />
          <ServiceCard icon={Smartphone} title="Landing Pages" desc="Páginas de alta conversão para vender seu produto ou serviço." />
          <ServiceCard icon={Layout} title="Dashboards ADM" desc="Painéis de controle para visualizar todas as métricas do negócio." />
          <ServiceCard icon={MessageSquare} title="Chatbots IA" desc="Integração de inteligência artificial para atendimento automático." />
          <ServiceCard icon={Code} title="APIs & Integrações" desc="Conectividade entre sistemas e automação de banco de dados." />
        </div>
      </section>

{/* --- SEÇÃO PROJETOS --- */}
      <section id="projetos" className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-16 text-center md:text-left tracking-tighter">Projetos em Destaque</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* PROJETO 1: FinPilot IA */}
            <div className="bg-[#121214] p-10 rounded-[3rem] border border-white/5 hover:border-blue-600/30 transition-all group">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-blue-500 mb-2">FinPilot IA</h3>
                  <p className="text-gray-500 font-medium italic text-sm tracking-widest uppercase">Analista Financeiro Autônomo</p>
                </div>
                <a href="https://fin-pilot-amber.vercel.app/" target="_blank" className="text-gray-500 hover:text-white transition-colors">
                  <ExternalLink size={24} />
                </a>
              </div>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                Sistema completo que utiliza Llama 3.3 para analisar gastos e metas financeiras através de um chat inteligente conectado ao banco de dados.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="text-[10px] font-bold bg-white/5 px-4 py-2 rounded-full uppercase text-blue-400 border border-blue-400/20">React</span>
                <span className="text-[10px] font-bold bg-white/5 px-4 py-2 rounded-full uppercase text-blue-400 border border-blue-400/20">FastAPI</span>
                <span className="text-[10px] font-bold bg-white/5 px-4 py-2 rounded-full uppercase text-blue-400 border border-blue-400/20">Llama 3.3</span>
              </div>
            </div>

            {/* PROJETO 2: SmartGrades IA */}
            <div className="bg-[#121214] p-10 rounded-[3rem] border border-white/5 hover:border-blue-600/30 transition-all group shadow-2xl shadow-blue-900/5">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-blue-500 mb-2 font-mono">SmartGrades IA</h3>
                  <p className="text-gray-500 font-medium italic text-sm tracking-widest uppercase">Gestão Escolar Inteligente</p>
                </div>
                <a href="https://vitorjpg.github.io/smartgrades-ia/" target="_blank" className="text-gray-500 hover:text-white transition-colors">
                  <ExternalLink size={24} />
                </a>
              </div>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                Plataforma de gestão educacional que automatiza o acompanhamento de notas e desempenho acadêmico, transformando a organização escolar em um processo digital moderno.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="text-[10px] font-bold bg-white/5 px-4 py-2 rounded-full uppercase text-blue-400 border border-blue-400/20">React</span>
                <span className="text-[10px] font-bold bg-white/5 px-4 py-2 rounded-full uppercase text-blue-400 border border-blue-400/20">Tailwind</span>
                <span className="text-[10px] font-bold bg-white/5 px-4 py-2 rounded-full uppercase text-blue-400 border border-blue-400/20">Vite</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- COMO FUNCIONA --- */}
      <section id="como-funciona" className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-black mb-20 text-center tracking-tighter">Como eu trabalho</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-12">
            <Step number="1" title="Primeiro Contato" desc="Conversamos sobre a sua necessidade e os problemas que você quer resolver." />
            <Step number="2" title="Planejamento" desc="Desenho a solução e faço um orçamento detalhado de prazos e valores." />
            <Step number="3" title="Desenvolvimento" desc="Mão na massa! Criamos o sistema com as tecnologias mais modernas do mercado." />
          </div>
          <div className="space-y-12">
            <Step number="4" title="Entrega e Testes" desc="Você testa o sistema em tempo real e fazemos os ajustes finais." />
            <Step number="5" title="Suporte" desc="Dou todo o treinamento e suporte inicial para garantir que tudo rode perfeitamente." />
            <Step number="6" title="Sucesso" desc="Seu negócio agora é digital, automatizado e pronto para crescer." />
          </div>
        </div>
      </section>

      {/* --- SOBRE MIM --- */}
      <section id="sobre" className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-8 uppercase tracking-tighter text-blue-600">Sobre mim</h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-medium">
            Trabalho desenvolvendo sistemas personalizados para pequenas empresas e profissionais autônomos. 
            Meu foco é criar soluções simples, rápidas e fáceis de usar, <span className="text-white font-bold underline decoration-blue-600 underline-offset-8">sempre pensando no problema real do cliente.</span>
          </p>
        </div>
      </section>

      {/* --- CONTATO --- */}
      <section id="contato" className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-b from-blue-600 to-blue-900 p-12 md:p-24 rounded-[4rem] text-center shadow-2xl shadow-blue-600/20">
          <h2 className="text-4xl md:text-7xl font-black mb-8 leading-none tracking-tighter">Vamos conversar?</h2>
          <p className="text-blue-100 text-lg md:text-xl mb-12 opacity-80 font-medium">Me conte o que você precisa e eu te ajudo com a melhor solução técnica.</p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6">
            <a href="https://wa.me/11948372419" target="_blank" className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-gray-100 transition-all flex items-center gap-3">
              <MessageCircle size={28} /> Iniciar conversa
            </a>
          </div>
          <div className="flex justify-center gap-10 mt-16 text-blue-200">
            <a href="#" className="hover:text-white transition-all transform hover:scale-110"><Code size={30} /></a>
            <a href="#" className="hover:text-white transition-all transform hover:scale-110"><User size={30} /></a>
            <a href="#" className="hover:text-white transition-all transform hover:scale-110"><Mail size={30} /></a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 text-center text-gray-600 text-xs border-t border-white/5 font-medium">
        <p>© 2024 Vitor Hugo • Especialista em Software</p>
      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <a href="https://wa.me/11948372419" className="fixed bottom-8 right-8 bg-green-500 p-5 rounded-full shadow-2xl text-white hover:scale-110 hover:rotate-12 active:scale-95 transition-all z-50">
        <MessageCircle size={32} />
      </a>

    </div>
  );
}

export default App;