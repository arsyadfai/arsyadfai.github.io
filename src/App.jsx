import {useEffect,useLayoutEffect,useRef,useState,lazy,Suspense} from 'react'
import {ArrowDown,ArrowUpRight,ArrowRight,ArrowLeft,ArrowUp,Github,Mail,Menu,X,Globe2,MapPin,Pause,Play,ChevronDown,Copy,Check} from 'lucide-react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'
import {copy,work,localize} from './content'
const ScrollCue=lazy(()=>import('./ScrollCue'))
import ProjectVisual from './ProjectVisual'
gsap.registerPlugin(useGSAP,ScrollTrigger)
const GITHUB='https://github.com/arsyadfai',EMAIL='arfaizun62@gmail.com',WA='https://wa.me/6281991222281'
const anchors=['work','about','toolkit','contact']
const order=['pundira','nexora','modellens','guestbook','singgah','sentosa']
const projects=order.map(id=>work.find(p=>p.id===id))
const words={en:{lead:['Ideas into','digital reality.'],tag:'INDEPENDENT DEVELOPER · CENTRAL JAVA, ID',sub:'I build web applications and dependable systems that make everyday work easier, with a focus on clear interfaces and practical engineering.',see:'Explore the work',scroll:'SCROLL TO EXPLORE',obj:'A STUDY IN CONTINUOUS MOTION',role:'FULL-STACK WEB DEVELOPER',show:'Selected work',show2:'Work with purpose.',showSub:'From personal finance to internal tools and applied research, explore six projects and what I contributed.',panel:'PROJECT',next:'Next project',prev:'Previous project',view:'VIEW THE WORK',statement:['Curiosity starts','the process.','Good work makes','it worthwhile.'],about:'About me',tech:'The toolkit',contact:'Have a project in mind?',contact2:'Let’s build it.',work:'Open to work & freelance',motion:'Pause motion',resume:'Play motion',code:'Source',aboutSub:'Systems, design, and practical problem solving.',cv:'Get in touch',projectHelp:'Scroll or use the arrows'},id:{lead:['Ide jadi','realita digital.'],tag:'DEVELOPER INDEPENDEN · JAWA TENGAH, ID',sub:'Saya mengembangkan aplikasi web untuk memudahkan pekerjaan sehari-hari, dengan mengutamakan kenyamanan pengguna dan keandalan sistem.',see:'Jelajahi karya',scroll:'GULIR UNTUK MELIHAT',obj:'STUDI GERAK BERKELANJUTAN',role:'PENGEMBANG WEB FULL-STACK',show:'Proyek pilihan',show2:'Karya yang bermanfaat.',showSub:'Dari pencatatan keuangan hingga sistem instansi dan riset, berikut enam proyek yang pernah saya kerjakan.',panel:'PROYEK',next:'Proyek berikutnya',prev:'Proyek sebelumnya',view:'LIHAT KARYA',statement:['Berangkat dari','masalah nyata.','Mewujudkan','solusi yang tepat.'],about:'Tentang saya',tech:'Perangkat kerja',contact:'Ada proyek yang ingin diwujudkan?',contact2:'Mari kita mulai.',work:'Terbuka untuk kerja & freelance',motion:'Jeda animasi',resume:'Lanjutkan animasi',code:'Kode sumber',aboutSub:'Sistem, desain, dan pemecahan masalah.',cv:'Hubungi saya',projectHelp:'Gulir atau gunakan panah'}}
function Ext({href,children,className=''}){return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17}/></a>}
function Mark(){return <svg viewBox="0 0 37 34" className="mark" aria-hidden="true"><path fill="currentColor" d="M1 31L14.5 3h6L34 31h-6.4l-10-21.5L7.4 31H1Z M12 22h11v4H12z"/><circle cx="33" cy="4" r="4" fill="var(--accent)"/></svg>}
function HangingId({lang,paused}){
 const assembly=useRef(null),card=useRef(null),drag=useRef(null),settle=useRef(null)
 const [held,setHeld]=useState(false)
 const base=-5
 useEffect(()=>{
  const el=assembly.current;if(!el)return
  gsap.killTweensOf(el);gsap.set(el,{rotation:base,y:0})
  if(!paused)settle.current=gsap.fromTo(el,{rotation:8,y:-24},{rotation:base,y:0,duration:1.65,ease:'elastic.out(1,.55)'})
  return()=>{gsap.killTweensOf(el);if(card.current)gsap.killTweensOf(card.current);drag.current=null}
 },[paused])
 const swingBack=()=>{const el=assembly.current;if(!el)return;gsap.killTweensOf(el);gsap.to(el,{rotation:base,y:0,duration:paused?0:1.35,ease:'elastic.out(1,.37)',overwrite:true});if(card.current)gsap.to(card.current,{rotateY:0,rotateX:0,duration:.55,ease:'power3.out'})}
 const begin=e=>{if(paused||e.button>0)return;gsap.killTweensOf(assembly.current);drag.current={x:e.clientX,y:e.clientY,id:e.pointerId,rotation:Number(gsap.getProperty(assembly.current,'rotation'))||base};e.currentTarget.setPointerCapture(e.pointerId);setHeld(true)}
 const move=e=>{if(paused)return;let d=drag.current;if(d&&d.id===e.pointerId){let mobile=window.matchMedia('(max-width: 650px), (pointer: coarse)').matches;let delta=e.clientX-d.x;gsap.to(assembly.current,{rotation:gsap.utils.clamp(mobile?-9:-10,mobile?9:15,d.rotation-delta/12),duration:.16,ease:'power2.out',overwrite:true});return}
  if(e.pointerType!=='mouse'||!card.current)return;let r=e.currentTarget.getBoundingClientRect();gsap.to(card.current,{rotateY:gsap.utils.clamp(-7,7,(e.clientX-r.left-r.width/2)/r.width*14),rotateX:gsap.utils.clamp(-5,5,-(e.clientY-r.top-r.height/2)/r.height*10),duration:.3,ease:'power2.out',overwrite:true})
 }
 const release=e=>{if(!drag.current)return;drag.current=null;setHeld(false);if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);swingBack()}
 const nudge=dir=>{if(paused)return;gsap.killTweensOf(assembly.current);gsap.fromTo(assembly.current,{rotation:base},{rotation:dir>0?(window.matchMedia('(max-width: 650px), (pointer: coarse)').matches?9:14):-9,duration:.3,ease:'power2.out',onComplete:swingBack})}
 const onKeys=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();nudge(e.key==='ArrowLeft'?1:-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();nudge(1)}else if(e.key==='Escape')swingBack()}
 return <div className="badge-scene hero-intro2" aria-label={lang==='id'?'ID card interaktif Arrisyad Faizon':'Arrisyad Faizon interactive ID card'}>
   <div className="badge-coordinate mono" aria-hidden="true">AF / 26 <i/> PERSONAL ID</div>
   <div className="badge-orbit" aria-hidden="true"/><div className="badge-hanger" aria-hidden="true"><i/></div>
   <div className="lanyard-assembly" ref={assembly}>
    <div className="lanyard-strap" aria-hidden="true"><span>ARCAPADA</span><span>ARCAPADA</span><span>ARCAPADA</span></div>
    <div className="lanyard-clasp" aria-hidden="true"><i/></div>
    <div className={'badge-grab '+(held?'is-held':'')} role="button" tabIndex={0} aria-label={lang==='id'?'Tarik kartu ID ke kanan dan kiri; gunakan tombol panah untuk mengayun':'Drag the ID card or use left and right arrows to swing it'} onPointerDown={begin} onPointerMove={move} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} onPointerLeave={()=>{if(!drag.current&&card.current)gsap.to(card.current,{rotateY:0,rotateX:0,duration:.4})}} onKeyDown={onKeys}>
     <div ref={card} className="badge-card">
      <div className="badge-slot" aria-hidden="true"/>
      <div className="badge-header"><Mark/><span>ARRISYAD<span className="accent-dot">.</span><small>PORTFOLIO / ID</small></span><span className="badge-number mono">01</span></div>
      <div className="badge-photo-frame"><img src="/arrisyad-headshot.jpg" alt={lang==='id'?'Pas foto asli Arrisyad Faizon dengan latar merah':'Original ID portrait of Arrisyad Faizon on a red background'} width="1091" height="1280" draggable="false" fetchPriority="high"/></div>
      <div className="badge-name"><strong>Arrisyad Faizon</strong><span>{lang==='id'?'Pengembang web full-stack':'Full-stack web developer'}</span></div>
      <div className="badge-bottom"><span className="badge-available"><i/> {lang==='id'?'Terbuka untuk kerja':'Open to work'}</span><div className="badge-bars" aria-hidden="true"/></div>
     </div>
    </div>
   </div>
   <span className="badge-hint mono" aria-hidden="true">{paused?(lang==='id'?'ANIMASI DIJEDA':'MOTION PAUSED'):(lang==='id'?'TARIK ID CARD UNTUK MENGAYUN':'DRAG THE ID TO SWING')} <b>↔</b></span>
 </div>
}
function App(){
 const [lang,setLang]=useState(()=>{try{return localStorage.getItem('af-lang')==='id'?'id':'en'}catch{return 'en'}})
 const [paused,setPaused]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [menu,setMenu]=useState(false),[active,setActive]=useState(0),[copied,setCopied]=useState(false)
 const root=useRef(null),hero=useRef(null),stage=useRef(null),track=useRef(null),pin=useRef(null),st=useRef(null),bar=useRef(null),timer=useRef(null)
 const t=copy[lang],w=words[lang]
 useEffect(()=>{document.documentElement.lang=lang;document.title='Arrisyad Faizon — Full-stack Web Developer';try{localStorage.setItem('af-lang',lang)}catch{}},[lang])
 useLayoutEffect(()=>{
   const layer=root.current?.querySelector('.hero-title-layer'),stageEl=root.current?.querySelector('.portrait-stage')
   if(!layer||!stageEl)return
   let alive=true,raf=0
   const fit=()=>{
     if(!alive)return
     const word=layer.querySelector('.portfolio-word'),outline=layer.querySelector('.portfolio-outline')
     const width=word.offsetWidth,size=parseFloat(getComputedStyle(word).fontSize)
     const available=layer.clientWidth*.96
     if(width>0&&size>0&&available>0&&Math.abs(width-available)>1.5)layer.style.setProperty('--word-size',(size*available/width).toFixed(2)+'px')
   }
   const schedule=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(fit)}
   fit();const observer=new ResizeObserver(schedule);observer.observe(stageEl);observer.observe(layer)
   document.fonts?.ready.then(schedule)
   return ()=>{alive=false;cancelAnimationFrame(raf);observer.disconnect()}
 },[lang])
 useEffect(()=>{const onKey=e=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',onKey);return()=>{window.removeEventListener('keydown',onKey);clearTimeout(timer.current)}},[])
 useGSAP(()=>{
   if(paused)return
   let mm=gsap.matchMedia()
   mm.add('(prefers-reduced-motion: no-preference)',()=>{
    gsap.timeline({defaults:{duration:.95,ease:'power4.out'}})
      .from('.portfolio-letter',{y:16,opacity:.45,stagger:.035,clearProps:'transform,opacity'})
      .from('.hero-intro2',{y:14,opacity:.65,stagger:.07,clearProps:'transform,opacity'},.22)
    gsap.to('.portfolio-word',{yPercent:-5,scrollTrigger:{trigger:hero.current,start:'top top',end:'bottom top',scrub:.6}})
    gsap.to('.ticker-inner',{xPercent:-24,scrollTrigger:{trigger:'.ticker',start:'top bottom',end:'bottom top',scrub:1}})
    gsap.to(bar.current,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.15}})
    gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.from(el,{y:40,clipPath:'inset(0 0 12% 0)',duration:.8,ease:'power3.out',clearProps:'transform,clipPath',scrollTrigger:{trigger:el,start:'top 89%',once:true}}))
    gsap.to('.contact-big',{xPercent:-5,scrollTrigger:{trigger:'.contact-motion',start:'top bottom',end:'bottom top',scrub:1}})
   })
   mm.add('(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
    const distance=()=>Math.max(0,track.current.scrollWidth-stage.current.clientWidth)
    const nearest=(x)=>{let best=Infinity,index=0;Array.from(track.current.children).forEach((el,i)=>{const d=Math.abs(Math.min(distance(),el.offsetLeft-track.current.children[0].offsetLeft)-x);if(d<best){best=d;index=i}});return index}
    const tween=gsap.to(track.current,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:pin.current,start:'top top+=70',end:()=>'+='+Math.max(1,distance()),pin:true,scrub:.45,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>{setActive(nearest(self.progress*distance()))}}})
    st.current=tween.scrollTrigger;return()=>{st.current=null}
   })
   return ()=>mm.revert()
 },{scope:root,dependencies:[lang,paused],revertOnUpdate:true})
 const go=(i)=>{i=Math.max(0,Math.min(projects.length-1,i));const el=track.current?.children[i];if(!el)return;const max=Math.max(1,track.current.scrollWidth-stage.current.clientWidth),offset=Math.min(max,el.offsetLeft-track.current.children[0].offsetLeft);const s=st.current;if(s){window.scrollTo({top:s.start+(s.end-s.start)*offset/max,behavior:paused?'instant':'smooth'})}else{stage.current.scrollTo({left:offset,behavior:paused?'instant':'smooth'});setActive(i)}}
 const mobileScroll=()=>{if(!st.current){const scroll=stage.current.scrollLeft;let closest=0,best=Infinity;Array.from(track.current.children).forEach((el,i)=>{const max=track.current.scrollWidth-stage.current.clientWidth;const d=Math.abs(Math.min(max,el.offsetLeft-track.current.children[0].offsetLeft)-scroll);if(d<best){best=d;closest=i}});setActive(closest)}}
 const copyEmail=async()=>{try{await navigator.clipboard.writeText(EMAIL);setCopied(true);timer.current=setTimeout(()=>setCopied(false),1600)}catch{location.href='mailto:'+EMAIL}}
 return <div ref={root} className={paused?'experience-site paused':'experience-site'} id="top">
 <a href="#main" className="skip-link">{t.skip}</a><div className="reading-progress" ref={bar}/>
 <header className="site-header"><div className="nav-shell"><a href="#top" className="logo" aria-label="Arrisyad Faizon"><Mark/><span>arrisyad<span className="accent-dot">.</span><small>faizon</small></span></a><nav className={'nav-links '+(menu?'open':'')} aria-label={lang==='en'?'Main navigation':'Navigasi utama'}>{t.navigation.map((l,i)=><a key={i} onClick={()=>setMenu(false)} href={'#'+anchors[i]}>{l}</a>)}</nav><div className="nav-actions"><button className="language-btn" aria-label={t.lang} onClick={()=>{setLang(lang==='en'?'id':'en');setMenu(false)}}><Globe2 size={15}/>{lang.toUpperCase()} / <span className="inactive-lang">{lang==='en'?'ID':'EN'}</span></button><button className="motion-toggle" onClick={()=>setPaused(!paused)} aria-pressed={paused} aria-label={paused?w.resume:w.motion} title={paused?w.resume:w.motion}>{paused?<Play size={15}/>:<Pause size={15}/>}</button><Ext className="nav-github" href={GITHUB}><Github size={16}/> GitHub</Ext><button className="mobile-menu" aria-label={menu?t.close:t.menu} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header>
 <main id="main"><section ref={hero} className="hero-new id-hero"><div className="stage-lines" aria-hidden="true"/><div className="hero-frame"><div className="hero-meta"><span className="mono">{w.tag}</span><span className="available"><i className="available-dot"/>{w.work}</span></div>
 <div className="portrait-stage">
 <div className="hero-title-layer" aria-hidden="true"><div className={'portfolio-word '+(lang==='id'?'is-id':'')}>{Array.from(lang==='id'?'PORTOFOLIO':'PORTFOLIO').map((letter,i)=><span className="portfolio-letter-mask" key={i}><span className="portfolio-letter">{letter}</span></span>)}</div><div className={'portfolio-outline portfolio-echo '+(lang==='id'?'is-id':'')}>{Array.from(lang==='id'?'PORTOFOLIO':'PORTFOLIO').map((letter,i)=><span key={i}>{letter}</span>)}</div></div>
 <HangingId lang={lang} paused={paused}/>
 <div className="hero-person"><span className="mono intro-role hero-intro2">{w.role}</span><h1 className="person-name hero-intro2"><span className="person-first">Arrisyad</span> <span className="person-last">Faizon<span className="accent-dot">.</span></span></h1><p className="person-copy hero-intro2">{w.sub}</p><a className="person-link hero-intro2" href="#work">{w.see}<span><ArrowDown size={19}/></span></a></div>

 </div>
 <div className="hero-bottom-new portrait-footer"><a href="#work" className="scroll-link mono"><Suspense fallback={<span className="cue" aria-hidden="true">↓</span>}><ScrollCue motion={!paused}/></Suspense>{w.scroll}</a><div className="signature-name"><strong>{lang==='id'?'Proyek pilihan':'Selected work'}</strong><span className="mono">2024 — 2026</span></div><span className="mono hero-location"><MapPin size={15}/> {lang==='id'?'JAWA TENGAH':'CENTRAL JAVA'} / GMT+7</span></div></div></section>
 <div className="ticker" aria-hidden="true"><div className="ticker-inner">{Array.from({length:4},(_,i)=><span key={i}>BUILD <b>+</b> THINK <b>+</b> ITERATE <b>+</b> SHIP <b>+</b> </span>)}</div></div>
 <section className="selected-work" id="work" ref={pin}><div className="work-head"><div><span className="mono section-tag"><i/>{w.show.toUpperCase()} / 2024–26</span><h2>{w.show2}</h2></div><p>{w.showSub}</p><div className="work-nav"><span className="mono counter"><b>{String(active+1).padStart(2,'0')}</b> / {String(projects.length).padStart(2,'0')}</span><button onClick={()=>go(active-1)} disabled={active===0} aria-label={w.prev}><ArrowLeft/></button><button onClick={()=>go(active+1)} disabled={active===projects.length-1} aria-label={w.next}><ArrowRight/></button></div></div>
 <div className="horizontal-stage" ref={stage} onScroll={mobileScroll} aria-label={w.projectHelp}><div className="horizontal-track" ref={track}>
 {projects.map((p,i)=><article key={p.id} className={'showcase showcase-'+p.id} aria-label={localize(p.title,lang)} onFocusCapture={(e)=>{if(st.current&&active!==i&&e.target.matches(':focus-visible'))go(i)}}>
 <div className="showcase-visual"><div className="visual-top"><span className="mono">{w.panel} / {String(i+1).padStart(2,'0')}</span><span className="mono">{p.year} — {localize(p.label,lang).toUpperCase()}</span></div><div className="visual-body"><ProjectVisual p={p} lang={lang} t={t}/></div><span className="visual-bottom mono">{localize(p.status,lang)}</span><span className="project-ghost" aria-hidden="true">{String(i+1).padStart(2,'0')}</span></div>
 <div className="showcase-copy"><div className="showcase-title"><span className="mono">{localize(p.label,lang).toUpperCase()}</span><h3>{localize(p.title,lang)}<span>.</span></h3><p>{localize(p.description,lang)}</p></div><div className="showcase-lower"><div className="tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="showcase-links">{p.demo&&<Ext href={p.demo} className="project-link primary-link">{t.demo}</Ext>}{p.live&&<Ext href={p.live} className={"project-link"+(!p.demo?" primary-link":"")}>{t.live}</Ext>}{p.code&&<Ext href={p.code} className="project-link">{w.code}</Ext>}</div><details className="contribution"><summary>{t.more}<ChevronDown size={16}/></summary><p className="mobile-full-description">{localize(p.description,lang)}</p><p>{localize(p.contribution,lang)}</p></details></div></div>
 </article>)}
 </div></div><div className="work-footer"><div className="work-progress"><span style={{width:((active+1)/projects.length*100)+'%'}}/></div><span className="mono">{w.projectHelp}</span></div></section>
 <section id="about" className="about-motion"><div className="section-tag mono" data-reveal><i/>{w.about.toUpperCase()}</div><div className="about-layout"><div className="about-identity" data-reveal><span className="mono section-tag"><i/>{t.education}</span><h3>{t.eduTitle}</h3><p>{t.eduOrg}</p><strong>{lang==='id'?'3,53':'3.53'}<small>/ 4.00</small></strong><span className="mono">2026 · {lang==='id'?'JAWA TENGAH':'CENTRAL JAVA'}, INDONESIA</span></div><div><h2 className="statement">{w.statement.map((x,i)=><span data-reveal key={i} className={i>1?'accent-text':''}>{x}</span>)}</h2><p className="about-lead" data-reveal>{t.aboutCopy}</p><p className="about-short" data-reveal>{t.aboutCta}</p></div></div>
 <div className="timeline-layout"><div data-reveal className="career-note"><span className="mono section-tag"><i/>{lang==='id'?'ARAH KARIER':'CAREER FOCUS'}</span><h3>{lang==='id'?'Siap berkontribusi dan terus belajar.':'Ready to contribute and keep learning.'}</h3><p>{lang==='id'?'Terbuka untuk posisi junior di bidang web development, software engineering, dan IT support.':'Open to junior roles in web development, software engineering, and IT support.'}</p><a href="#contact" className="person-link">{w.cv}<ArrowUpRight size={17}/></a></div><div className="timeline"><span className="mono section-tag"><i/>{t.experience}</span>{t.experienceItems.map((e,i)=><article data-reveal key={e.org}><span className="mono">{e.date}</span><h3>{e.role}</h3><strong>{e.org}</strong><p>{e.desc}</p></article>)}<article data-reveal><h3>{t.activities}</h3><p>{t.activitiesText}</p></article></div></div></section>
 <section id="toolkit" className="toolkit-motion"><div data-reveal className="toolkit-heading"><span className="mono section-tag"><i/>{w.tech.toUpperCase()}</span><h2>{t.toolkitTitle}</h2><p>{t.toolkitIntro}</p></div><div className="skill-ledger">{t.groups.map((g,i)=><div data-reveal className="ledger-row" key={g.title}><span className="mono">0{i+1}</span><div><h3>{g.title}</h3><p>{g.desc}</p></div><div className="ledger-tags">{g.items.map(tag=><span key={tag}>{tag}</span>)}</div></div>)}</div><details className="cert-detail"><summary>{t.certTitle}<ChevronDown size={18}/></summary><ul>{t.certItems.map(c=><li key={c}>{c}</li>)}</ul></details></section>
 <section className="contact-motion" id="contact"><span className="mono section-tag" data-reveal><i/>{t.contactLabel2.toUpperCase()}</span><div className="contact-top"><p>{w.contact}</p><span className="mono">{w.role}</span></div><h2 className="contact-big" data-reveal>{w.contact2}</h2><div className="contact-bottom"><div><p>{t.contactIntro}</p><a href={'mailto:'+EMAIL} className="email-link">{EMAIL}<ArrowUpRight size={21}/></a><button onClick={copyEmail} className="copy-button" aria-live="polite">{copied?<Check size={15}/>:<Copy size={15}/>} {copied?t.copied:t.copy}</button></div><div className="contact-social"><Ext href={GITHUB}>GitHub</Ext><Ext href={WA}>WhatsApp</Ext></div></div><footer><span>© 2026 Arrisyad Faizon</span><a className="mono" href="#top">{t.back} <ArrowUp size={17}/></a></footer></section>
 </main></div>
}
export default App
