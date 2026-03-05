/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  ShieldCheck, 
  FileDown, 
  Palette, 
  Star, 
  ThumbsUp, 
  Plus, 
  Bell, 
  ChevronDown, 
  Eye, 
  Pencil, 
  Download, 
  Trash2, 
  UploadCloud, 
  Sparkles, 
  ZoomIn, 
  ZoomOut, 
  Mail, 
  MapPin, 
  Link as LinkIcon,
  ArrowRight,
  UserPlus,
  UserCheck,
  FileEdit,
  LayoutGrid,
  BarChart3,
  Briefcase
} from 'lucide-react';
import { enhanceSummary, generateSkillsSuggestions } from './services/geminiService';

// --- Types ---
type Screen = 'landing' | 'dashboard' | 'login' | 'signup' | 'editor';

interface Resume {
  id: string;
  name: string;
  template: string;
  createdAt: string;
  score: number;
}

interface ResumeData {
  fullName: string;
  title: string;
  email: string;
  location: string;
  summary: string;
  experience: {
    role: string;
    company: string;
    period: string;
    bullets: string[];
  }[];
  skills: string[];
}

// --- Components ---

const LandingPage = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => (
  <div className="min-h-screen bg-background-light">
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-background-light/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <FileText className="text-primary w-8 h-8" />
          <span className="text-lg font-bold tracking-tight">ATS</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a className="hover:text-primary transition-colors" href="#">Funcionalidades</a>
          <a className="hover:text-primary transition-colors" href="#">Modelos</a>
          <a className="hover:text-primary transition-colors" href="#">Depoimentos</a>
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('login')} className="text-sm font-bold text-slate-600 hover:text-primary">Entrar</button>
          <button onClick={() => onNavigate('signup')} className="rounded-lg bg-primary px-5 py-2 text-sm font-bold text-white transition-all hover:opacity-90">
            Começar Grátis
          </button>
        </div>
      </div>
    </header>

    <main>
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
            <div className="flex flex-col gap-8 lg:w-1/2">
              <div className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                Novo: Modelos 2024 Atualizados
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="text-4xl font-black leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
                  Crie Currículos Profissionais <span className="text-primary">Aprovados por ATS</span>
                </h1>
                <p className="text-lg leading-relaxed text-slate-600 max-w-xl">
                  Otimize seu currículo para passar pelos sistemas de recrutamento automáticos e conquiste sua vaga ideal com modelos validados por especialistas.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => onNavigate('signup')} className="flex h-14 items-center justify-center rounded-xl bg-primary px-8 text-base font-bold text-white shadow-lg transition-all hover:-translate-y-1">
                  Criar Meu Currículo Agora
                </button>
                <button className="flex h-14 items-center justify-center rounded-xl border border-slate-200 bg-transparent px-8 text-base font-bold transition-all hover:bg-slate-100">
                  Ver Modelos
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-8 w-8 rounded-full border-2 border-background-light bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span>Junte-se a +10,000 profissionais aprovados</span>
              </div>
            </div>
            <div className="relative lg:w-1/2">
              <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 shadow-2xl overflow-hidden border border-slate-200">
                <img 
                  src="https://picsum.photos/seed/resume-app/800/600" 
                  alt="App Preview" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden md:block rounded-xl bg-white p-4 shadow-xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Score ATS: 98%</p>
                    <p className="text-[10px] text-slate-500">Pronto para envio</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Por que usar o ATS?</h2>
            <p className="mx-auto max-w-2xl text-slate-600">
              Nossa plataforma foi desenvolvida para garantir que seu perfil não seja descartado por robôs de seleção e se destaque para os recrutadores.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: 'Otimização ATS', desc: 'Utilizamos palavras-chave estratégicas e formatação específica que é 100% detectável pelos principais softwares de RH do mercado.' },
              { icon: FileDown, title: 'Exportação em PDF', desc: 'Gere arquivos PDF limpos, leves e estruturados. Nada de tabelas complexas ou imagens que confundem os robôs de triagem.' },
              { icon: Palette, title: 'Modelos Profissionais', desc: 'Designs modernos e minimalistas criados por especialistas em recrutamento para causar uma excelente primeira impressão.' }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col gap-6 rounded-2xl border border-slate-100 bg-background-light p-8 transition-all hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">O que nossos usuários dizem</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Ana Silva', role: 'Desenvolvedora Frontend', text: 'Consegui 3 entrevistas na mesma semana após refazer meu currículo aqui! A plataforma é extremamente intuitiva.', likes: 12 },
              { name: 'Carlos Mendes', role: 'Gerente de Projetos', text: 'Os modelos são lindos e muito fáceis de editar. Finalmente sinto que meu currículo reflete minha senioridade.', likes: 8 },
              { name: 'Juliana Lima', role: 'Analista de Marketing', text: 'Simplesmente o melhor criador de currículos que já usei. O foco em ATS faz toda a diferença nos resultados.', likes: 15 }
            ].map((testimonial, idx) => (
              <div key={idx} className="flex flex-col gap-6 rounded-xl bg-white p-6 shadow-sm border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/testi${idx}/100/100`} alt={testimonial.name} referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-600 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <ThumbsUp className="w-4 h-4" />
                  <span>{testimonial.likes} pessoas curtiram</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Pronto para dar o próximo passo na sua carreira?</h2>
          <p className="mb-10 text-slate-300 max-w-xl mx-auto">
            Crie seu currículo agora e aumente suas chances de ser chamado para entrevistas em até 3x.
          </p>
          <button onClick={() => onNavigate('signup')} className="rounded-xl bg-white px-10 py-4 text-lg font-bold text-primary shadow-xl transition-all hover:scale-105 active:scale-95">
            Começar Agora Grátis
          </button>
        </div>
      </section>
    </main>

    <footer className="border-t border-slate-200 py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
            <FileText className="text-primary w-6 h-6" />
              <span className="text-lg font-bold">ATS</span>
            </div>
            <p className="text-sm text-slate-500">
              Ajudando profissionais a conquistarem seus objetivos através de tecnologia e design de excelência.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold">Produto</h4>
            <nav className="flex flex-col gap-2 text-sm text-slate-500">
              <a className="hover:text-primary" href="#">Modelos</a>
              <a className="hover:text-primary" href="#">Preços</a>
              <a className="hover:text-primary" href="#">Recursos</a>
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold">Suporte</h4>
            <nav className="flex flex-col gap-2 text-sm text-slate-500">
              <a className="hover:text-primary" href="#">FAQ</a>
              <a className="hover:text-primary" href="#">Contato</a>
              <a className="hover:text-primary" href="#">Guia de Carreira</a>
            </nav>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold">Legal</h4>
            <nav className="flex flex-col gap-2 text-sm text-slate-500">
              <a className="hover:text-primary" href="#">Privacidade</a>
              <a className="hover:text-primary" href="#">Termos de Uso</a>
            </nav>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-100 pt-8 text-center text-sm text-slate-400">
          <p>© 2024 ATS. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  </div>
);

const Dashboard = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => {
  const resumes: Resume[] = [
    { id: '1', name: 'Currículo Desenvolvedor Frontend', template: 'Modern Minimalist', createdAt: '12 de Out, 2023', score: 85 },
    { id: '2', name: 'Currículo Gerente de Projetos', template: 'Executive Professional', createdAt: '05 de Out, 2023', score: 92 },
    { id: '3', name: 'Product Designer Senior', template: 'Creative Portfolio', createdAt: '28 de Set, 2023', score: 78 },
    { id: '4', name: 'Analista de Dados', template: 'Tech Clean', createdAt: '15 de Set, 2023', score: 88 },
  ];

  return (
    <div className="min-h-screen bg-background-light flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-primary text-white p-2 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-primary hidden sm:block">ATS</h1>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a className="text-primary font-semibold border-b-2 border-primary pb-1" href="#">Meus Currículos</a>
              <a className="text-slate-500 hover:text-primary transition-colors" href="#">Modelos</a>
              <a className="text-slate-500 hover:text-primary transition-colors" href="#">Vagas</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 cursor-pointer p-1 pr-3 hover:bg-slate-100 rounded-full transition-colors border border-transparent hover:border-slate-200">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                  <img src="https://picsum.photos/seed/lucas/100/100" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <span className="text-sm font-medium hidden sm:inline">Lucas Silva</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Meus Currículos</h2>
            <p className="text-slate-500">Gerencie seus currículos otimizados para sistemas ATS.</p>
          </div>
          <button onClick={() => onNavigate('editor')} className="flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all shadow-sm">
            <Plus className="w-5 h-5" />
            <span>Criar Novo Currículo</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">Total de Currículos</p>
            <p className="text-2xl font-bold text-primary">04</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">Downloads (Mês)</p>
            <p className="text-2xl font-bold text-primary">12</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">Pontuação Média ATS</p>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold text-primary">85%</p>
              <span className="text-xs text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">Excelente</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Nome do Currículo</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Data de Criação</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {resumes.map(resume => (
                  <tr key={resume.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-12 bg-slate-100 rounded flex items-center justify-center text-slate-400">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{resume.name}</p>
                          <p className="text-xs text-slate-500">Template: {resume.template}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {resume.createdAt}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-slate-500 hover:text-primary hover:bg-slate-100 rounded-lg transition-all" title="Ver">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button onClick={() => onNavigate('editor')} className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Editar">
                          <Pencil className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="Download PDF">
                          <Download className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" title="Excluir">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 md:pb-6 pb-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">© 2024 ATS. Todos os direitos reservados.</p>
        </div>
      </footer>

      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-slate-200 px-4 py-2 flex items-center justify-around z-50">
        <a className="flex flex-col items-center gap-1 text-primary" href="#">
          <FileText className="w-6 h-6" />
          <span className="text-[10px] font-bold">Currículos</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-medium">Modelos</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
          <Briefcase className="w-6 h-6" />
          <span className="text-[10px] font-medium">Vagas</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-slate-400" href="#">
          <UserCheck className="w-6 h-6" />
          <span className="text-[10px] font-medium">Perfil</span>
        </a>
      </div>
    </div>
  );
};

const AuthScreen = ({ type, onNavigate }: { type: 'login' | 'signup', onNavigate: (s: Screen) => void }) => (
  <div className="min-h-screen bg-background-light flex flex-col items-center justify-center p-4 gap-8 relative overflow-hidden">
    <div className="w-full max-w-md bg-white shadow-xl rounded-xl border border-slate-200 overflow-hidden z-10">
      <div className="p-8">
        <div className="flex flex-col items-center mb-8">
          <div className={type === 'login' ? "bg-primary p-3 rounded-lg mb-4" : "bg-primary/10 p-3 rounded-lg mb-4"}>
            {type === 'login' ? <FileText className="text-white w-8 h-8" /> : <UserPlus className="text-primary w-8 h-8" />}
          </div>
          <h2 className="text-2xl font-bold text-slate-900">{type === 'login' ? 'Bem-vindo de volta' : 'Criar Nova Conta'}</h2>
          <p className="text-slate-500 text-sm mt-1">
            {type === 'login' ? 'Entre com seu e-mail para continuar' : 'Comece a criar currículos profissionais hoje'}
          </p>
        </div>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onNavigate('dashboard'); }}>
          {type === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
              <input className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="Seu nome" type="text" required />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
            <input className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="seu@email.com" type="email" required />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-sm font-medium text-slate-700">Senha</label>
              {type === 'login' && <a className="text-xs font-semibold text-primary hover:underline" href="#">Esqueceu a senha?</a>}
            </div>
            <input className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="••••••••" type="password" required />
          </div>
          {type === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Confirmar Senha</label>
              <input className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="••••••••" type="password" required />
            </div>
          )}
          <button className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2" type="submit">
            {type === 'login' ? 'Entrar' : 'Cadastrar'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-500">
            {type === 'login' ? 'Não tem uma conta?' : 'Já possui uma conta?'}
            <button onClick={() => onNavigate(type === 'login' ? 'signup' : 'login')} className="ml-1 text-primary font-bold hover:underline">
              {type === 'login' ? 'Criar conta' : 'Fazer login'}
            </button>
          </p>
        </div>
      </div>
    </div>
    <div className="fixed top-0 left-0 w-full h-full -z-0 pointer-events-none opacity-20">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full"></div>
    </div>
  </div>
);

const Editor = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => {
  const [data, setData] = useState<ResumeData>({
    fullName: 'Alex Thompson',
    title: 'Senior Product Designer',
    email: 'alex.t@example.com',
    location: 'New York, NY',
    summary: 'Innovative Product Designer with 8+ years of experience in creating user-centered digital solutions. Proven track record of improving user engagement by 40% through intuitive UI/UX strategies and cross-functional leadership.',
    experience: [
      {
        role: 'Lead UI Designer',
        company: 'TechFlow Systems',
        period: '2020 — Present',
        bullets: [
          'Directed the design of a flagship SaaS product resulting in $2M ARR growth.',
          'Spearheaded the migration to Figma, increasing team efficiency by 25%.',
          'Mentored junior designers and established global design tokens.'
        ]
      }
    ],
    skills: ['Design Systems', 'User Research', 'Figma Mastery', 'Rapid Prototyping', 'React Basics']
  });

  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleEnhance = async () => {
    setIsEnhancing(true);
    const enhanced = await enhanceSummary(data.summary);
    setData(prev => ({ ...prev, summary: enhanced }));
    setIsEnhancing(false);
  };

  const suggestSkills = async () => {
    const suggestions = await generateSkillsSuggestions(data.title);
    if (suggestions.length > 0) {
      setData(prev => ({ ...prev, skills: Array.from(new Set([...prev.skills, ...suggestions])) }));
    }
  };

  return (
    <div className="min-h-screen bg-background-light flex flex-col">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('dashboard')} className="p-2 hover:bg-slate-100 rounded-lg">
            <FileText className="text-primary w-6 h-6" />
          </button>
          <h1 className="text-lg font-bold tracking-tight">ATS Editor</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-primary transition-colors">
            <UploadCloud className="w-5 h-5" />
            Import
          </button>
          <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all">
            <Download className="w-5 h-5" />
            Export PDF
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <aside className="w-full lg:w-1/2 overflow-y-auto border-r border-slate-200 bg-white">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-600">ATS Profile Strength</span>
              <span className="text-sm font-bold text-primary">80%</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[80%] transition-all duration-500"></div>
            </div>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
              <Star className="w-3 h-3 text-green-500 fill-current" />
              Almost there! Add 2 more skills to reach 100%.
            </p>
          </div>

          <nav className="flex border-b border-slate-100 overflow-x-auto">
            <button className="flex-1 py-4 px-2 border-b-2 border-primary text-sm font-bold text-primary whitespace-nowrap">Personal</button>
            <button className="flex-1 py-4 px-2 border-b-2 border-transparent text-sm font-medium text-slate-500 hover:text-primary whitespace-nowrap">Experience</button>
            <button className="flex-1 py-4 px-2 border-b-2 border-transparent text-sm font-medium text-slate-500 hover:text-primary whitespace-nowrap">Education</button>
            <button className="flex-1 py-4 px-2 border-b-2 border-transparent text-sm font-medium text-slate-500 hover:text-primary whitespace-nowrap">Skills</button>
          </nav>

          <section className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name</label>
                  <input 
                    className="w-full border-slate-200 rounded-lg focus:ring-primary focus:border-primary" 
                    type="text" 
                    value={data.fullName}
                    onChange={(e) => setData({ ...data, fullName: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Professional Title</label>
                  <input 
                    className="w-full border-slate-200 rounded-lg focus:ring-primary focus:border-primary" 
                    type="text" 
                    value={data.title}
                    onChange={(e) => setData({ ...data, title: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
                  <input 
                    className="w-full border-slate-200 rounded-lg focus:ring-primary focus:border-primary" 
                    type="email" 
                    value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Location</label>
                  <input 
                    className="w-full border-slate-200 rounded-lg focus:ring-primary focus:border-primary" 
                    type="text" 
                    value={data.location}
                    onChange={(e) => setData({ ...data, location: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="text-indigo-600 w-5 h-5" />
                <h3 className="text-sm font-bold text-indigo-900">IA Sugestões</h3>
              </div>
              <p className="text-sm text-indigo-800 mb-3">Melhore seu resumo com IA para aumentar sua pontuação ATS.</p>
              <button 
                onClick={handleEnhance}
                disabled={isEnhancing}
                className="text-xs font-bold bg-white px-3 py-1.5 rounded-lg shadow-sm text-indigo-600 border border-indigo-200 hover:bg-indigo-50 transition-colors disabled:opacity-50"
              >
                {isEnhancing ? 'Melhorando...' : 'Melhorar com IA'}
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Professional Summary</label>
              <textarea 
                className="w-full border-slate-200 rounded-lg focus:ring-primary focus:border-primary" 
                rows={4}
                value={data.summary}
                onChange={(e) => setData({ ...data, summary: e.target.value })}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Habilidades</h2>
                <button onClick={suggestSkills} className="text-xs font-bold text-primary flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Sugerir Habilidades
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium flex items-center gap-2">
                    {skill}
                    <button onClick={() => setData({ ...data, skills: data.skills.filter((_, idx) => idx !== i) })}>
                      <Trash2 className="w-3 h-3 text-slate-400 hover:text-rose-500" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold flex-1">Salvar e Continuar</button>
              <button className="border border-slate-200 px-6 py-2.5 rounded-lg font-bold">Pular</button>
            </div>
          </section>
        </aside>

        <section className="w-full lg:w-1/2 bg-background-light p-6 lg:p-12 overflow-y-auto flex flex-col items-center">
          <div className="w-full max-w-[600px] mb-6 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              LIVE PREVIEW
            </span>
            <div className="flex gap-2">
              <button className="p-1.5 rounded bg-white shadow-sm border border-slate-200">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button className="p-1.5 rounded bg-white shadow-sm border border-slate-200">
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="resume-preview-container w-full max-w-[600px] bg-white text-slate-900 p-10 flex flex-col gap-6">
            <div className="text-center border-b pb-6">
              <h2 className="text-2xl font-black uppercase tracking-tight">{data.fullName}</h2>
              <p className="text-sm font-semibold text-slate-600 mt-1">{data.title}</p>
              <div className="flex justify-center gap-4 text-[10px] text-slate-500 mt-3 font-medium">
                <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {data.email}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {data.location}</span>
                <span className="flex items-center gap-1"><LinkIcon className="w-3 h-3" /> portfolio.com/alex</span>
              </div>
            </div>

            <div className="space-y-6">
              <section>
                <h3 className="text-xs font-black border-b border-slate-900 pb-1 mb-2 uppercase tracking-widest">Resumo Profissional</h3>
                <p className="text-xs leading-relaxed text-slate-700">{data.summary}</p>
              </section>
              <section>
                <h3 className="text-xs font-black border-b border-slate-900 pb-1 mb-2 uppercase tracking-widest">Experiência Profissional</h3>
                <div className="space-y-4">
                  {data.experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-xs font-bold">{exp.role} · {exp.company}</h4>
                        <span className="text-[10px] text-slate-500 italic">{exp.period}</span>
                      </div>
                      <ul className="list-disc ml-4 mt-1 text-[11px] text-slate-700 space-y-1">
                        {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="text-xs font-black border-b border-slate-900 pb-1 mb-2 uppercase tracking-widest">Habilidades</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-700">
                  {data.skills.map((skill, i) => (
                    <span key={i} className="flex items-center gap-1"><span className="w-1 h-1 bg-slate-900 rounded-full"></span> {skill}</span>
                  ))}
                </div>
              </section>
            </div>
          </div>
          <p className="mt-8 text-xs text-slate-400">ATS Friendly • Machine Readable • Standard Layout</p>
        </section>
      </main>

      <nav className="lg:hidden sticky bottom-0 bg-white border-t border-slate-200 flex justify-around items-center py-2 px-4 z-50">
        <button className="flex flex-col items-center gap-1 text-primary">
          <FileEdit className="w-6 h-6" />
          <span className="text-[10px] font-bold">Editor</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <Eye className="w-6 h-6" />
          <span className="text-[10px] font-bold">Preview</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <LayoutGrid className="w-6 h-6" />
          <span className="text-[10px] font-bold">Templates</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <BarChart3 className="w-6 h-6" />
          <span className="text-[10px] font-bold">Analysis</span>
        </button>
      </nav>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentScreen}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        {currentScreen === 'landing' && <LandingPage onNavigate={setCurrentScreen} />}
        {currentScreen === 'dashboard' && <Dashboard onNavigate={setCurrentScreen} />}
        {currentScreen === 'login' && <AuthScreen type="login" onNavigate={setCurrentScreen} />}
        {currentScreen === 'signup' && <AuthScreen type="signup" onNavigate={setCurrentScreen} />}
        {currentScreen === 'editor' && <Editor onNavigate={setCurrentScreen} />}
      </motion.div>
    </AnimatePresence>
  );
}
