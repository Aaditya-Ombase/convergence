import { notFound } from 'next/navigation';
import Site from '../site';
const pages=['about','goal','programs','mentorship','contact'] as const;
const titles={about:'Our story',goal:'Our goal',programs:'Programs & resources',mentorship:'Mentorship & credibility',contact:'Say hello'};
export function generateStaticParams(){return pages.map(page=>({page}))}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{page:string}>}){const {page}=await params;return {title:(titles[page as keyof typeof titles]||'Explore')+' | Convergence'}}
export default async function Page({params}:{params:Promise<{page:string}>}){const {page}=await params;if(!pages.includes(page as typeof pages[number]))notFound();return <Site page={page as typeof pages[number]}/>}
