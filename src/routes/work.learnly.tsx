import {createFileRoute} from '@tanstack/react-router';
import {meta} from '@/components/portfolio/shared';
import {CaseStudy} from '@/components/portfolio/case-study';
export const Route=createFileRoute('/work/learnly')({head:()=>meta('Learnly — Early Learning Planner Case Study','Explore Komal Dalvi’s Learnly — Early Learning Planner case study: problem, design decisions, original screens, contributions and honest AI workflow.'),component:()=> <CaseStudy id="learnly"/>});
