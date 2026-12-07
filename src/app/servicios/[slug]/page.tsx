import {notFound} from 'next/navigation';
import {servicePages} from '@/lib/service-pages';
import {serviceMetadata} from '@/lib/service-metadata';
import {ServiceLanding} from '@/components/service-landing';
export const dynamicParams=false;
export function generateStaticParams(){return servicePages.map(page=>({slug:page.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const page=servicePages.find(s=>s.slug===slug);return page?serviceMetadata(page):{};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const page=servicePages.find(s=>s.slug===slug);if(!page)notFound();return <ServiceLanding page={page}/>;}
