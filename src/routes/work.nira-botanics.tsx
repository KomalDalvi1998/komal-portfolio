import {createFileRoute} from '@tanstack/react-router';
import {meta} from '@/components/portfolio/shared';
import {CaseStudy} from '@/components/portfolio/case-study';
export const Route=createFileRoute('/work/nira-botanics')({head:()=>meta('Nira Botanics — Botanical E-Commerce Case Study','Explore Komal Dalvi’s Nira Botanics — Botanical E-Commerce case study: problem, design decisions, original screens, contributions and honest AI workflow.'),component:()=> <CaseStudy id="nira"/>});
