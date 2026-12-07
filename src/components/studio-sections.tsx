import {ArrowUpRight, Plus} from 'lucide-react';
import Link from 'next/link';
import {contactUrl, contactUrlEn} from '@/lib/content';

type Service = {title: string; text: string; items: string[]};
export function StudioServices({services, locale = 'es'}: {services: Service[]; locale?: 'es' | 'en'}) {
  const en = locale === 'en';
  return <section className="section studio-services" id={en ? 'services' : 'servicios'}><div className="section-label"><span>{en ? 'WHAT I DO' : 'LO QUE HAGO'}</span><span>{en ? 'FROM IDEA TO LAUNCH' : 'DE LA IDEA AL LANZAMIENTO'}</span></div><div className="section-heading"><h2>{en ? 'One idea.' : 'Una idea.'}<br/><em>{en ? 'Every possibility.' : 'Muchas posibilidades.'}</em></h2><p>{en ? 'Choose what you need. Let’s build it.' : 'Elegí lo que necesitás. Lo hacemos realidad.'}</p></div><div className="studio-service-list">{services.map((service,index) => <details key={service.title} name="studio-services"><summary><h3>{service.title}</h3><span className="studio-service-description">{service.text}</span><Plus size={21}/></summary><div className="studio-service-detail"><ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul><Link className="service-detail-link" href={en?['/en/services/website-design','/en/services/online-stores','/en/services/website-design','/en/portfolio-for-artists'][index]:['/servicios/diseno-web','/servicios/tiendas-online','/servicios/diseno-web','/portfolio-para-artistas'][index]}>{en?'See what’s included':'Ver qué incluye'}<ArrowUpRight size={14}/></Link><a className="text-link" href={en ? contactUrlEn : contactUrl} target="_blank" rel="noopener noreferrer">{en ? 'Let’s talk' : 'Hablemos de tu proyecto'}<ArrowUpRight size={17}/></a></div></details>)}</div><div className="service-specialty-links"><Link href={en?'/en/services/real-estate-websites':'/servicios/webs-inmobiliarias'}>{en?'Websites for real estate agencies':'Webs para inmobiliarias'}<ArrowUpRight size={15}/></Link><Link href={en?'/en/portfolio-for-artists':'/portfolio-para-artistas'}>{en?'Portfolios for artists':'Portfolios para artistas'}<ArrowUpRight size={15}/></Link></div></section>;
}

export function StudioBrands({locale = 'es'}: {locale?: 'es' | 'en'}) {
  const names=['Conexa','MiniFimy','Studio Marès','Courts','Imeca','Lourdes Montenegro','Rosario Juarez'];
  return <div className="studio-brands"><span>{locale==='en'?'PROJECTS I’VE WORKED ON':'PROYECTOS EN LOS QUE TRABAJÉ'}</span><div className="brands-marquee"><div className="brands-track">{[0,1].map(copy=><div className="brands-group" key={copy} aria-hidden={copy===1?true:undefined}>{names.map(name=><span key={name}>{name}</span>)}</div>)}</div></div></div>;
}
