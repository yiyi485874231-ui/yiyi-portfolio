import './ai-projects.css';

type Project = {
  slug: string;
  number: string;
  title: string;
  english: string;
  discipline: string;
  summary: string;
  capability: string;
  focus: string;
};

const projects: Project[] = [
  {
    slug: 'portfolio-website',
    number: '01',
    title: '个人作品集网站设计与开发',
    english: 'PORTFOLIO WEBSITE',
    discipline: 'AI 协同设计与开发',
    summary: '从需求梳理、信息架构到页面实现，记录一次由人主导判断、AI 辅助落地的网站搭建实践。',
    capability: '需求拆解 · 视觉判断 · AI 辅助开发',
    focus: '重点呈现人如何提出需求、判断方案、检查结果并推动迭代'
  },
  {
    slug: 'virtual-character',
    number: '02',
    title: 'AI 虚拟人物创作',
    english: 'VIRTUAL CHARACTER',
    discipline: 'AI 生成与视觉控制',
    summary: '围绕角色设定与视觉一致性，记录从人物设定、提示词测试到生成结果筛选的创作过程。',
    capability: '角色设定 · 提示词迭代 · 一致性控制',
    focus: '重点呈现如何建立角色锚点，并通过筛选与迭代控制生成结果'
  },
  {
    slug: 'ai-music-mv',
    number: '03',
    title: 'AI 音乐 MV 创作',
    english: 'AI MUSIC VIDEO',
    discipline: 'AI 音乐与视听内容制作',
    summary: '结合 AI 音乐生成、视觉素材与视频剪辑，复盘一次完整的个人视听创作。',
    capability: 'AI 音乐 · 视听策划 · 视频剪辑',
    focus: '原始过程材料待进一步整理；后续会明确区分当时素材与事后复盘'
  }
];

const caseSections = [
  { number: '01', title: '解决了什么问题', en: 'PROBLEM SOLVED' },
  { number: '02', title: '我负责什么', en: 'MY RESPONSIBILITIES' },
  { number: '03', title: 'AI 参与了哪些环节', en: 'AI CONTRIBUTION' },
  { number: '04', title: '关键设计判断', en: 'KEY DESIGN DECISIONS' },
  { number: '05', title: '最终结果', en: 'FINAL OUTCOME' }
];

function Header({ detail = false }: { detail?: boolean }) {
  return (
    <header className="ai-header">
      <a className="ai-wordmark" href="/">TANG YI DAN<span>.</span></a>
      <nav className="ai-header-nav" aria-label="主导航">
        <a href="/">个人作品集</a>
        <a className="is-current" href="/ai-projects">AI 实践案例</a>
      </nav>
      <a className="ai-back-link" href={detail ? '/ai-projects' : '/'}>{detail ? '全部案例 ↗' : '返回首页 ↗'}</a>
    </header>
  );
}

function Overview() {
  return (
    <main className="ai-page">
      <Header />
      <section className="ai-hero">
        <div className="ai-eyebrow"><span>SELECTED CASE STUDIES</span><i /> HUMAN × AI COLLABORATION</div>
        <div className="ai-hero-grid">
          <div>
            <p className="ai-kicker">AI PROJECTS / 2026</p>
            <h1>让想法落地，<br /><em>让过程有迹可循</em></h1>
          </div>
          <div className="ai-hero-aside">
            <p>这里记录我如何把 AI 工具带入真实创作与项目实践——从提出问题、组织信息，到生成、判断、调整与交付。</p>
            <span>不只展示结果，也展示结果是如何被做出来的。</span>
          </div>
        </div>
        <div className="ai-hero-bottom"><span>03 SELECTED PROJECTS</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="ai-project-list" aria-label="AI 项目列表">
        {projects.map((project) => (
          <a className="ai-project-card" href={`/ai-projects/${project.slug}`} key={project.slug}>
            <div className="ai-project-index">{project.number}<span> / CASE</span></div>
            <div className="ai-project-main">
              <p className="ai-project-en">{project.english}</p>
              <h2>{project.title}</h2>
              <p className="ai-project-summary">{project.summary}</p>
              <div className="ai-project-tags"><span>{project.discipline}</span><span>{project.capability}</span></div>
            </div>
            <div className="ai-project-side">
              <span className="ai-project-arrow">↗</span>
              <span className="ai-project-side-label">VIEW CASE</span>
            </div>
          </a>
        ))}
      </section>

      <section className="ai-method-note">
        <div className="ai-method-label">HOW I WORK</div>
        <div>
          <h2>AI 参与执行，<br />人负责判断与方向</h2>
          <p>每个案例聚焦五个问题：解决了什么问题、我负责什么、AI 参与了哪些环节、关键设计判断，以及最终结果。</p>
        </div>
      </section>
      <footer className="ai-footer"><span>TANG YI DAN · PORTFOLIO</span><a href="/">BACK TO HOME ↑</a></footer>
    </main>
  );
}

function Detail({ project }: { project: Project }) {
  return (
    <main className="ai-page ai-detail-page">
      <Header detail />
      <section className="ai-detail-hero">
        <div className="ai-eyebrow"><span>CASE STUDY {project.number}</span><i /> {project.english}</div>
        <h1>{project.title}</h1>
      </section>

      <section className="ai-case-outline" aria-label="项目案例内容">
        {caseSections.map((section) => (
          <article className="ai-case-section" key={section.number}>
            <div className="ai-case-number">{section.number}</div>
            <div className="ai-case-section-title"><span>{section.en}</span><h2>{section.title}</h2></div>
            <div className="ai-evidence-placeholder">内容待梳理</div>
          </article>
        ))}
      </section>
      <footer className="ai-footer"><a href="/ai-projects">← ALL CASE STUDIES</a><a href="/">BACK TO HOME ↑</a></footer>
    </main>
  );
}

export function AIProjectsPage() {
  const path = window.location.pathname.replace(/\/$/, '');
  const slug = path.split('/')[2];
  const project = projects.find((item) => item.slug === slug);
  return project ? <Detail project={project} /> : <Overview />;
}
