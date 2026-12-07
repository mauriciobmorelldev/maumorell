import type {MetadataRoute} from 'next';
import {projects,siteUrl} from '@/lib/content';
import {servicePages} from '@/lib/service-pages';
export default function sitemap():MetadataRoute.Sitemap {
  const pairs=[
    ['', '/en'],
    ['/portfolio-para-artistas','/en/portfolio-for-artists'],
    ['/privacidad','/en/privacy'],
    ...servicePages.map(s=>[`/servicios/${s.slug}`,`/en/services/${s.enSlug}`]),
    ...projects.map(p=>[`/proyectos/${p.slug}`,`/en/projects/${p.slug}`]),
  ];
  return pairs.flatMap(([es,en])=>[es,en].map(path=>({
    url:siteUrl+path,
    changeFrequency:path.includes('privaci')?'yearly' as const:'monthly' as const,
    alternates:{languages:{'es-AR':siteUrl+es,en:siteUrl+en,'x-default':siteUrl+es}},
  })));
}
