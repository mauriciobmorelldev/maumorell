'use client';
import {useEffect, useState, type CSSProperties} from 'react';
import Link from 'next/link';
import {ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import {ProjectArt} from './project-art';
import {contactUrl, contactUrlEn} from '@/lib/content';

const slides = [
  {slug:'connexa', es:'web.', en:'website.'}, {slug:'minifimy', es:'tienda.', en:'store.'},
  {slug:'lourdes-montenegro', es:'portfolio.', en:'portfolio.'}, {slug:'mares', es:'plataforma.', en:'platform.'},
  {slug:'courts', es:'e-commerce.', en:'e-commerce.'}, {slug:'imeca', es:'tienda.', en:'store.'},
  {slug:'rosario-juarez', es:'portfolio.', en:'portfolio.'}, {slug:'alojamiento-buenos-aires', es:'web.', en:'website.'},
  {slug:'a-caballo-regalado', es:'tienda.', en:'store.'},
];
export function StudioCarousel({locale = 'es'}: {locale?: 'es' | 'en'}) {
  const en = locale === 'en';
  const [active,setActive] = useState(0);
  const [text,setText] = useState(en ? 'website.' : 'web.');
  const [deleting,setDeleting] = useState(false);
  const [paused,setPaused] = useState(false);
  const [hover,setHover] = useState(false);
  const [reduced,setReduced] = useState(false);
  const [ready,setReady] = useState(false);
  const word = en ? slides[active].en : slides[active].es;
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    const start = () => setReady(true);
    update(); if (!document.querySelector('.portfolio-opening')) start();
    window.addEventListener('portfolio:ready',start); media.addEventListener('change',update);
    return () => {window.removeEventListener('portfolio:ready',start); media.removeEventListener('change',update);};
  },[]);
  useEffect(() => {
    if (!ready || paused || hover || reduced) return;
    const timer = window.setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text.length) setText(text.slice(0,-1));
      else if (deleting) {setActive(index => (index+1)%slides.length); setDeleting(false);}
      else setText(word.slice(0,text.length+1));
    }, !deleting && text === word ? 2800 : deleting ? 45 : 85);
    return () => window.clearTimeout(timer);
  },[active,text,deleting,ready,paused,hover,reduced,word]);
  const select = (index:number) => {const next=(index+slides.length)%slides.length;setActive(next);setText(en?slides[next].en:slides[next].es);setDeleting(false);};
  return <section className={`studio-hero studio-carousel ${ready?'is-ready':''}`} id="top">
    <span className="studio-kicker"><i/>{en?'INDEPENDENT DESIGN & DEVELOPMENT':'DISEÑO Y DESARROLLO INDEPENDIENTE'}</span>
    <h1 aria-label={en?'From your idea to websites, stores and portfolios.':'De tu idea a páginas web, tiendas online y portfolios.'}><span aria-hidden="true">{en?'From your idea.':'De tu idea.'}<br/>{en?'To your ':'A tu '}<em className="hero-typed">{reduced?word:text}<span className="typing-caret"/></em></span></h1>
    <div className="carousel-window" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={()=>setHover(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setHover(false);}} aria-label={en?'Project carousel':'Carrusel de proyectos'} aria-roledescription="carousel"><div className="carousel-stage">{slides.map((slide,index)=>{let offset=(index-active+slides.length)%slides.length;if(offset>slides.length/2)offset-=slides.length;return <Link key={slide.slug} href={`${en?'/en/projects':'/proyectos'}/${slide.slug}`} className={`carousel-card ${offset===0?'is-active':''}`} tabIndex={Math.abs(offset)<=2?0:-1} aria-hidden={Math.abs(offset)>3} style={{'--offset':offset,'--depth':Math.abs(offset),zIndex:10-Math.abs(offset)} as CSSProperties}><ProjectArt slug={slide.slug} eager={index<3}/></Link>;})}</div></div>
    <div className="carousel-controls"><button type="button" onClick={()=>select(active-1)} aria-label={en?'Previous project':'Proyecto anterior'}><ChevronLeft size={16}/></button><span>{String(active+1).padStart(2,'0')} / 09</span><button type="button" onClick={()=>select(active+1)} aria-label={en?'Next project':'Proyecto siguiente'}><ChevronRight size={16}/></button><button type="button" onClick={()=>{setText(word);setDeleting(false);setPaused(value=>!value);}} aria-label={paused?(en?'Play carousel':'Reproducir carrusel'):(en?'Pause carousel':'Pausar carrusel')} aria-pressed={paused}>{paused||reduced?<Play size={13}/>:<Pause size={13}/>}</button></div>
    <p>{en?'Websites that make your offer clear.':'Páginas web para que te entiendan y te contacten.'}<br/>{en?'Custom design. Direct communication. A clear plan.':'Diseño a medida. Trato directo. Un plan claro.'}</p>
    <div className="studio-hero-actions"><a className="button primary" href={en?contactUrlEn:contactUrl} target="_blank" rel="noopener noreferrer">{en?'Let’s talk about your website':'Hablemos de tu web'}<ArrowUpRight size={18}/></a><a className="studio-work-link" href={en?'#projects':'#proyectos'}>{en?'Explore my work':'Ver mis trabajos'}<ArrowDown size={15}/></a></div>
    <div className="studio-hero-foot"><span>{en?'BASED IN ARGENTINA · WORKING EVERYWHERE':'DESDE ARGENTINA · PARA CUALQUIER LUGAR'}</span><span>MAUMORELL / SELECTED WORK</span></div>
  </section>;
}
