import './bao-project.css';

type BaoGalleryItem = { image?: string; storyboardTitle?: string; storyboardText?: string };
type BaoPage = { slug: string; title: string; english?: string; description?: string; body?: string; gallery?: string[]; handdrawnTitle?: string; handdrawnDescription?: string; handdrawnImages?: string[]; aiTitle?: string; aiDescription?: string; aiItems?: BaoGalleryItem[]; aiNotice?: string };
const pageFiles = import.meta.glob('../../../content/bao-pages/*.json', { eager: true, import: 'default' }) as Record<string, BaoPage>;
const pages = Object.values(pageFiles).filter((page) => page?.slug);
const entries = [
  { slug: 'world', number: '01', title: '故事世界观与人物角色设定', english: 'WORLD & CHARACTERS', note: '世界观、角色档案与人物关系' },
  { slug: 'story', number: '02', title: '故事文本', english: 'STORY', note: '故事内容与叙事文本' },
  { slug: 'storyboard', number: '03', title: 'AI 漫剧分镜脚本', english: 'STORYBOARD', note: '《阿宝的“不浪费”休息日》· AI视频生成制作版' },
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
  const chapterPattern=/^(序幕|第[一二三四五六七八九十]+幕)[：:]/;
  const chapters:{title:string;scene:string;shots:{number:string;lines:string[]}[]}[]=[];
  let intro:string[]=[];let current:{title:string;scene:string;shots:{number:string;lines:string[]}[]}|null=null;
  let shot:{number:string;lines:string[]}|null=null;let noteLines:string[]=[];let inNotes=false;
  const finishShot=()=>{if(current&&shot){current.shots.push(shot);shot=null;}};
  for(const line of lines){const t=line.trim();
    if(t==='后期执行统一备注'){finishShot();current=null;inNotes=true;continue;}
    if(inNotes){noteLines.push(line);continue;}
    if(chapterPattern.test(t)){finishShot();current={title:t,scene:'',shots:[]};chapters.push(current);continue;}
    if(!current){intro.push(line);continue;}
    if(!current.scene&&/^场景[：:]/.test(t)){current.scene=t;continue;}
    const marker=t.match(/^【镜号】\s*(\d+)/);
    if(marker){finishShot();shot={number:marker[1].padStart(2,'0'),lines:[line]};continue;}
    if(shot)shot.lines.push(line);else if(t)current.scene+=(current.scene?'　':'')+t;
  }
  finishShot();
  const shotFields=(items:string[])=>items.map((line,i)=>{const t=line.trim();if(!t)return null;
    const field=t.match(/^【([^】]+)】\s*(.*)$/);
    if(field)return <p className="bao-shot-field" key={i}><strong>{field[1]}</strong><span>{field[2]}</span></p>;
    if(/^[•]/.test(t))return <p className="bao-note-bullet" key={i}>{t.replace(/^[•]\s*/,'')}</p>;
    return <p className="bao-shot-text" key={i}>{t}</p>;
  });
  const totalShots=chapters.reduce((sum,c)=>sum+c.shots.length,0);
  const noteGroups:{title:string;lines:string[]}[]=[];let group:{title:string;lines:string[]}|null=null;
  for(const line of noteLines){const m=line.trim().match(/^([一二三四])、(.+)$/);if(m){group={title:m[2],lines:[]};noteGroups.push(group);}else if(group&&line.trim())group.lines.push(line);}
  return <div className="bao-storyboard">
    <section className="bao-storyboard-intro"><div className="bao-storyboard-summary"><div><strong>{totalShots}</strong><span>镜头总数</span></div><div><strong>{chapters.length}</strong><span>叙事章节</span></div><p>按章节浏览，展开单个镜头查看景别与镜头运动、出场角色与画面描述、台词 / 旁白、音效、背景音及衔接说明。</p></div>
      <div className="bao-storyboard-meta">{intro.filter(x=>x.trim()).map((line,i)=><p key={i}>{line.trim()}</p>)}</div></section>
    <nav className="bao-storyboard-nav" aria-label="分镜章节导航">{chapters.map((c,i)=><a href={'#bao-act-'+i} key={i}>{String(i+1).padStart(2,'0')}　{c.title}</a>)}{noteLines.length>0&&<a href="#bao-production-notes">制作执行说明</a>}</nav>
    {chapters.map((chapter,i)=><section className="bao-act" id={'bao-act-'+i} key={i}>
      <div className="bao-act-heading"><span className="bao-act-index">{String(i+1).padStart(2,'0')}</span><div><h2 className="bao-act-title">{chapter.title}</h2>{chapter.scene&&<p className="bao-act-scene">{chapter.scene}</p>}</div><span className="bao-act-meta">{chapter.shots.length} 个镜头</span></div>
      <div className="bao-shot-list">{chapter.shots.map(s=>{const camera=s.lines.find(x=>x.trim().startsWith('【景别与镜头运动】'))?.replace(/^.*?】\s*/,'').trim()||'展开查看镜头内容';
        return <details className="bao-shot" key={s.number}><summary><span className="bao-shot-number">{s.number}</span><span className="bao-shot-summary-copy"><strong>镜头 {s.number}</strong><small>{camera}</small></span><span className="bao-shot-chevron">＋</span></summary><div className="bao-shot-detail">{shotFields(s.lines.slice(1))}</div></details>;
      })}</div></section>)}
    {noteGroups.length>0&&<section className="bao-production-notes" id="bao-production-notes"><h2>制作执行说明</h2><p className="bao-production-lead">统一制作要求与后期执行备注</p>
      {noteGroups.map((g,i)=><details className="bao-note-group" key={i}><summary>{g.title}<span>展开查看</span></summary><div>{shotFields(g.lines)}</div></details>)}
      {noteLines.find(x=>x.includes('本版定位'))&&<p className="bao-production-closing">{noteLines.find(x=>x.includes('本版定位'))?.trim()}</p>}</section>}
  </div>;
}

function GalleryBody({page}:{page:BaoPage}) {
  const handdrawn=((page.handdrawnImages||[]) as unknown as string[][]).flat();
  const aiItems=(page.aiItems||[]).filter(item=>item.image);
  const hasContent=handdrawn.length>0||aiItems.length>0;
  return hasContent?<div className="bao-gallery-content">
    {handdrawn.length>0&&<section className="bao-gallery-section">
      <div className="bao-gallery-section-heading"><p className="bao-gallery-eyebrow">01 / PRE-PRODUCTION</p><h2>{page.handdrawnTitle||'手绘场景规划图'}</h2>{page.handdrawnDescription&&<p>{page.handdrawnDescription}</p>}</div>
      <div className="bao-gallery-grid">{handdrawn.map((src,index)=><figure className="bao-gallery-item" key={src}><img src={src} alt={`手绘场景规划图 ${index+1}`}/><figcaption>SCENE PLANNING / {String(index+1).padStart(2,'0')}</figcaption></figure>)}</div>
    </section>}
    {aiItems.length>0&&<section className="bao-gallery-section bao-gallery-ai">
      <div className="bao-gallery-section-heading"><p className="bao-gallery-eyebrow">02 / AI VISUALIZATION</p><h2>{page.aiTitle||'AI生成画面'}</h2>{page.aiDescription&&<p>{page.aiDescription}</p>}</div>
      <div className="bao-ai-gallery-list">{aiItems.map((item,index)=><article className="bao-ai-gallery-item" key={item.image||index}>
        <figure><img src={item.image} alt={item.storyboardTitle||`AI生成画面 ${index+1}`}/><figcaption>AI FRAME / {String(index+1).padStart(2,'0')}</figcaption></figure>
        <div className="bao-ai-gallery-copy"><p className="bao-gallery-eyebrow">STORYBOARD REFERENCE / {String(index+1).padStart(2,'0')}</p><h3>{item.storyboardTitle||'对应分镜'}</h3><p>{item.storyboardText}</p></div>
      </article>)}</div>
      {page.aiNotice&&<aside className="bao-gallery-notice"><strong>特别说明</strong><p>{page.aiNotice}</p></aside>}
    </section>}
  </div>:<section className="bao-gallery-empty"><span>GALLERY / 04</span><p>图片集内容待补充</p><small>在内容管理后台分别上传手绘场景规划图和AI生成画面，并为AI画面填写对应分镜标题与简述。</small></section>;
}
function Detail({page}:{page:BaoPage}) { const gallery=page.slug==='gallery'; return <main className="bao-page"><Header/><section className="bao-detail-hero"><a className="bao-back-list" href="/bao">← 返回阿宝项目</a><p className="bao-kicker">{page.english||'BAO PROJECT ARCHIVE'}</p><h1>{page.title}</h1>{page.description&&<p className="bao-intro">{page.description}</p>}</section>{gallery?<GalleryBody page={page}/>:<article className="bao-document">{page.body?(page.slug==='storyboard'?<StoryboardBody body={page.body}/>:<DocumentBody body={page.body} title={page.title} images={(page.gallery as unknown as string[][])?.flat() || page.gallery || []}/>):<div className="bao-document-pending">原文内容待载入</div>}</article>}<footer className="bao-footer"><a href="/bao">← ALL SECTIONS</a><a href="/">BACK TO HOME ↑</a></footer></main>; }
export function BaoProjectPage() { const path=window.location.pathname.replace(/\/$/,''); const slug=path.split('/')[2]; if(!slug)return <Overview/>; const page=pages.find(p=>p.slug===slug); if(page)return <Detail page={page}/>; const e=entries.find(x=>x.slug===slug); return e?<Detail page={{slug:e.slug,title:e.title,english:e.english,description:e.note}}/>:<Overview/>; }
