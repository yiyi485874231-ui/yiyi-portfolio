import './bao-project.css';

type BaoPage = { slug: string; title: string; english?: string; description?: string; body?: string; gallery?: string[] };
const pageFiles = import.meta.glob('../../../content/bao-pages/*.json', { eager: true, import: 'default' }) as Record<string, BaoPage>;
const pages = Object.values(pageFiles).filter((page) => page?.slug);
const entries = [
  { slug: 'world', number: '01', title: '故事世界观与人物角色设定', english: 'WORLD & CHARACTERS', note: '世界观、角色档案与人物关系' },
  { slug: 'story', number: '02', title: '故事文本', english: 'STORY', note: '故事内容与叙事文本' },
  { slug: 'storyboard', number: '03', title: 'AI 漫剧分镜脚本', english: 'STORYBOARD', note: '《阿宝的“不浪费”休息日》· 112 镜头' },
  { slug: 'gallery', number: '04', title: '图片集', english: 'GALLERY', note: '视觉素材与创作图片' },
];
function Header() { return <header className="bao-header"><a className="bao-brand" href="/">TANG YI DAN<span>.</span></a><nav><a href="/">个人作品集</a><a href="/ai-projects">AI 实践案例</a><a className="active" href="/bao">阿宝项目</a></nav><a className="bao-back" href="/">返回首页 ↗</a></header>; }
function Overview() { return <main className="bao-page"><Header /><section className="bao-hero"><div className="bao-eyebrow"><span>ORIGINAL AI ANIMATION PROJECT</span><i /> STORY DEVELOPMENT & VISUALIZATION</div><p className="bao-kicker">PROJECT / 2026</p><h1>阿宝<span>的地球生活记录</span></h1><p className="bao-intro">一个来自橙色星球的小小观察者，在地球展开关于生活、关系与成长的探索。</p><div className="bao-hero-foot"><span>PROJECT ARCHIVE</span><span>04 CONTENT SECTIONS ↓</span></div></section><section className="bao-entry-list" aria-label="阿宝项目内容">{entries.map((e)=><a className="bao-entry" href={`/bao/${e.slug}`} key={e.slug}><span className="bao-entry-number">{e.number}</span><span className="bao-entry-copy"><small>{e.english}</small><strong>{e.title}</strong><em>{e.note}</em></span><span className="bao-entry-arrow">↗</span></a>)}</section><footer className="bao-footer"><span>TANG YI DAN · PORTFOLIO</span><a href="/">BACK TO HOME ↑</a></footer></main>; }
function DocumentBody({body,title,images=[]}:{body:string;title:string;images?:string[]}) {
  const lines=body.split('\n');
  const placements=[
    {match:'二、阿宝｜个人角色档案',image:0,label:'阿宝'},
    {match:'三、阿宝的宠物（小狗）｜个人角色档案',image:1,label:'宠物小狗'},
    {match:'四、阿宝的家人｜橙色星球家族群像档案',image:2,label:'阿宝的橙色星球家人',group:true},
    {match:'2.爸爸｜幽默随和的父亲',image:3,label:'寄宿家庭爸爸'},
    {match:'3.妈妈｜温柔积极的母亲',image:4,label:'寄宿家庭妈妈'},
    {match:'4.阿花｜热情活泼的地球小伙伴',image:5,label:'阿花'},
  ];
  const blocks: React.ReactNode[]=[];
  let paragraph:string[]=[];
  const flush=()=>{if(paragraph.length){blocks.push(<p className="bao-doc-paragraph" key={blocks.length}>{paragraph.join(' ')}</p>);paragraph=[];}};
  const addImage=(placement:typeof placements[number],key:number)=>{
    const src=images[placement.image];
    if(!src)return;
    blocks.push(<figure className={placement.group?'bao-inline-character bao-inline-character--group':'bao-inline-character'} key={'character-image-'+key}><img src={src} alt={placement.label}/></figure>);
  };
  lines.forEach((raw,index)=>{
    const line=raw.trim();
    if(!line){flush();return;}
    const heading=line.match(/^(#{1,6})\s+(.*)$/);
    if(heading){
      flush();
      const level=heading[1].length;
      const text=heading[2].trim();
      if(level===1 && (text===title || text.includes(title))) return;
      if(level===2) blocks.push(<h2 className="bao-doc-h2" key={index}>{text}</h2>);
      else if(level===3) blocks.push(<h3 className="bao-doc-h3" key={index}>{text}</h3>);
      else blocks.push(<h4 className="bao-doc-h4" key={index}>{text}</h4>);
      const placement=placements.find(item=>text.includes(item.match));
      if(placement)addImage(placement,index);
      return;
    }
    const bullet=line.match(/^-\s+(.*)$/);
    if(bullet){flush();blocks.push(<div className="bao-doc-list-item" key={index}><span className="bao-doc-dot">•</span><span>{bullet[1]}</span></div>);return;}
    paragraph.push(line);
  });
  flush();
  return <div className="bao-document-body">{blocks}</div>;
}

function StoryboardBody({body}:{body:string}) {
  const lines=body.split('\n');
  const sections:{title:string;lines:string[];shotCount:number}[]=[];
  let current:{title:string;lines:string[];shotCount:number}|null=null;
  lines.forEach((line)=>{
    const t=line.trim();
    const h=t.match(/^#{1,3}\s*(.+)$/);
    if(h && /^(序幕|第[一二三四五六七八九十]+幕|后期执行统一备注)/.test(h[1])){
      current={title:h[1],lines:[],shotCount:0}; sections.push(current); return;
    }
    if(!current){current={title:'分镜内容',lines:[],shotCount:0};sections.push(current);}
    if(/^镜头\s*0?\d+/.test(t))current.shotCount++;
    current.lines.push(line);
  });
  const acts=sections.filter(s=>!s.title.includes('后期执行统一备注'));
  const notes=sections.filter(s=>s.title.includes('后期执行统一备注'));
  const render=(items:string[],key:string)=><div className="bao-storyboard-copy">{items.map((line,i)=>{
    const t=line.trim();
    if(!t)return <div className="bao-storyboard-space" key={key+i}/>;
    if(/^镜头\s*0?\d+/.test(t))return <h4 className="bao-shot-heading" key={key+i}>{t}</h4>;
    if(/^#{1,6}\s+/.test(t))return <h4 className="bao-shot-subheading" key={key+i}>{t.replace(/^#{1,6}\s+/,'')}</h4>;
    return <p key={key+i}>{t}</p>;
  })}</div>;
  return <div className="bao-storyboard">
    <div className="bao-storyboard-summary"><div><strong>112</strong><span>镜头总数</span></div><div><strong>{acts.length}</strong><span>叙事章节</span></div><p>按章节浏览，展开后查看完整分镜内容。</p></div>
    <nav className="bao-storyboard-nav" aria-label="分镜章节导航">{acts.map((s,i)=><a href={'#bao-act-'+i} key={i}>{String(i+1).padStart(2,'0')}　{s.title}</a>)}{notes.length>0&&<a href="#bao-production-notes">制作执行说明</a>}</nav>
    {acts.map((s,i)=><details className="bao-act" id={'bao-act-'+i} key={i} open={i===0}>
      <summary><span className="bao-act-index">{String(i+1).padStart(2,'0')}</span><span className="bao-act-title">{s.title}</span><span className="bao-act-meta">{s.shotCount?String(s.shotCount)+' 个镜头':'章节内容'}</span><span className="bao-act-toggle">＋</span></summary>
      <div className="bao-act-content">{render(s.lines,'act'+i)}</div>
    </details>)}
    {notes.map((s,i)=><section className="bao-production-notes" id="bao-production-notes" key={i}><h2>制作执行说明</h2><details><summary>展开后期执行统一备注</summary>{render(s.lines,'notes'+i)}</details></section>)}
  </div>;
}

function Detail({page}:{page:BaoPage}) { const gallery=page.slug==='gallery'; return <main className="bao-page"><Header/><section className="bao-detail-hero"><a className="bao-back-list" href="/bao">← 返回阿宝项目</a><p className="bao-kicker">{page.english||'BAO PROJECT ARCHIVE'}</p><h1>{page.title}</h1>{page.description&&<p className="bao-intro">{page.description}</p>}</section>{gallery?(page.gallery?.length?<section className="bao-gallery-grid">{page.gallery.map((src,index)=><figure className="bao-gallery-item" key={src}><img src={src} alt={`阿宝项目图片 ${index+1}`}/><figcaption>IMAGE / {String(index+1).padStart(2,'0')}</figcaption></figure>)}</section>:<section className="bao-gallery-empty"><span>GALLERY / 04</span><p>图片集内容待补充</p><small>在平常使用的内容管理后台上传图片后，就会显示在这里。</small></section>):<article className="bao-document">{page.body?(page.slug==='storyboard'?<StoryboardBody body={page.body}/>:<DocumentBody body={page.body} title={page.title} images={(page.gallery as unknown as string[][])?.flat() || page.gallery || []}/>):<div className="bao-document-pending">原文内容待载入</div>}</article>}<footer className="bao-footer"><a href="/bao">← ALL SECTIONS</a><a href="/">BACK TO HOME ↑</a></footer></main>; }
export function BaoProjectPage() { const path=window.location.pathname.replace(/\/$/,''); const slug=path.split('/')[2]; if(!slug)return <Overview/>; const page=pages.find(p=>p.slug===slug); if(page)return <Detail page={page}/>; const e=entries.find(x=>x.slug===slug); return e?<Detail page={{slug:e.slug,title:e.title,english:e.english,description:e.note}}/>:<Overview/>; }
