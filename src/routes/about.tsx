import { createFileRoute, Link, useHydrated } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';
import { Code, Layers, Sparkles, Users, Heart, Lightbulb, ChartNoAxesColumn, Box, Pencil, Play, Search, FlaskConical, Leaf, Check, ArrowUpRight, Rocket, Bot, Braces, Atom, Settings } from 'lucide-react';
import { meta } from '@/components/portfolio/shared';
import { portraitUrl, beyondUrl, botanicalUrl } from '@/components/portfolio/projects';
import { AboutBrandIcon } from '@/components/portfolio/about-brand-icons';
import { aboutSkills, projectsForSkill, aboutAiTools, aboutWorkflow } from '@/components/portfolio/about-data';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';

export const Route = createFileRoute('/about')({
  head: () => meta('About Me', 'Meet Komal Dalvi — her journey from automation testing to UI/UX and product design, practical AI-assisted workflows and portfolio skills.'),
  component: About,
});
const skillIcons = [Layers, Layers, Box, Sparkles, Code, Braces, Atom, Settings];
const workflowIcons = [Search, Sparkles, Pencil, Code, FlaskConical];
const tools = [['Figma','figma'],['VS Code','visualstudiocode'],['GitHub','github'],['ChatGPT','openai'],['Lovable','lovable'],['Cursor','cursor'],['Google Gemini','googlegemini'],['Selenium','selenium']];

function About() {
  const root = useRef<HTMLElement>(null);
  const hydrated = useHydrated();
  useEffect(() => {
    const sections = root.current?.querySelectorAll<HTMLElement>('[data-about-reveal]');
    if (!sections || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('about-revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <main ref={root} className="container about-refresh" id="main-content" data-testid={hydrated ? 'about-ready' : undefined}>
    <section className="about-introduction">
      <div className="about-portrait"><img src={portraitUrl} alt="Komal Dalvi" width={270} height={290} fetchPriority="high"/><Leaf className="about-portrait-leaf" aria-hidden="true"/></div>
      <div className="about-intro-copy"><div className="eyebrow">About Me</div><h1>Design, Build & Create<br className="about-heading-break"/> with <span className="accent italic">Purpose.</span></h1>
        <p>I'm a UI/UX Designer and AI Product Builder with a background in automation testing. I enjoy turning complex problems into intuitive, useful and engaging digital experiences.</p>
        <div className="about-capabilities">{[[Layers,'Product Thinking'],[Leaf,'User-Centred Design'],[Code,'Design to Implementation'],[Bot,'AI-assisted Workflows']].map(([Icon,text])=>{const I=Icon as typeof Layers;return <div key={text as string}><I aria-hidden="true"/><span>{text as string}</span></div>})}</div>
      </div>
    </section>
    <div className="about-strengths" data-about-reveal>
      <section className="about-timeline"><h2>My Journey</h2><p className="about-section-intro">From quality assurance to product design — a journey of curiosity, learning and building.</p>
        <ol>{[
          [Code,'Automation Testing','2019–2025','Built a foundation in problem-solving, quality assurance and reliable software testing.'],
          [Layers,'Transition to Product Design','2026','Expanded into UI/UX, product thinking and AI-assisted development.'],
          [Rocket,'Now','Design · Build · Explore','Creating thoughtful digital products from idea to implementation.'],
        ].map(([Icon,title,date,description])=>{const I=Icon as typeof Code;return <li key={title as string}><I aria-hidden="true"/><div><strong>{title as string}</strong><span>{date as string}</span><p>{description as string}</p></div></li>})}</ol>
      </section>
      <section className="about-skills"><div className="about-skills-panel"><div className="about-section-heading"><h2>Core Skills</h2><span>Click a skill to explore <ArrowUpRight aria-hidden="true"/></span></div>
        <div className="about-skill-grid">{aboutSkills.map((skill,index)=>{const Icon=skillIcons[index] ?? Layers;const related=projectsForSkill(skill.name);return <Popover key={skill.name}><PopoverTrigger asChild><button className="about-skill-card" aria-label={`Explore ${skill.name}`}>
          {skill.name==='Figma'?<AboutBrandIcon name="figma"/>:<Icon aria-hidden="true"/>}<strong>{skill.name}</strong><span>{skill.summary}</span>
        </button></PopoverTrigger><PopoverContent className="about-skill-detail" aria-label={`${skill.name} details`}><h3>{skill.name}</h3><p>{skill.summary}</p>{related.length>0?<><strong className="about-related-label">Used in these projects</strong><div className="about-related-projects">{related.map(project=><Link key={project.id} to={project.path}>{project.title}<ArrowUpRight aria-hidden="true"/></Link>)}</div></>:<p className="about-skill-note">{skill.name==='React'?'Currently learning the fundamentals; no project-specific React use is claimed.':'My testing background: Selenium, Java and TestNG. The portfolio case studies focus on design and frontend work.'}</p>}</PopoverContent></Popover>})}</div>
      </div><h3 className="about-tools-title">Tools I Use</h3><div className="about-tool-strip" aria-label="Tools I use">{tools.map(([name,icon])=><span tabIndex={0} className="about-tool" key={name} aria-label={name} title={name}><AboutBrandIcon name={icon ?? ''}/><span className="about-tool-caption">{name}</span></span>)}</div></section>
    </div>
    <section className="about-ai-experience" data-about-reveal>
      <div className="about-ai-heading"><h2><Sparkles aria-hidden="true"/>My AI Experience & Workflow</h2><p>I use AI as a creative and productivity partner — to explore ideas, speed up implementation and solve problems, while keeping the key product and design decisions human-led.</p></div>
      <div className="about-ai-columns">
        <section className="about-ai-column"><h3>AI Tools I Use</h3><div className="about-ai-tool-list">{aboutAiTools.map(tool=><div className="about-ai-tool-row" key={tool.name}><div><AboutBrandIcon name={tool.icon}/><strong>{tool.name}</strong></div><p>{tool.description}</p></div>)}</div></section>
        <section className="about-ai-column"><h3>My AI-Powered Workflow</h3><ol className="about-workflow-list">{aboutWorkflow.map(([title,description],index)=>{const Icon=workflowIcons[index] ?? Search;return <li key={title}><span className="about-step-number">{index+1}</span><Icon aria-hidden="true"/><div><strong>{title}</strong><p>{description}</p></div></li>})}</ol></section>
        <section className="about-ai-column"><h3>What It Helped Me Achieve</h3><ul className="about-achievements">{['Turned ideas into working product prototypes.','Developed practical problem-solving and debugging skills.','Gained hands-on experience with modern web technologies.','Sped up exploration while retaining ownership of design decisions.'].map(text=><li key={text}><Check aria-hidden="true"/><span>{text}</span></li>)}</ul>
          <div className="about-key-learnings"><h3><Lightbulb aria-hidden="true"/>Key Learnings with AI</h3><ul>{['Write clear, structured prompts.','Use AI to accelerate, not replace, thinking.','Review and refine every output.','Combine AI capabilities with creativity and domain knowledge.'].map(text=><li key={text}><Check aria-hidden="true"/>{text}</li>)}</ul></div>
        </section>
      </div>
    </section>
    <div className="about-personal" data-about-reveal>
      <section className="about-personal-card about-drives"><img src={botanicalUrl} alt="" width={430} height={230} loading="lazy"/><div><h2>What Drives Me</h2><p>Solving real problems, creating useful products and continuously learning.</p><div className="about-personal-tags">{[[Lightbulb,'Curiosity'],[ChartNoAxesColumn,'Learning'],[Heart,'Impact']].map(([Icon,text])=>{const I=Icon as typeof Heart;return <span key={text as string}><I aria-hidden="true"/>{text as string}</span>})}</div></div></section>
      <section className="about-personal-card about-beyond"><img src={beyondUrl} alt="Coffee and books, a glimpse beyond work" width={270} height={230} loading="lazy"/><div><h2>Beyond Work</h2><p>Outside of design and technology, I enjoy baking, journaling, storytelling and exploring creative projects.</p><div className="about-personal-tags">{[[Heart,'Baking'],[Pencil,'Writing'],[Play,'Video Editing']].map(([Icon,text])=>{const I=Icon as typeof Heart;return <span key={text as string}><I aria-hidden="true"/>{text as string}</span>})}</div></div></section>
    </div>
  </main>;
}
