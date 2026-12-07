import Link from 'next/link';
import {ArrowUpRight,ArrowRight,ArrowUp,Asterisk,Code2} from 'lucide-react';
import {Nav} from '@/components/nav';
import {Motion} from '@/components/motion';
import {StudioServices, StudioBrands} from '@/components/studio-sections';
import {StudioValue} from '@/components/studio-value';
import {HomeSeo} from '@/components/home-seo';
import {StudioStory} from '@/components/studio-story';
import {StudioCarousel as StudioHero} from '@/components/studio-carousel';
import '@/components/studio-home.css';
import '@/components/studio-resources.css';
import '@/components/studio-carousel.css';
import '@/components/studio-story.css';
import {Brief} from '@/components/brief';
import {ProjectArchive} from '@/components/project-archive';
import {ServiceIsometric} from '@/components/service-isometric';
import {WhatsAppMark} from '@/components/whatsapp-mark';
import {projectsEn,servicesEn,faqsEn} from '@/lib/content-en';
import {siteUrl,contactUrlEn,instagramUrl,profile} from '@/lib/content';

export default function EnglishHome(){return <div className="studio-home"><Nav locale="en"/><Motion/><main id="contenido">
 <StudioHero locale="en"/><StudioBrands locale="en"/>

 <StudioServices services={servicesEn} locale="en"/><StudioValue locale="en"/>
 <section className="section projects" id="projects"><div className="section-label" data-reveal><span>REAL PROJECTS</span><span>FROM IDEA TO REALITY</span></div><div className="section-heading" data-reveal><h2>Websites<br/><em>we’ve built.</em></h2></div><ProjectArchive projects={projectsEn} locale="en"/><div className="projects-cta" data-reveal><div><span className="eyebrow">YOUR PROJECT COULD BE NEXT</span><h3>Have an idea or a website that needs improving?</h3></div><a className="button primary" href={contactUrlEn} target="_blank" rel="noopener noreferrer">Request a proposal <ArrowUpRight size={18}/></a></div></section>

 <StudioStory locale="en"/>
 <section className="faq section"><div data-reveal><span className="eyebrow">BEFORE WE START</span><h2>Good<br/><em>questions.</em></h2></div><div className="faq-items" data-reveal>{faqsEn.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
 <section className="contact section" id="contact"><div data-reveal><span className="eyebrow"><i className="status-dot"/> LET&apos;S TALK ABOUT WHAT YOU NEED</span><h2>What if we<br/><em>make it</em><br/>real<span>?</span></h2><p>Tell me what you want to build or improve.<br/>I reply personally on WhatsApp.</p><a className="text-link" href={instagramUrl} target="_blank" rel="noopener noreferrer">@{profile.instagram} <ArrowUpRight size={18}/></a></div><Brief locale="en"/></section>
 </main><footer className="footer"><a className="wordmark" href="#">mau<span>morell</span><Asterisk className="brand-mark" aria-hidden="true"/></a><span>DESIGNED WITH INTENTION. BUILT WITH CODE.</span><Link className="footer-privacy" href="/en/privacy">Privacy · no tracking cookies</Link><span>© {new Date().getFullYear()} Maumorell</span><a href="#" aria-label="Back to top"><ArrowUp size={16}/></a></footer><a className="floating-whatsapp" href={contactUrlEn} target="_blank" rel="noopener noreferrer" aria-label="Message me on WhatsApp"><WhatsAppMark/><span>WhatsApp</span></a><HomeSeo locale="en"/></div>}
