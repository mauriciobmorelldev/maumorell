'use client';
import Image from 'next/image';
import {useLayoutEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import './portfolio-opening.css';

// Adapted from Albury's PropertyLoader: image sweeps followed by staggered curtain columns.
export function SitePreloader({locale='es'}:{locale?:'es'|'en'}) {
  const [visible,setVisible]=useState(true);
  const root=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    if(!root.current)return;
    const element=root.current;
    const previous=document.body.style.overflow;
    document.body.style.overflow='hidden';
    let cancelled=false;
    let finished=false;
    let timeline:gsap.core.Timeline|undefined;
    const finish=()=>{if(cancelled||finished)return;finished=true;window.clearTimeout(fallback);document.body.style.overflow=previous;setVisible(false);window.dispatchEvent(new Event('portfolio:ready'));};
    const fallback=window.setTimeout(finish,6500);
    const images=Array.from(element.querySelectorAll('img'));
    Promise.race([Promise.allSettled(images.map(image=>image.decode())),new Promise(resolve=>window.setTimeout(resolve,1200))]).then(()=>{
      if(cancelled)return;
      if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return;}
      timeline=gsap.timeline({onComplete:finish})
        .fromTo(images,{xPercent:-100,autoAlpha:1},{xPercent:200,duration:1.9,ease:'power3.inOut',stagger:.14})
        .to(element.querySelectorAll('.opening-column'),{height:'0%',duration:.7,ease:'power4.inOut',stagger:{each:.055,from:'end'}},'-=.34');
    });
    return()=>{cancelled=true;timeline?.kill();window.clearTimeout(fallback);document.body.style.overflow=previous;};
  },[]);
  return visible?<div ref={root} className="portfolio-opening" role="status" aria-label={locale==='en'?'Loading portfolio':'Cargando portfolio'}>{['connexa','minifimy','lourdes-montenegro','mares'].map(slug=><div className="opening-slot" key={slug}><div className="opening-column"><Image src={`/projects/${slug}.jpg`} alt="" fill priority sizes="25vw" className="opening-image"/></div></div>)}</div>:null;
}
