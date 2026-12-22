import {createFileRoute} from '@tanstack/react-router';
import {meta} from '@/components/portfolio/shared';
import {CaseStudy} from '@/components/portfolio/case-study';
export const Route=createFileRoute('/work/ira-nourish-plan')({head:()=>meta('Ira Nourish Plan — Nutrition Planning Prototype Case Study','Explore Komal Dalvi’s Ira Nourish Plan — Nutrition Planning Prototype case study: problem, design decisions, original screens, contributions and honest AI workflow.'),component:()=> <CaseStudy id="ira"/>});
