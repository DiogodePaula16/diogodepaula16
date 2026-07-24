const COMPANIES = [
  {name:"Nubank", icon:"card"},
  {name:"iFood", icon:"chicken"},
  {name:"Stone", icon:"terminal"},
  {name:"Magalu", icon:"bag"},
  {name:"Mercado Livre", icon:"cart"},
  {name:"XP Inc.", icon:"chartUp"},
  {name:"Loft", icon:"house"},
  {name:"QuintoAndar", icon:"building"},
  {name:"Vtex", icon:"storefront"},
  {name:"TOTVS", icon:"server"},
  {name:"PagSeguro", icon:"card"},
  {name:"C6 Bank", icon:"bank"},
  {name:"Wildlife", icon:"gamepad"},
  {name:"Gympass", icon:"dumbbell"},
  {name:"Creditas", icon:"percent"},
  {name:"Hotmart", icon:"play"},
];

// Biblioteca de ícones em neon (traço fino, cor herdada via currentColor)
const NEON_ICONS = {
  home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20a1 1 0 0 0 1 1h4v-6h2v6h4a1 1 0 0 0 1-1V9.5"/>',
  book: '<path d="M12 6.2c-1.9-1.4-4.4-2.1-7.3-2.1v14c2.9 0 5.4.7 7.3 2.1 1.9-1.4 4.4-2.1 7.3-2.1v-14c-2.9 0-5.4.7-7.3 2.1Z"/><path d="M12 6.2v14"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.2"/><path d="M3.5 9.8h17M8 3v4M16 3v4"/>',
  people: '<circle cx="8.5" cy="8.5" r="3"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M3 20c.3-3.4 2.7-5.8 5.5-5.8S13.7 16.6 14 20"/><path d="M14.5 20c.3-2.9 2-5 4.3-5 1 0 1.9.3 2.7.9"/>',
  briefcase: '<rect x="3" y="7.5" width="18" height="12.5" rx="2.2"/><path d="M8.2 7.5V6a2 2 0 0 1 2-2h3.6a2 2 0 0 1 2 2v1.5"/><path d="M3 13h18"/>',
  headset: '<path d="M4.2 14V13a7.8 7.8 0 0 1 15.6 0v1"/><rect x="3" y="13.2" width="3.8" height="6" rx="1.6"/><rect x="17.2" y="13.2" width="3.8" height="6" rx="1.6"/><path d="M19.2 19.2a3.2 3.2 0 0 1-3.2 3h-1.6"/>',
  chicken: '<path d="M13.5 3.5c-3 0-5.4 2.4-5.4 5.6 0 2.2 1.1 3.9 2.5 5.1l-4.9 5a2.1 2.1 0 0 0 3 3l5-4.9c1.2 1.4 2.9 2.5 5.1 2.5 3.2 0 5.6-2.4 5.6-5.4 0-6-5.9-10.9-10.9-10.9Z"/>',
  card: '<rect x="2.5" y="6" width="19" height="13" rx="2.3"/><path d="M2.5 10.5h19"/><path d="M6 15h4"/>',
  bag: '<path d="M6.5 8.5h11l1 12a2 2 0 0 1-2 2.2h-9a2 2 0 0 1-2-2.2Z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
  cart: '<circle cx="9.5" cy="20" r="1.4"/><circle cx="17.5" cy="20" r="1.4"/><path d="M2.5 3.5h2.4l2.4 12.3h11.6l2-8.8H6.3"/>',
  chartUp: '<path d="M3.5 19.5 9 13l4 3 7-8.5"/><path d="M16.5 6.5H20v3.5"/>',
  house: '<path d="M4 11 12 4.5 20 11"/><path d="M6.3 9.7V19a1 1 0 0 0 1 1H16.7a1 1 0 0 0 1-1V9.7"/><path d="M10 20v-5h4v5"/>',
  building: '<rect x="6" y="3.5" width="12" height="17" rx="1.2"/><path d="M9 7.5h1.6M13.4 7.5H15M9 11h1.6M13.4 11H15M9 14.5h1.6M13.4 14.5H15"/><path d="M10.3 20.5V17h3.4v3.5"/>',
  storefront: '<path d="M3.5 9 4.5 4h15l1 5"/><path d="M4 9a2.2 2.2 0 0 0 4.3.6A2.2 2.2 0 0 0 12.5 9a2.2 2.2 0 0 0 4.2.6A2.2 2.2 0 0 0 21 9"/><path d="M5 9.3V20h14V9.3"/><path d="M10 20v-5.5h4V20"/>',
  server: '<rect x="3.5" y="4.5" width="17" height="6" rx="1.4"/><rect x="3.5" y="13.5" width="17" height="6" rx="1.4"/><circle cx="7" cy="7.5" r=".9" fill="currentColor" stroke="none"/><circle cx="7" cy="16.5" r=".9" fill="currentColor" stroke="none"/>',
  bank: '<path d="M3.5 9 12 4l8.5 5"/><path d="M4.5 9.5v9M8.5 9.5v9M15.5 9.5v9M19.5 9.5v9"/><path d="M3 20.5h18"/>',
  gamepad: '<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="13.5" r="1" fill="currentColor" stroke="none"/>',
  dumbbell: '<path d="M3 12h2M19 12h2"/><rect x="5" y="9.5" width="2.4" height="5" rx=".8"/><rect x="16.6" y="9.5" width="2.4" height="5" rx=".8"/><path d="M7.4 12h9.2"/>',
  percent: '<circle cx="7" cy="7.5" r="2.5"/><circle cx="17" cy="16.5" r="2.5"/><path d="M18 6 6 18"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5 16 12l-6 3.5Z"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M7 9.5 10 12l-3 2.5M12.5 14.5H17"/>',
  link: '<path d="M9.5 14.5 14.5 9.5"/><path d="M8 12.8 6 14.8a3 3 0 0 0 4.2 4.2l2-2"/><path d="M16 11.2l2-2a3 3 0 0 0-4.2-4.2l-2 2"/>',
  grid: '<rect x="3.5" y="3.5" width="17" height="17" rx="1.6"/><path d="M3.5 9.2h17M3.5 15h17M9.5 3.5v17M15 3.5v17"/>',
  hash: '<path d="M9 3 7 21M17 3l-2 18M4 8.5h16M3.5 15.5h16"/>',
  branch: '<circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="12" r="2.2"/><path d="M6 8.2v7.6M8 6.8 15.8 10.6M8 17.2 15.8 13.4"/>',
  bars: '<path d="M4 20V10M10 20V4M16 20v-7M21 20v-5"/>',
  lineChart: '<path d="M3.5 18 9 11l4 3 7.5-9.5"/><path d="M3.5 20.5h18"/>',
  bug: '<circle cx="12" cy="13" r="5.5"/><path d="M12 7.5V5M8.5 8.5 6.5 6.5M15.5 8.5l2-2M6 13H3M21 13h-3M8.5 17.5 6.5 19.5M15.5 17.5l2 2"/>',
  code: '<path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5"/>',
  brush: '<path d="M4 20c0-4.5 2.7-6.5 4.7-8.5C11 9.2 13 5.5 18 4c-1.5 5-5.2 7-7.5 9.3C8.5 15.3 6.5 17 4 20Z"/><circle cx="7" cy="17" r="1.4" fill="currentColor" stroke="none"/>',
  braces: '<path d="M9 4c-2 0-3 1-3 3v3c0 1.3-.6 2-2 2 1.4 0 2 .7 2 2v3c0 2 1 3 3 3M15 4c2 0 3 1 3 3v3c0 1.3.6 2 2 2-1.4 0-2 .7-2 2v3c0 2-1 3-3 3"/>',
  database: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
  box: '<path d="M12 3.5 20 8v8l-8 4.5-8-4.5V8Z"/><path d="M4 8l8 4.5 8-4.5M12 12.5V21"/>',
  gitBranch: '<circle cx="6" cy="5.5" r="2"/><circle cx="6" cy="18.5" r="2"/><circle cx="17" cy="9.5" r="2"/><path d="M6 7.5v9"/><path d="M6 9c0 4 4 4.5 8.5 4.5M17 7.5V9"/>',
  workflow: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M6.7 7.2 11 16M17.3 7.2 13 16M7 6h10"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  layers: '<path d="M12 3.5 3.5 8 12 12.5 20.5 8Z"/><path d="M3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  brain: '<path d="M9 4.5a3 3 0 0 0-3 3v.3A3 3 0 0 0 4.5 10.5a3 3 0 0 0 1 5.6A3 3 0 0 0 8.5 20a3 3 0 0 0 3-2.9V7.2A2.7 2.7 0 0 0 9 4.5Z"/><path d="M15 4.5a3 3 0 0 1 3 3v.3a3 3 0 0 1 1.5 2.7 3 3 0 0 1-1 5.6A3 3 0 0 1 15.5 20a3 3 0 0 1-3-2.9V7.2A2.7 2.7 0 0 1 15 4.5Z"/>',
  robot: '<rect x="4.5" y="8.5" width="15" height="11" rx="2.4"/><circle cx="9" cy="14" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="14" r="1.3" fill="currentColor" stroke="none"/><path d="M12 8.5V5.5M9.5 5.5h5"/><path d="M2.5 12v4M21.5 12v4"/>',
  chat: '<path d="M4 5.5h16v10.5H9L4 20.5Z"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.3 4 5.3 4 8.5s-1.4 6.2-4 8.5c-2.6-2.3-4-5.3-4-8.5s1.4-6.2 4-8.5Z"/>',
  gradCap: '<path d="M2 9 12 4l10 5-10 5Z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M20 10v5.5"/>',
  hand: '<path d="M9 12V5.5a1.3 1.3 0 0 1 2.6 0V11M11.6 11V4.3a1.3 1.3 0 0 1 2.6 0V11M14.2 11V5.8a1.3 1.3 0 0 1 2.6 0V13"/><path d="M9 12l-1.6 1.4a1.6 1.6 0 0 0-.2 2.2l2.6 3.3a4 4 0 0 0 3.1 1.5h1.5a4.5 4.5 0 0 0 4.5-4.5v-2.6"/>',
  heart: '<path d="M12 20.5 4.6 13.2a5 5 0 0 1 7.4-6.7 5 5 0 0 1 7.4 6.7Z"/>',
};

function neonIcon(key, color, size){
  const s = size || 18;
  return `<svg class="neon-icon icon-${color}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${NEON_ICONS[key] || ''}</svg>`;
}

const FORMACOES = [
  {icon:"◧", name:"Programação Front End", desc:"Interfaces modernas com HTML, CSS e JavaScript."},
  {icon:"⌁", name:"Programação Back End", desc:"APIs, banco de dados e lógica de servidor."},
  {icon:"⬡", name:"Programação Full Stack", desc:"Do front ao back, ponta a ponta."},
  {icon:"▤", name:"Programação Mobile", desc:"Apps nativos e multiplataforma."},
  {icon:"⚛", name:"React", desc:"Componentização e interfaces reativas."},
  {icon:"◈", name:"Node", desc:"JavaScript no servidor, na prática."},
  {icon:"{ }", name:"JavaScript Completo", desc:"Do básico ao avançado, sem pular etapas."},
  {icon:"◐", name:"HTML5", desc:"Estrutura semântica para a web."},
  {icon:"◑", name:"CSS3", desc:"Estilo, layout e responsividade."},
  {icon:"✦", name:"Gestor de IA", desc:"Aplique IA em processos e negócios."},
  {icon:"⌬", name:"IA e Automações", desc:"Fluxos inteligentes de ponta a ponta."},
  {icon:"◆", name:"Claude &amp; Claude Code", desc:"IA generativa aplicada ao código real."},
  {icon:"⇄", name:"Trilha N8N", desc:"Automatize sistemas sem reinventar a roda."},
  {icon:"▥", name:"Análise de Dados", desc:"Transforme dados em decisões."},
  {icon:"◫", name:"PowerBI", desc:"Dashboards que contam uma história."},
];

const TECH_BADGES = [
  {name:"LangChain", icon:"link"},
  {name:"Pandas", icon:"grid"},
  {name:"NumPy", icon:"hash"},
  {name:"Scikit-learn", icon:"branch"},
  {name:"Plotly", icon:"bars"},
  {name:"Seaborn", icon:"lineChart"},
  {name:"Selenium", icon:"bug"},
  {name:"HTML5", icon:"code"},
  {name:"CSS3", icon:"brush"},
  {name:"JavaScript", icon:"braces"},
  {name:"SQL", icon:"database"},
  {name:"PostgreSQL", icon:"database"},
  {name:"Docker", icon:"box"},
  {name:"Git", icon:"gitBranch"},
  {name:"GitHub", icon:"terminal"},
  {name:"n8n", icon:"workflow"},
  {name:"OpenAI", icon:"spark"},
  {name:"Django", icon:"layers"},
];

const BENEFITS = [
  {icon:"target", title:"Recrutadora dedicada", desc:"Acompanhamento semanal para te colocar no mercado."},
  {icon:"brain", title:"Terapeuta de alta performance", desc:"Suporte emocional para sustentar o ritmo de evolução."},
  {icon:"calendar", title:"Mentorias semanais", desc:"Com os melhores profissionais de tecnologia do mercado."},
  {icon:"robot", title:"Agentes de IA 24h", desc:"Dezenas de agentes prontos para te ajudar a qualquer hora."},
  {icon:"chat", title:"Suporte humano 7 dias", desc:"Gente de verdade te respondendo, todos os dias da semana."},
  {icon:"people", title:"Maior comunidade tech", desc:"A maior e melhor comunidade de profissionais de tecnologia do Brasil."},
  {icon:"briefcase", title:"Vagas exclusivas", desc:"Oportunidades de emprego que não estão em lugar nenhum."},
];

const PLATAFORMA_FEATURES = [
  "Plataforma de ensino personalizada e fácil de usar",
  "Cursos organizados por trilhas e formações",
  "Comunidade de alunos ativa",
  "Club Agents — IAs prontas para acelerar seu progresso",
  "Playground de treinamento prático",
  "Mural da fama dos alunos em destaque",
];

const PROGRESS = [
  {label:"Programação Full Stack", value:78},
  {label:"Gestor de IA", value:45},
  {label:"Trilha N8N", value:92},
];

const PROJECTS = [
  {icon:"cart", tag:"E-commerce", name:"Loja virtual completa", desc:"Carrinho, checkout e painel administrativo do zero."},
  {icon:"robot", tag:"IA aplicada", name:"Agente de atendimento", desc:"Automação de suporte com Claude e n8n."},
  {icon:"bars", tag:"Dados", name:"Dashboard de vendas", desc:"Análise e visualização de dados reais com PowerBI."},
];

const PROFESSORES = [
  {photo:"assets/professor1.png", name:"Rodolfo Mori", role:"Programação Full Stack"},
  {photo:"assets/professor2.png", name:"Fernanda", role:"Front End & React"},
  {photo:"assets/professor3.png", name:"Agustinho", role:"Back End & Node"},
  {photo:"assets/professor4.png", name:"Henrique", role:"Gestor de IA"},
  {photo:"assets/professor5.png", name:"Márcio", role:"IA e Automações"},
  {photo:"assets/professor6.png", name:"Juliana", role:"Análise de Dados"},
  {photo:"assets/professor7.png", name:"Mateus", role:"Mobile & PowerBI"},
];

const DIPLOMAS = [
  {seal:"⌨", title:"Full Stack Development", desc:"Certificado de conclusão da formação em Programação Full Stack, reconhecido pelo MEC.", meta:"Carga horária · 480h"},
  {seal:"✦", title:"Gestor de Inteligência Artificial", desc:"Certificado de conclusão da formação em Gestão e Aplicação de IA nos negócios.", meta:"Carga horária · 320h"},
  {seal:"⇄", title:"IA e Automações", desc:"Certificado de conclusão da trilha de automações com N8N e agentes de IA.", meta:"Carga horária · 260h"},
];

const FAQS = [
  {q:"É pra iniciante ou precisa de repertório?", a:"É para quem está começando do absoluto zero. As formações seguem uma trilha progressiva, sem exigir conhecimento prévio de programação."},
  {q:"Eu já trabalho como programador, esse curso vale a pena para mim?", a:"Sim. Além das trilhas de fundamentos, temos formações avançadas em IA, automações e arquitetura full stack para quem já atua no mercado."},
  {q:"Eu tenho que saber programar para começar?", a:"Não. As formações começam do zero e avançam no seu ritmo, com suporte de professores e mentoria semanal."},
  {q:"O curso tem certificado?", a:"Sim. Ao concluir sua formação, você recebe um certificado com validade nacional, reconhecido pelo MEC."},
  {q:"Até quando posso me inscrever?", a:"As vagas são limitadas por turma. A data de encerramento das inscrições aparece assim que você inicia sua matrícula."},
  {q:"Dá para parcelar?", a:"Sim, o investimento pode ser parcelado nas principais formas de pagamento."},
];

function el(html){
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function renderCompanies(){
  const track = document.getElementById('marqueeTrack');
  const list = [...COMPANIES, ...COMPANIES]; // duplicate for seamless loop
  track.innerHTML = list.map((c, i) => `
    <div class="company-chip" style="--d:${i % 8}">
      ${neonIcon(c.icon, i % 2 === 0 ? 'green' : 'purple', 17)}
      ${c.name}
    </div>
  `).join('');
}

function renderFormacoes(){
  const track = document.getElementById('formacoesTrack');
  track.innerHTML = FORMACOES.map(f => `
    <div class="formacao-card">
      <div class="formacao-icon">${f.icon}</div>
      <div class="formacao-name">${f.name}</div>
      <div class="formacao-desc">${f.desc}</div>
    </div>
  `).join('');
}

function renderTechBadges(){
  const wrap = document.getElementById('techBadges');
  wrap.innerHTML = TECH_BADGES.map((t,i) => `
    <div class="tech-badge">
      ${neonIcon(t.icon, i % 2 === 0 ? 'green' : 'purple', 16)}
      ${t.name}
    </div>
  `).join('');
}

function renderBenefits(){
  const wrap = document.getElementById('benefitsGrid');
  wrap.innerHTML = BENEFITS.map((b,i) => `
    <div class="benefit-card reveal-up" style="transition-delay:${(i%3)*80}ms">
      <span class="benefit-icon">${neonIcon(b.icon, i % 2 === 0 ? 'green' : 'purple', 26)}</span>
      <div class="benefit-title">${b.title}</div>
      <div class="benefit-desc">${b.desc}</div>
    </div>
  `).join('');
}

function renderPlataformaList(){
  const list = document.getElementById('plataformaList');
  list.innerHTML = PLATAFORMA_FEATURES.map(f => `
    <li><span class="feature-check">✓</span> ${f}</li>
  `).join('');
}

function renderProgress(){
  const wrap = document.getElementById('progressRows');
  wrap.innerHTML = PROGRESS.map(p => `
    <div class="progress-row">
      <div class="progress-label"><span>${p.label}</span><span>${p.value}%</span></div>
      <div class="progress-bar"><div class="progress-fill" data-value="${p.value}"></div></div>
    </div>
  `).join('');
}

function renderProjects(){
  const wrap = document.getElementById('projectsGrid');
  wrap.innerHTML = PROJECTS.map((p,i) => `
    <div class="project-card reveal-up" style="transition-delay:${i*90}ms">
      <div class="project-thumb">${neonIcon(p.icon, i % 2 === 0 ? 'green' : 'purple', 38)}</div>
      <div class="project-info">
        <span class="project-tag">${p.tag}</span>
        <div class="project-name">${p.name}</div>
        <div class="project-desc">${p.desc}</div>
      </div>
    </div>
  `).join('');
}

function renderProfessores(){
  const track = document.getElementById('professoresTrack');
  track.innerHTML = PROFESSORES.map((p,i) => `
    <div class="professor-card">
      <div class="professor-photo">
        <img src="${p.photo}" alt="Foto de ${p.name}">
      </div>
      <div class="professor-info">
        <div class="professor-name">${p.name}</div>
        <div class="professor-role">${p.role}</div>
      </div>
    </div>
  `).join('');
}

function renderDiplomas(){
  const wrap = document.getElementById('diplomasGrid');
  wrap.innerHTML = DIPLOMAS.map((d,i) => `
    <div class="diploma-card dc-${i+1} reveal-up" style="transition-delay:${i*100}ms">
      <div class="diploma-seal" style="background:${i % 2 === 0 ? 'var(--green-dim)' : 'var(--purple-dim)'}; color:${i % 2 === 0 ? 'var(--green)' : 'var(--purple)'}">${d.seal}</div>
      <div class="diploma-title">${d.title}</div>
      <div class="diploma-desc">${d.desc}</div>
      <div class="diploma-meta">${d.meta}</div>
    </div>
  `).join('');
}

function renderFaq(){
  const wrap = document.getElementById('faqList');
  wrap.innerHTML = FAQS.map(f => `
    <div class="faq-item">
      <button class="faq-q">
        <span>${f.q}</span>
        <span class="faq-plus"></span>
      </button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join('');

  wrap.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    const ans = item.querySelector('.faq-a');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      wrap.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if(!isOpen){
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });
}

function initHeaderScroll(){
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});
}

function initCursorGlow(){
  const glow = document.getElementById('cursorGlow');
  if(!glow || window.matchMedia('(max-width: 900px)').matches) return;
  window.addEventListener('mousemove', e => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
  }, {passive:true});
}

function initReveal(){
  const targets = document.querySelectorAll('.reveal-up, .reveal-scale');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:.15, rootMargin:'0px 0px -60px 0px'});
  targets.forEach(t => io.observe(t));
}

function initCounter(){
  const counter = document.querySelector('.counter');
  if(!counter) return;
  const target = parseInt(counter.dataset.target, 10);
  let started = false;
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !started){
        started = true;
        const duration = 1600;
        const start = performance.now();
        function tick(now){
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.floor(eased * target).toLocaleString('pt-BR');
          if(progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        io.disconnect();
      }
    });
  }, {threshold:.5});
  io.observe(counter);
}

function initProgressBars(){
  const bars = document.querySelectorAll('.progress-fill');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.style.width = entry.target.dataset.value + '%';
        io.unobserve(entry.target);
      }
    });
  }, {threshold:.4});
  bars.forEach(b => io.observe(b));
}

function initTypedText(){
  const node = document.getElementById('typedText');
  if(!node) return;
  const lines = [
    'npm run build --formacao=fullstack',
    'iniciando trilha de IA e automações...',
    'deploy concluído ✓ vaga conquistada'
  ];
  let lineIndex = 0, charIndex = 0, deleting = false;

  function tick(){
    const current = lines[lineIndex];
    if(!deleting){
      node.textContent = current.slice(0, ++charIndex);
      if(charIndex === current.length){ deleting = true; setTimeout(tick, 1400); return; }
    } else {
      node.textContent = current.slice(0, --charIndex);
      if(charIndex === 0){ deleting = false; lineIndex = (lineIndex + 1) % lines.length; }
    }
    setTimeout(tick, deleting ? 28 : 42);
  }
  tick();
}

function initBurger(){
  const burger = document.getElementById('burger');
  const nav = document.getElementById('mainNav');
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    if(isOpen){
      nav.style.cssText = 'display:flex;flex-direction:column;position:fixed;top:70px;left:20px;right:20px;background:var(--bg-elev);border:1px solid var(--line);border-radius:16px;padding:20px;gap:18px;z-index:99;';
    } else {
      nav.style.cssText = '';
    }
  });
}

function initBgAnimation(){
  const canvas = document.getElementById('bgAnimation');
  if(!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion) return;

  let w, h, cx, cy, dpr;
  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = w / 2;
    cy = h * 0.42;
  }
  resize();
  window.addEventListener('resize', resize);

  const logo = new Image();
  logo.src = 'assets/logo.png';

  const GREEN = [62, 224, 107];
  const PURPLE = [155, 107, 255];
  function mixColor(t){
    const r = GREEN[0] + (PURPLE[0] - GREEN[0]) * t;
    const g = GREEN[1] + (PURPLE[1] - GREEN[1]) * t;
    const b = GREEN[2] + (PURPLE[2] - GREEN[2]) * t;
    return `rgb(${r | 0},${g | 0},${b | 0})`;
  }

  // "trovões" — pequenos raios em neon que orbitam a logo
  const SPARK_COUNT = 12;
  const sparks = Array.from({length: SPARK_COUNT}, (_, i) => ({
    angle: (Math.PI * 2 * i) / SPARK_COUNT,
    speed: 0.4 + Math.random() * 0.5,
    wobbleSeed: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.6 + Math.random() * 1.2,
    len: 22 + Math.random() * 18,
    green: i % 2 === 0,
  }));

  function drawSpark(x, y, angle, len, color, alpha){
    const segments = 4;
    let x1 = x, y1 = y;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    for(let s = 0; s < segments; s++){
      const segLen = len / segments;
      const jitter = (Math.random() - 0.5) * len * 0.5;
      x1 += Math.cos(angle) * segLen + Math.cos(angle + Math.PI / 2) * jitter * 0.25;
      y1 += Math.sin(angle) * segLen + Math.sin(angle + Math.PI / 2) * jitter * 0.25;
      ctx.lineTo(x1, y1);
    }
    ctx.stroke();
    ctx.restore();
  }

  const DURATION = 8000;
  const PULSE_END = 2400;
  const BURST_END = 2800;
  const LOGO_END = 6800;

  function frame(now){
    const t = now % DURATION;
    ctx.clearRect(0, 0, w, h);

    if(t < PULSE_END){
      // fase 1: bolinha verde pulsando, vibrando cada vez mais rápido, virando roxo
      const p = t / PULSE_END;
      const freq = 2 + p * 11;
      const pulse = Math.sin((t / 1000) * freq * Math.PI * 2) * 0.5 + 0.5;
      const radius = 8 + p * 42 + pulse * (6 + p * 14);
      const color = mixColor(p);
      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 25 + p * 40;
      ctx.globalAlpha = 0.9;
      ctx.arc(cx, cy, Math.max(radius, 2), 0, Math.PI * 2);
      ctx.fill();
    } else if(t < BURST_END){
      // fase 2: explosão
      const p = (t - PULSE_END) / (BURST_END - PULSE_END);
      const color = mixColor(1);
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 1 - p;
      ctx.shadowColor = color;
      ctx.shadowBlur = 50;
      ctx.arc(cx, cy, 55 + p * 240, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${(1 - p) * 0.7})`;
      ctx.arc(cx, cy, 60 * (1 - p * 0.5), 0, Math.PI * 2);
      ctx.fill();
    } else if(t < LOGO_END){
      // fase 3: logo grande e vibrante com raios orbitando
      const p = (t - BURST_END) / (LOGO_END - BURST_END);
      const scale = 0.55 + p * 0.4;
      const logoSize = Math.min(w, h) * 0.3 * scale;
      const fadeIn = Math.min(1, p * 5);
      if(logo.complete && logo.naturalWidth){
        ctx.save();
        ctx.globalAlpha = fadeIn;
        ctx.shadowColor = mixColor(0.5);
        ctx.shadowBlur = 45;
        ctx.drawImage(logo, cx - logoSize / 2, cy - logoSize / 2, logoSize, logoSize);
        ctx.restore();
      }
      sparks.forEach(s => {
        const wobble = Math.sin(now / 1000 * s.wobbleSpeed + s.wobbleSeed) * 16;
        const dist = logoSize / 2 + 30 + wobble;
        const ang = s.angle + (now / 4200) * s.speed;
        const x = cx + Math.cos(ang) * dist;
        const y = cy + Math.sin(ang) * dist;
        drawSpark(x, y, ang + Math.PI / 2, s.len, s.green ? '#3ee06b' : '#9b6bff', 0.8 * fadeIn);
      });
    } else {
      // fase 4: tudo cresce e some
      const p = (t - LOGO_END) / (DURATION - LOGO_END);
      const scale = 0.95 + p * 0.9;
      const logoSize = Math.min(w, h) * 0.3 * scale;
      const alpha = 1 - p;
      if(logo.complete && logo.naturalWidth){
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.shadowColor = mixColor(0.5);
        ctx.shadowBlur = 45;
        ctx.drawImage(logo, cx - logoSize / 2, cy - logoSize / 2, logoSize, logoSize);
        ctx.restore();
      }
      sparks.forEach(s => {
        const wobble = Math.sin(now / 1000 * s.wobbleSpeed + s.wobbleSeed) * 16;
        const dist = (logoSize / 2 + 30 + wobble) * (1 + p * 0.7);
        const ang = s.angle + (now / 4200) * s.speed;
        const x = cx + Math.cos(ang) * dist;
        const y = cy + Math.sin(ang) * dist;
        drawSpark(x, y, ang + Math.PI / 2, s.len, s.green ? '#3ee06b' : '#9b6bff', 0.8 * alpha);
      });
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function initLoader(){
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('loaded'), 500);
  });
  setTimeout(() => document.getElementById('loader').classList.add('loaded'), 2200);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCompanies();
  renderFormacoes();
  renderTechBadges();
  renderBenefits();
  renderPlataformaList();
  renderProgress();
  renderProjects();
  renderProfessores();
  renderDiplomas();
  renderFaq();

  initHeaderScroll();
  initCursorGlow();
  initReveal();
  initCounter();
  initProgressBars();
  initTypedText();
  initBurger();
  initLoader();
  initBgAnimation();
});