import './ai-projects.css';
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

type ContentItem =
  | { _block: 'text'; body?: string; fontSize?: number }
  | { _block: 'images'; images?: string[]; columns?: string; imageRatio?: string; imageFit?: string; caption?: string; layout?: string; imageLabels?: string[] }
  | { _block: 'video'; src?: string; title?: string };

type Module = {
  title?: string;
  background?: string;
  width?: string;
  moduleAlign?: string;
  spacing?: string;
  size?: string;
  height?: number;
  padding?: number;
  radius?: number;
  layout?: string;
  items?: ContentItem[];
};

type CaseSection = { modules?: Module[] };
type Project = {
  slug: string;
  number: string;
  title: string;
  english: string;
  discipline: string;
  summary: string;
  capability: string;
  sortOrder?: number;
  sections?: {
    problem?: CaseSection;
    responsibilities?: CaseSection;
    aiContribution?: CaseSection;
    designDecisions?: CaseSection;
    outcome?: CaseSection;
  };
};

const projectFiles = import.meta.glob('../../../content/ai-projects/*.json', {
  eager: true,
  import: 'default'
}) as Record<string, Project>;

const projects: Project[] = Object.values(projectFiles)
  .filter((project) => project && project.slug)
  .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));

const caseSections: { key: keyof NonNullable<Project['sections']>; number: string; title: string; en: string }[] = [
  { key: 'problem', number: '01', title: '解决了什么问题', en: 'PROBLEM SOLVED' },
  { key: 'responsibilities', number: '02', title: '我负责什么', en: 'MY RESPONSIBILITIES' },
  { key: 'aiContribution', number: '03', title: 'AI 参与了哪些环节', en: 'AI CONTRIBUTION' },
  { key: 'designDecisions', number: '04', title: '关键设计判断', en: 'KEY DESIGN DECISIONS' },
  { key: 'outcome', number: '05', title: '最终结果', en: 'FINAL OUTCOME' }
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
        <div className="ai-hero-bottom"><span>{String(projects.length).padStart(2, '0')} SELECTED PROJECTS</span><span>SCROLL TO EXPLORE ↓</span></div>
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

      <section className="ai-video-works" aria-label="AI 视频与动态影像作品">
        <div className="ai-video-works-copy">
          <span className="ai-video-works-kicker">MORE CREATIVE WORKS</span>
          <h2>AI 视频与动态影像作品</h2>
          <p>除了项目过程，我也完成了不同主题与形式的 AI 视频创作，欢迎查看完整作品。</p>
          <div className="ai-video-works-titles">《走进捣练图》 <i /> 《锦年 MV》 <i /> 《云深归处》</div>
        </div>
        <a className="ai-video-works-link" href="/#视频">
          <span>查看视频与 AI 创作作品</span>
          <span aria-hidden="true">↗</span>
        </a>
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

function InlineText({ text }: { text: string }) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|<u>.*?<\/u>)/g);
  return <>{tokens.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith('<u>') && part.endsWith('</u>')) return <u key={index}>{part.slice(3, -4)}</u>;
    return part;
  })}</>;
}

function RichText({ body, fontSize, forceVisible = false }: { body: string; fontSize?: number; forceVisible?: boolean }) {
  return (
    <div className={`ai-rich-text${forceVisible ? ' ai-design-decision-copy' : ''}`} style={fontSize ? { "--ai-text-size": `${fontSize}px` } as CSSProperties : undefined}>
      {body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => {
        const trimmed = paragraph.trim();
        if (trimmed.startsWith('### ')) {
          return <h3 key={index} style={forceVisible ? { display: 'block', visibility: 'visible', opacity: 1, color: '#292a27', fontSize: '19px', lineHeight: 1.55, margin: '0 0 10px' } : undefined}><InlineText text={trimmed.slice(4)} /></h3>;
        }
        return <p key={index} style={forceVisible ? { display: 'block', visibility: 'visible', opacity: 1, color: '#5f5e58', WebkitTextFillColor: '#5f5e58', fontSize: '13px', lineHeight: 1.85, fontWeight: 400, height: 'auto', maxHeight: 'none', overflow: 'visible', margin: '0 0 10px', textIndent: 0 } : undefined}><InlineText text={trimmed.replace(/\n/g, ' ')} /></p>;
      })}
    </div>
  );
}


function VideoEmbed({ src, title }: { src: string; title?: string }) {
  useEffect(() => {
    const scriptId = 'codapan-embed-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://www.codapan.com/statics/js/coda-embed.js?v=20260911embedSync1';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="ai-video-embed" style={{ gridColumn: '1 / -1', position: 'relative', width: '100%', height: 0, paddingBottom: '56.25%', background: '#000', borderRadius: 8, overflow: 'hidden' }}>
      <iframe
        src={src}
        title={title || '项目视频作品'}
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        allow="autoplay *; fullscreen *; encrypted-media *; picture-in-picture *"
        referrerPolicy="strict-origin-when-cross-origin"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
      />
    </div>
  );
}

function ContentModule({ module, onImageClick }: { module: Module; onImageClick: (images: string[], index: number) => void }) {
  const items = module.items ?? [];
  if (!items.length) return null;
  const moduleStyle: CSSProperties = {
    background: module.background || '#FFFFFF',
    padding: module.padding ?? 20,
    borderRadius: module.radius ?? 8,
    minHeight: module.height || undefined
  };
  const widthClass = module.width === 'half' ? 'is-half' : module.width === 'third' ? 'is-third' : 'is-full';

  return (
    <div className={`ai-content-module ${widthClass} ${module.layout ? `layout-${module.layout}` : ''} ${module.spacing ? `space-${module.spacing}` : ''}`} style={moduleStyle}>
      {module.title && <h3 className="ai-module-title">{module.title}</h3>}
      <div className="ai-module-items">
        {items.map((item, index) => {
          if (item._block === 'text') {
            return item.body ? <RichText body={item.body} fontSize={item.fontSize} key={index} /> : null;
          }
          if (item._block === 'video') {
            return item.src ? <VideoEmbed src={item.src} title={item.title} key={index} /> : null;
          }
          const images = (item.images ?? []).filter(Boolean);
          if (!images.length) return null;
          return (
            <figure className="ai-image-group" key={index}>
              <div className={`ai-image-grid ${item.layout ? `layout-${item.layout}` : ''}`} style={item.layout ? undefined : { gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, Number(item.columns) || 1))}, minmax(0, 1fr))` }}>
                {images.map((src, imageIndex) => (
                  <button className="ai-image-zoom-trigger" type="button" onClick={() => onImageClick(images, imageIndex)} aria-label={`放大查看项目展示图片 ${imageIndex + 1}`} key={src + imageIndex}>
                    <img src={src} alt={`项目展示图片 ${imageIndex + 1}`} style={{ objectFit: item.imageFit === 'cover' ? 'cover' : 'contain', aspectRatio: item.imageRatio === 'original' || !item.imageRatio ? 'auto' : item.imageRatio === 'landscape' ? '4 / 3' : item.imageRatio === 'square' ? '1 / 1' : '3 / 4' }} />
                    <span className="ai-image-zoom-hint" aria-hidden="true">↗ 点击放大</span>
                    {item.imageLabels?.[imageIndex] && <span className="ai-image-label">{item.imageLabels[imageIndex]}</span>}
                  </button>
                ))}
              </div>
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function DesignDecisionContent({ modules, onImageClick }: { modules: Module[]; onImageClick: (images: string[], index: number) => void }) {
  const groups = (modules.flatMap((module) => module.items ?? [])).reduce<ContentItem[][]>((result, item) => {
    if (item._block === 'text' && item.body?.trim().startsWith('### ')) result.push([]);
    if (!result.length) result.push([]);
    result[result.length - 1].push(item);
    return result;
  }, []);

  return (
    <div className="ai-design-decision-grid">
      {groups.map((group, groupIndex) => {
        const textItems = group.filter((item): item is Extract<ContentItem, { _block: 'text' }> => item._block === 'text' && Boolean(item.body?.trim()));
        const imageItems = group.filter((item) => item._block === 'images' && (item.images ?? []).some(Boolean)) as Extract<ContentItem, { _block: 'images' }>[];
        const copy = textItems.map((item) => item.body!.trim()).join('\n\n');
        return (
          <div className="ai-design-decision-card" key={groupIndex}>
            {copy && <RichText body={copy} fontSize={14} forceVisible key="copy" />}
            {imageItems.map((item, itemIndex) => {
              const images = (item.images ?? []).filter(Boolean);
              return (
                <figure className="ai-image-group" key={itemIndex}>
                  <div className={`ai-image-grid ${item.layout ? `layout-${item.layout}` : ''}`} style={item.layout ? undefined : { gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, Number(item.columns) || 1))}, minmax(0, 1fr))` }}>
                    {images.map((src, imageIndex) => (
                      <button className="ai-image-zoom-trigger" type="button" onClick={() => onImageClick(images, imageIndex)} aria-label={`放大查看项目展示图片 ${imageIndex + 1}`} key={src + imageIndex}>
                        <img src={src} alt={`项目展示图片 ${imageIndex + 1}`} style={{ objectFit: item.imageFit === 'cover' ? 'cover' : 'contain', aspectRatio: item.imageRatio === 'original' || !item.imageRatio ? 'auto' : item.imageRatio === 'landscape' ? '4 / 3' : item.imageRatio === 'square' ? '1 / 1' : '3 / 4' }} />
                        <span className="ai-image-zoom-hint" aria-hidden="true">↗ 点击放大</span>
                        {item.imageLabels?.[imageIndex] && <span className="ai-image-label">{item.imageLabels[imageIndex]}</span>}
                      </button>
                    ))}
                  </div>
                  {item.caption && <figcaption>{item.caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

function Detail({ project }: { project: Project }) {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowRight') setLightbox((current) => current ? { ...current, index: (current.index + 1) % current.images.length } : null);
      if (event.key === 'ArrowLeft') setLightbox((current) => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  return (
    <main className={`ai-page ai-detail-page ai-detail-${project.slug}`}>
      <Header detail />
      <section className="ai-detail-hero">
        <div className="ai-eyebrow"><span>CASE STUDY {project.number}</span><i /> {project.english}</div>
        <h1>{project.title}</h1>
        {project.summary && <p className="ai-detail-intro">{project.summary}</p>}
        <div className="ai-detail-meta">
          <div><span>PROJECT TYPE</span><strong>{project.discipline}</strong></div>
          <div><span>CORE CAPABILITIES</span><strong>{project.capability}</strong></div>
          <div><span>CASE STUDY</span><strong>{project.number} / 03</strong></div>
        </div>
      </section>

      <section className="ai-case-outline" aria-label="项目案例内容">
        {caseSections.map((section) => {
          const modules = project.sections?.[section.key]?.modules ?? [];
          return (
            <article className={`ai-case-section ai-case-section-${section.key}`} key={section.number}>
              <div className="ai-case-number">{section.number}</div>
              <div className="ai-case-section-title"><span>{section.en}</span><h2>{section.title}</h2></div>
              {section.key === 'designDecisions' && modules.length ? (
                <div className="ai-case-section-content">
                  <DesignDecisionContent modules={modules} onImageClick={(images, imageIndex) => setLightbox({ images, index: imageIndex })} />
                </div>
              ) : (
                <div className="ai-case-section-content">
                  {modules.length ? modules.map((module, index) => <ContentModule module={module} onImageClick={(images, imageIndex) => setLightbox({ images, index: imageIndex })} key={index} />) : <div className="ai-evidence-placeholder">内容整理中</div>}
                </div>
              )}
            </article>
          );
        })}
      </section>
      <footer className="ai-footer"><a href="/ai-projects">← ALL CASE STUDIES</a><a href="/">BACK TO HOME ↑</a></footer>
      {lightbox && (
        <div className="ai-lightbox" role="presentation" onClick={() => setLightbox(null)}>
          <div className="ai-lightbox-dialog" role="dialog" aria-modal="true" aria-label="图片放大预览" onClick={(event) => event.stopPropagation()}>
            <button className="ai-lightbox-close" type="button" onClick={() => setLightbox(null)} aria-label="关闭图片预览">×</button>
            {lightbox.images.length > 1 && <button className="ai-lightbox-nav ai-lightbox-prev" type="button" onClick={() => setLightbox((current) => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : null)} aria-label="上一张">‹</button>}
            <img src={lightbox.images[lightbox.index]} alt={`项目展示图片 ${lightbox.index + 1}`} />
            {lightbox.images.length > 1 && <button className="ai-lightbox-nav ai-lightbox-next" type="button" onClick={() => setLightbox((current) => current ? { ...current, index: (current.index + 1) % current.images.length } : null)} aria-label="下一张">›</button>}
            <div className="ai-lightbox-count">{lightbox.index + 1} / {lightbox.images.length} · 点击空白处或按 Esc 关闭</div>
          </div>
        </div>
      )}
    </main>
  );
}

export function AIProjectsPage() {
  const path = window.location.pathname.replace(/\/$/, '');
  const slug = path.split('/')[2];
  const project = projects.find((item) => item.slug === slug);
  return project ? <Detail project={project} /> : <Overview />;
}
