"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import LoginPage from "@/components/LoginPage";
import { 
  Home, 
  Users, 
  TrendingUp, 
  Dumbbell,
  Plus,
  Heart,
  MessageCircle,
  Share2,
  Play,
  BarChart3,
  Calendar,
  Target,
  Award,
  ChevronRight,
  Activity,
  LogOut,
  Clock,
  Zap
} from "lucide-react";

export default function MaisAltura() {
  const { user, loading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00FF57] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {/* Header com Logo */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#00FF57] to-[#00CC45] flex items-center justify-center shadow-lg shadow-[#00FF57]/20">
                <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-[#0D0D0D] font-bold" strokeWidth={3} />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                <span className="text-white">Mais</span>
                <span className="text-[#00FF57]"> Altura</span>
              </h1>
            </div>
            <button 
              onClick={signOut}
              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 sm:pt-20 pb-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeTab === "dashboard" && <Dashboard user={user} />}
          {activeTab === "comunidade" && <Comunidade />}
          {activeTab === "evolucao" && <Evolucao />}
          {activeTab === "exercicios" && <Exercicios />}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-xl border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-around h-16 sm:h-20">
            <NavButton
              icon={Home}
              label="Início"
              active={activeTab === "dashboard"}
              onClick={() => setActiveTab("dashboard")}
            />
            <NavButton
              icon={Users}
              label="Comunidade"
              active={activeTab === "comunidade"}
              onClick={() => setActiveTab("comunidade")}
            />
            <NavButton
              icon={TrendingUp}
              label="Evolução"
              active={activeTab === "evolucao"}
              onClick={() => setActiveTab("evolucao")}
            />
            <NavButton
              icon={Dumbbell}
              label="Exercícios"
              active={activeTab === "exercicios"}
              onClick={() => setActiveTab("exercicios")}
            />
          </div>
        </div>
      </nav>
    </div>
  );
}

function NavButton({ icon: Icon, label, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-300 ${
        active
          ? "text-[#00FF57]"
          : "text-white/40 hover:text-white/70"
      }`}
    >
      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${active ? "drop-shadow-[0_0_8px_rgba(0,255,87,0.5)]" : ""}`} strokeWidth={active ? 2.5 : 2} />
      <span className="text-xs sm:text-sm font-medium">{label}</span>
    </button>
  );
}

function Dashboard({ user }: any) {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-[#00FF57]/10 to-transparent border border-[#00FF57]/20 rounded-2xl p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Olá, {user.email?.split('@')[0]}! 👋</h2>
        <p className="text-white/60 text-sm sm:text-base">Continue sua jornada de crescimento hoje</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          icon={Activity}
          label="Altura Atual"
          value="172 cm"
          change="+2 cm"
          positive
        />
        <StatCard
          icon={Target}
          label="Meta"
          value="180 cm"
          change="8 cm restantes"
        />
        <StatCard
          icon={Calendar}
          label="Dias Ativos"
          value="45"
          change="+5 esta semana"
          positive
        />
        <StatCard
          icon={Award}
          label="Conquistas"
          value="12"
          change="3 novas"
          positive
        />
      </div>

      {/* Progress Card */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-[#00FF57]/30 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg sm:text-xl font-bold">Progresso Mensal</h3>
          <span className="text-[#00FF57] text-sm font-semibold">+1.2 cm</span>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/60">Janeiro</span>
              <span className="text-white/80">85%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#00FF57] to-[#00CC45] rounded-full w-[85%] shadow-lg shadow-[#00FF57]/30"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <ActionCard
          icon={Dumbbell}
          title="Treino Diário"
          description="15 min de exercícios"
          color="[#00FF57]"
        />
        <ActionCard
          icon={BarChart3}
          title="Registrar Medida"
          description="Atualize sua altura"
          color="[#00FF57]"
        />
      </div>
    </div>
  );
}

function Comunidade() {
  const posts = [
    {
      id: 1,
      user: "Carlos Silva",
      avatar: "CS",
      time: "2h atrás",
      content: "Finalmente atingi 175cm! 🎉 Foram 6 meses de dedicação total. Obrigado pela comunidade incrível!",
      likes: 234,
      comments: 45,
      image: true
    },
    {
      id: 2,
      user: "Marina Costa",
      avatar: "MC",
      time: "5h atrás",
      content: "Dica: alongamento matinal fez TODA diferença na minha postura. Cresci 1cm só corrigindo!",
      likes: 189,
      comments: 32,
      image: false
    },
    {
      id: 3,
      user: "Pedro Alves",
      avatar: "PA",
      time: "1d atrás",
      content: "Alguém mais fazendo o desafio de 30 dias? Vamos criar um grupo! 💪",
      likes: 156,
      comments: 67,
      image: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl sm:text-3xl font-bold">Comunidade</h2>
        <button className="px-4 py-2 bg-[#00FF57] text-[#0D0D0D] rounded-xl font-semibold text-sm hover:bg-[#00CC45] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#00FF57]/20">
          + Novo Post
        </button>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#00FF57]/30 transition-all duration-300"
          >
            {/* User Info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00FF57] to-[#00CC45] flex items-center justify-center font-bold text-[#0D0D0D]">
                {post.avatar}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">{post.user}</h4>
                <p className="text-sm text-white/50">{post.time}</p>
              </div>
            </div>

            {/* Content */}
            <p className="text-white/80 mb-4">{post.content}</p>

            {/* Mock Image */}
            {post.image && (
              <div className="mb-4 h-48 bg-gradient-to-br from-[#00FF57]/20 to-[#00CC45]/10 rounded-xl border border-[#00FF57]/20 flex items-center justify-center">
                <Play className="w-16 h-16 text-[#00FF57]/50" />
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-6 pt-4 border-t border-white/5">
              <button className="flex items-center gap-2 text-white/60 hover:text-[#00FF57] transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-white/60 hover:text-[#00FF57] transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 text-white/60 hover:text-[#00FF57] transition-colors ml-auto">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Evolucao() {
  const measurements = [
    { date: "01/01", height: 170 },
    { date: "08/01", height: 170.3 },
    { date: "15/01", height: 170.8 },
    { date: "22/01", height: 171.2 },
    { date: "29/01", height: 172 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Sua Evolução</h2>
        <p className="text-white/60">Acompanhe seu progresso ao longo do tempo</p>
      </div>

      {/* Chart Card */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-[#00FF57]/30 transition-all duration-300">
        <h3 className="text-lg sm:text-xl font-bold mb-6">Gráfico de Crescimento</h3>
        
        {/* Mock Chart */}
        <div className="h-64 sm:h-80 flex items-end justify-between gap-2 sm:gap-4 px-2 sm:px-4">
          {measurements.map((m, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-gradient-to-t from-[#00FF57] to-[#00CC45] rounded-t-lg relative group hover:scale-105 transition-transform duration-300"
                style={{ height: `${((m.height - 169) / 3) * 100}%` }}>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#00FF57] text-[#0D0D0D] px-2 py-1 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {m.height} cm
                </div>
              </div>
              <span className="text-xs text-white/50">{m.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8">
        <h3 className="text-lg sm:text-xl font-bold mb-6">Histórico de Medições</h3>
        <div className="space-y-4">
          {measurements.reverse().map((m, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-full bg-[#00FF57]/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#00FF57]" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{m.height} cm</p>
                <p className="text-sm text-white/50">{m.date}/2024</p>
              </div>
              {i < measurements.length - 1 && (
                <span className="text-[#00FF57] text-sm font-semibold">
                  +{(m.height - measurements[i + 1].height).toFixed(1)} cm
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Exercicios() {
  const exercises = [
    {
      id: 1,
      title: "Alongamento de Coluna",
      duration: "10 min",
      difficulty: "Iniciante",
      category: "Alongamento",
      description: "Deite de costas, puxe os joelhos em direção ao peito e abrace-os por 30 segundos. Repita 3 vezes.",
      benefits: "Descomprime a coluna vertebral e melhora a postura"
    },
    {
      id: 2,
      title: "Cobra (Yoga)",
      duration: "8 min",
      difficulty: "Iniciante",
      category: "Alongamento",
      description: "Deite de barriga para baixo, apoie as mãos no chão e levante o tronco mantendo o quadril no chão.",
      benefits: "Alonga toda a coluna e fortalece as costas"
    },
    {
      id: 3,
      title: "Pendurar na Barra",
      duration: "5 min",
      difficulty: "Intermediário",
      category: "Descompressão",
      description: "Pendure-se em uma barra fixa por 20-30 segundos. Descanse 1 minuto e repita 5 vezes.",
      benefits: "Descomprime a coluna pela gravidade e alonga todo o corpo"
    },
    {
      id: 4,
      title: "Ponte (Glúteos)",
      duration: "10 min",
      difficulty: "Iniciante",
      category: "Fortalecimento",
      description: "Deite de costas, dobre os joelhos e levante o quadril formando uma linha reta. Segure por 30s.",
      benefits: "Fortalece core e melhora alinhamento postural"
    },
    {
      id: 5,
      title: "Gato-Vaca",
      duration: "8 min",
      difficulty: "Iniciante",
      category: "Alongamento",
      description: "De quatro, alterne entre arquear e arredondar as costas lentamente. 15 repetições.",
      benefits: "Aumenta flexibilidade da coluna e melhora mobilidade"
    },
    {
      id: 6,
      title: "Alongamento de Pernas",
      duration: "12 min",
      difficulty: "Iniciante",
      category: "Alongamento",
      description: "Sentado, estenda as pernas e tente tocar os pés. Mantenha por 30 segundos cada perna.",
      benefits: "Alonga posteriores das pernas e melhora flexibilidade geral"
    }
  ];

  const tips = [
    "Durma pelo menos 8 horas por noite - hormônio do crescimento é liberado durante o sono",
    "Mantenha uma alimentação rica em proteínas, cálcio e vitamina D",
    "Pratique exercícios de alongamento diariamente pela manhã e à noite",
    "Evite má postura durante o dia - mantenha coluna ereta ao sentar",
    "Beba bastante água - hidratação é essencial para saúde dos discos vertebrais",
    "Evite carregar peso excessivo nas costas - prejudica a coluna"
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Exercícios para Casa</h2>
        <p className="text-white/60">Alongamentos e exercícios para fazer em casa sem equipamentos</p>
      </div>

      {/* Exercises Grid */}
      <div>
        <h3 className="text-lg sm:text-xl font-bold mb-4">Rotina Diária Recomendada</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {exercises.map((exercise) => (
            <div
              key={exercise.id}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#00FF57]/30 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="font-bold text-lg mb-2">{exercise.title}</h4>
                  <div className="flex items-center gap-3 text-sm text-white/60 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {exercise.duration}
                    </span>
                    <span className="px-2 py-1 bg-[#00FF57]/10 text-[#00FF57] rounded-lg text-xs font-semibold">
                      {exercise.difficulty}
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#00FF57]/10 flex items-center justify-center flex-shrink-0">
                  <Dumbbell className="w-6 h-6 text-[#00FF57]" />
                </div>
              </div>

              <p className="text-white/70 text-sm mb-3">{exercise.description}</p>
              
              <div className="flex items-start gap-2 p-3 bg-[#00FF57]/5 rounded-lg border border-[#00FF57]/10">
                <Zap className="w-4 h-4 text-[#00FF57] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/60">{exercise.benefits}</p>
              </div>

              <button className="mt-4 w-full py-2 bg-white/5 hover:bg-[#00FF57] hover:text-[#0D0D0D] rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                Iniciar Exercício
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-gradient-to-br from-[#00FF57]/10 to-transparent border border-[#00FF57]/20 rounded-2xl p-6 sm:p-8">
        <h3 className="text-lg sm:text-xl font-bold mb-4">Dicas Essenciais para Crescimento</h3>
        <div className="space-y-3">
          {tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
              <div className="w-6 h-6 rounded-full bg-[#00FF57] flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[#0D0D0D] text-xs font-bold">{i + 1}</span>
              </div>
              <p className="text-white/80 text-sm">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Warning Card */}
      <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6">
        <h4 className="font-bold text-orange-400 mb-2 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Importante
        </h4>
        <p className="text-white/70 text-sm">
          Estes exercícios ajudam a melhorar postura e descomprimir a coluna, o que pode resultar em ganho de altura aparente. 
          Consulte um profissional de saúde antes de iniciar qualquer rotina de exercícios. Resultados variam de pessoa para pessoa.
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, change, positive }: any) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 hover:border-[#00FF57]/30 transition-all duration-300 hover:scale-105">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#00FF57]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#00FF57]" />
        </div>
      </div>
      <p className="text-white/60 text-xs sm:text-sm mb-1">{label}</p>
      <p className="text-xl sm:text-2xl font-bold mb-1">{value}</p>
      <p className={`text-xs sm:text-sm ${positive ? "text-[#00FF57]" : "text-white/50"}`}>
        {change}
      </p>
    </div>
  );
}

function ActionCard({ icon: Icon, title, description, color }: any) {
  return (
    <button className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#00FF57]/30 transition-all duration-300 hover:scale-105 text-left group">
      <div className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-6 h-6 text-${color}`} />
      </div>
      <h4 className="font-bold mb-1">{title}</h4>
      <p className="text-sm text-white/60">{description}</p>
    </button>
  );
}
