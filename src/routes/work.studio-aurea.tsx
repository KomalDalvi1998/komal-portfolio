import {createFileRoute} from '@tanstack/react-router';
import {meta} from '@/components/portfolio/shared';
import {CaseStudy} from '@/components/portfolio/case-study';
export const Route=createFileRoute('/work/studio-aurea')({head:()=>meta('Studio Aurea — Interior Design Website Case Study','Explore Komal Dalvi’s Studio Aurea — Interior Design Website case study: problem, design decisions, original screens, contributions and honest AI workflow.'),component:()=> <CaseStudy id="aurea"/>});
