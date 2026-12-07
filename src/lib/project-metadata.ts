import type {Metadata} from 'next';
import {siteUrl} from './content';
export function projectMetadata(project:{slug:string;name:string;description:string},en=false):Metadata{
  const {slug,name,description}=project;
  const sector=['connexa','alojamiento-buenos-aires'].includes(slug)?(en?'Real estate website':'Web inmobiliaria'):['lourdes-montenegro','rosario-juarez'].includes(slug)?(en?'Artist portfolio website':'Portfolio web para artistas'):slug==='mares'?(en?'Custom property image platform':'Plataforma de imágenes inmobiliarias'):(en?'Online store development':'Diseño y desarrollo de tienda online');
  const title=`${name}: ${sector}`;
  const es=`${siteUrl}/proyectos/${slug}`, english=`${siteUrl}/en/projects/${slug}`;
  return {title,description,alternates:{canonical:en?english:es,languages:{'es-AR':es,en:english,'x-default':es}},openGraph:{type:'website',title:`${title} | Maumorell`,description,url:en?english:es,locale:en?'en_US':'es_AR',images:[{url:`${siteUrl}/projects/${slug}.jpg`,width:1440,height:1000,alt:name}]},twitter:{card:'summary_large_image',title,description,images:[`${siteUrl}/projects/${slug}.jpg`]}};
}
