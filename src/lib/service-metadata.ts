import type {Metadata} from 'next';
import {siteUrl} from './content';
import {servicePages} from './service-pages';
export function serviceMetadata(page:typeof servicePages[number],en=false):Metadata{
  const copy=en?page.en:page.es;const es=`${siteUrl}/servicios/${page.slug}`;const english=`${siteUrl}/en/services/${page.enSlug}`;const url=en?english:es;
  return {title:{absolute:`${copy.title} | Maumorell`},description:copy.description,alternates:{canonical:url,languages:{'es-AR':es,en:english,'x-default':es}},openGraph:{title:`${copy.title} | Maumorell`,description:copy.description,url,type:'website',locale:en?'en_US':'es_AR'},twitter:{card:'summary_large_image',title:copy.title,description:copy.description}};
}
