import type { Language } from '../types';

export interface TechnologyGroup {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  items: { name: string; note: Record<Language, string> }[];
}

export const technologyGroups: TechnologyGroup[] = [
  {
    id: 'languages',
    title: { 'pt-BR': 'Linguagens', en: 'Languages' },
    description: { 'pt-BR': 'Da interface à lógica e às regras de dados.', en: 'From interfaces to logic and data rules.' },
    items: [
      { name: 'JavaScript', note: { 'pt-BR': 'Aplicações web e ferramentas', en: 'Web applications and tools' } },
      { name: 'TypeScript', note: { 'pt-BR': 'Aplicações tipadas', en: 'Typed applications' } },
      { name: 'Python', note: { 'pt-BR': 'Desktop e automação', en: 'Desktop and automation' } },
      { name: 'SQL', note: { 'pt-BR': 'Consultas e regras de dados', en: 'Queries and data rules' } },
    ],
  },
  {
    id: 'web',
    title: { 'pt-BR': 'Desenvolvimento web', en: 'Web development' },
    description: { 'pt-BR': 'Interfaces e aplicações conectadas.', en: 'Interfaces and connected applications.' },
    items: [
      { name: 'React', note: { 'pt-BR': 'Interfaces componentizadas', en: 'Component-based interfaces' } },
      { name: 'Next.js', note: { 'pt-BR': 'Aplicação administrativa', en: 'Administrative application' } },
      { name: 'HTML & CSS', note: { 'pt-BR': 'Estrutura e apresentação', en: 'Structure and presentation' } },
      { name: 'PWA', note: { 'pt-BR': 'Experiência instalável', en: 'Installable experience' } },
      { name: 'Pyodide', note: { 'pt-BR': 'Python no navegador', en: 'Python in the browser' } },
    ],
  },
  {
    id: 'data',
    title: { 'pt-BR': 'Backend e dados', en: 'Backend & data' },
    description: { 'pt-BR': 'Persistência, serviços e processamento.', en: 'Persistence, services and processing.' },
    items: [
      { name: 'Node.js', note: { 'pt-BR': 'Workers e integrações', en: 'Workers and integrations' } },
      { name: 'Supabase', note: { 'pt-BR': 'Backend das aplicações', en: 'Application backend' } },
      { name: 'PostgreSQL', note: { 'pt-BR': 'Dados relacionais', en: 'Relational data' } },
      { name: 'PL/pgSQL', note: { 'pt-BR': 'Lógica no banco', en: 'Database logic' } },
    ],
  },
  {
    id: 'tools',
    title: { 'pt-BR': 'Ferramentas', en: 'Tools' },
    description: { 'pt-BR': 'Construção, testes e publicação.', en: 'Building, testing and deployment.' },
    items: [
      { name: 'Git & GitHub', note: { 'pt-BR': 'Versionamento e colaboração', en: 'Versioning and collaboration' } },
      { name: 'Playwright', note: { 'pt-BR': 'Testes de interface', en: 'Interface testing' } },
      { name: 'Vercel', note: { 'pt-BR': 'Hospedagem das demos', en: 'Demo hosting' } },
      { name: 'GitHub Actions', note: { 'pt-BR': 'Builds automatizados', en: 'Automated builds' } },
    ],
  },
  {
    id: 'automation',
    title: { 'pt-BR': 'Automação', en: 'Automation' },
    description: { 'pt-BR': 'Software conectado a serviços e dispositivos.', en: 'Software connected to services and devices.' },
    items: [
      { name: 'Twitch & YouTube', note: { 'pt-BR': 'Integrações de chat', en: 'Chat integrations' } },
      { name: 'OBS', note: { 'pt-BR': 'Cenas e transmissões', en: 'Scenes and broadcasts' } },
      { name: 'Baileys', note: { 'pt-BR': 'Automação de WhatsApp', en: 'WhatsApp automation' } },
      { name: 'Windows API', note: { 'pt-BR': 'Janelas e entrada', en: 'Windows and input' } },
    ],
  },
];
