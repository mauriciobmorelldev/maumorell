import Link from 'next/link';
import {ArrowUpRight, ArrowRight, ArrowUp, Asterisk, Code2} from 'lucide-react';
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
import {projects, services, faqs, siteUrl, contactUrl, instagramUrl, profile} from '@/lib/content';
export default function Home(){return <div className="studio-home"><Nav/><Motion/><main id="contenido">
 <StudioHero/><StudioBrands/>

 <StudioServices services={services}/><StudioValue/>
 <section className="section projects" id="proyectos"><div className="section-label" data-reveal><span>PROYECTOS REALES</span><span>DE LA IDEA A LA REALIDAD</span></div><div className="section-heading" data-reveal><h2>Webs que<br/><em>ya construimos.</em></h2></div><ProjectArchive projects={projects}/><div className="projects-cta" data-reveal><div><span className="eyebrow">TU PROYECTO PUEDE SER EL PRÓXIMO</span><h3>¿Tenés una idea o una web que necesita mejorar?</h3></div><a className="button primary" href={contactUrl} target="_blank" rel="noopener noreferrer">Pedir una propuesta <ArrowUpRight size={18}/></a></div></section>

 <StudioStory/>
 <section className="faq section"><div data-reveal><span className="eyebrow">ANTES DE EMPEZAR</span><h2>Buenas<br/><em>preguntas.</em></h2></div><div className="faq-items" data-reveal>{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>
 <section className="contact section" id="contacto"><div data-reveal><span className="eyebrow"><i className="status-dot"/> HABLEMOS DE LO QUE NECESITÁS</span><h2>¿Y si lo<br/><em>hacemos</em><br/>realidad<span>?</span></h2><p>Contame qué querés construir o mejorar.<br/>Te respondo personalmente por WhatsApp.</p><a className="text-link" href={instagramUrl} target="_blank" rel="noopener noreferrer">@{profile.instagram} <ArrowUpRight size={18}/></a></div><Brief/></section>
 </main><footer className="footer"><a className="wordmark" href="#">mau<span>morell</span><Asterisk className="brand-mark" aria-hidden="true"/></a><span>DISEÑADO CON INTENCIÓN. CONSTRUIDO CON CÓDIGO.</span><Link className="footer-privacy" href="/privacidad">Privacidad · sin cookies de seguimiento</Link><span>© {new Date().getFullYear()} Maumorell</span><a href="#" aria-label="Volver al inicio"><ArrowUp size={16}/></a></footer><a className="floating-whatsapp" href={contactUrl} target="_blank" rel="noopener noreferrer" aria-label="Escribirme por WhatsApp"><WhatsAppMark/><span>WhatsApp</span></a><HomeSeo/></div>}
