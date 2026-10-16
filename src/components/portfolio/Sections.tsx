import { useState, type ReactNode } from 'react';
import { Activity, ArrowRight, ArrowUpRight, Braces, Check, ChevronDown, CircleDot, Cloud, Code2, GitBranch, Layers, Lightbulb, ShieldCheck, Sparkles, Terminal, TrendingUp, Workflow, X, LifeBuoy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { projects, impactMetrics, type Project } from '@/data/projects';
import { experience, journey } from '@/data/experience';
import { skillGroups, principles } from '@/data/skills';
import { education, languages } from '@/data/education';
import { profile } from '@/data/profile';
import { Counter, Parallax, Reveal } from './Motion';
import { ContactActions } from './ContactActions';

function Label({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

function Flow({ steps, compact = false }: { steps: string[]; compact?: boolean }) {
  return (
    <div className={`architecture-flow ${compact ? 'flow-compact' : ''}`}>
      {steps.map((step, i) => (
        <div className="flow-item" key={step}>
          <div className="flow-box">
            {i === 0 ? <Code2 /> : i === steps.length - 1 ? <Check /> : <Layers />}
            <span>{step}</span>
          </div>
          {i < steps.length - 1 && <ArrowRight className="flow-arrow" />}
        </div>
      ))}
    </div>
  );
}

const conceptCaptions: Record<string, string> = {
  replacement: 'Product data → the right replacement',
  assets: 'Manual tracking → one online tool',
  banking: 'Requirement → reliable feature',
  payments: 'Manual steps → automated workflow',
};

function ProjectVisual({ project }: { project: Project }) {
  if (project.id === 'async-pdf') {
    return (
      <div className="project-visual export-visual" aria-hidden="true">
        <div className="visual-top">
          <span>
            <CircleDot /> PDF export
          </span>
          <span className="live-dot">Job completed</span>
        </div>
        <Flow steps={['Request', 'Queue', 'Process', 'Deliver']} compact />
        <div className="job-preview">
          <div className="file-icon">
            <Braces />
          </div>
          <div>
            <strong>Product export.pdf</strong>
            <span>Resumable, recoverable, ready</span>
          </div>
          <Check className="text-primary" />
        </div>
        <div className="visual-bottom">
          <span>
            <span className="small-dot" /> Runs in the background
          </span>
          <span>Angular × AWS</span>
        </div>
      </div>
    );
  }
  if (project.id === 'calculation') {
    return (
      <div className="project-visual batch-visual" aria-hidden="true">
        <span className="eyebrow">Many at once, kept in order</span>
        <div className="batch-lines">
          <div className="batch-source">
            <Braces />
            <span>
              Product
              <br />
              batch
            </span>
          </div>
          <span className="connector-line" />
          <div className="batch-nodes">
            {[0, 1, 2].map((i) => (
              <div key={i}>
                <Cloud />
                <span>Lambda</span>
                <Check />
              </div>
            ))}
          </div>
          <span className="connector-line" />
          <div className="batch-source">
            <Layers />
            <span>
              Ordered
              <br />
              results
            </span>
          </div>
        </div>
        <div className="visual-bottom">
          <span>One failure doesn’t stop the rest</span>
          <ShieldCheck />
        </div>
      </div>
    );
  }
  const icons = { replacement: Workflow, assets: Layers, banking: ShieldCheck, payments: Activity };
  const Icon = icons[project.id as keyof typeof icons] || Code2;
  return (
    <div className={`project-visual concept-visual concept-${project.id}`} aria-hidden="true">
      <div className="concept-grid" />
      <Parallax className="concept-parallax" speed={0.05} max={18}>
        <div className="concept-symbol">
          <Icon strokeWidth={1.25} />
        </div>
      </Parallax>
      <span className="concept-caption">{conceptCaptions[project.id]}</span>
    </div>
  );
}

function Portrait() {
  const { photo } = profile;
  return (
    <div className="portrait">
      <Parallax className="portrait-deco deco-code" speed={0.12} max={40}>
        <span className="deco-chip">
          <Code2 />
        </span>
      </Parallax>
      <Parallax className="portrait-deco deco-idea" speed={-0.08} max={30}>
        <span className="deco-chip">
          <Lightbulb />
        </span>
      </Parallax>
      <Parallax className="portrait-deco deco-terminal" speed={0.07} max={30}>
        <span className="deco-chip">
          <Terminal />
        </span>
      </Parallax>
      <Parallax className="portrait-deco deco-spark" speed={-0.12} max={36}>
        <span className="deco-chip deco-chip-sm">
          <Sparkles />
        </span>
      </Parallax>
      <Parallax className="portrait-stack" speed={0.03} max={22}>
        <div className="portrait-backplate" aria-hidden="true" />
        <figure className="portrait-frame">
          <div className="portrait-image">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: photo.objectPosition }}
            />
          </div>
        </figure>
      </Parallax>
    </div>
  );
}

export default function Sections() {
  const [skill, setSkill] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const principleIcons = [TrendingUp, LifeBuoy, Activity, Sparkles];
  const skillIcons = [Code2, Cloud, GitBranch, Check, ShieldCheck, Braces];
  const activeGroup = skillGroups[skill];

  return (
    <>
      <section className="section about-section" id="about">
        <div className="section-inner">
          <div className="about-grid">
            <Reveal className="about-portrait">
              <Portrait />
            </Reveal>
            <Reveal delay={0.1} className="about-copy">
              <Label number="01">ABOUT ME</Label>
              <h2>
                Hi, I’m Janakiram.
                <br />
                <span className="text-muted-foreground">I like making complicated things feel simple.</span>
              </h2>
              <p className="editorial-copy">
                I’m a software engineer in Chennai. I build the screens people use and the cloud services behind them, so everyday tasks <span>like finding the right product, exporting a report, or tracking company assets</span> just work.
              </p>
              <p className="body-copy">
                I started in mechanical engineering, then worked in quality control, maintenance, and customer operations before moving into software. That path taught me to care about how things behave when people actually depend on them.
              </p>
              <div className="about-caption">
                <span className="small-dot" /> Based in Chennai · Tamil and English
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-alt work-section" id="work">
        <div className="section-inner">
          <Reveal>
            <Label number="02">SELECTED WORK</Label>
            <div className="section-heading">
              <h2>
                Software people rely on,
                <br />
                <span className="text-muted-foreground">in the real world.</span>
              </h2>
              <p className="section-intro">Each story starts with the problem people had, then shows what I built and what changed.</p>
            </div>
          </Reveal>
          <div className="projects-grid">
            {projects.map((project, i) => {
              const closesOddRow = i === projects.length - 1 && (projects.length - 1) % 2 === 1;
              const wide = project.featured || closesOddRow;
              return (
                <Reveal key={project.id} className={wide ? 'featured-project' : ''} delay={(i % 2) * 0.08}>
                  <article className={`project-card ${wide ? 'featured' : ''} ${closesOddRow ? 'wide-start' : ''}`} data-cursor="explore">
                    <Button variant="ghost" className="project-open" aria-label={`Read the story: ${project.title}`} onClick={() => setSelected(project)}>
                      <ProjectVisual project={project} />
                      <div className="project-info">
                        <div className="project-meta">
                          <span>{project.company}</span>
                          <span>{project.featured ? 'Featured story' : project.category}</span>
                        </div>
                        <h3>
                          {project.title}
                          <ArrowUpRight />
                        </h3>
                        <p>{project.description}</p>
                        <div className="project-tags">
                          {project.tech.slice(0, 4).map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                        <span className="case-link">
                          Read the story <ArrowUpRight />
                        </span>
                      </div>
                    </Button>
                  </article>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section impact-section" id="impact">
        <div className="section-inner">
          <Reveal>
            <Label number="03">RESULTS</Label>
            <div className="section-heading">
              <h2>
                Not just shipped.
                <br />
                <span className="text-muted-foreground">Made a difference.</span>
              </h2>
              <p className="section-intro">Figures from the projects above.</p>
            </div>
          </Reveal>
          <div className="impact-grid">
            {impactMetrics.map((m, i) => (
              <Reveal key={m.label} delay={(i % 4) * 0.05} className={i < 4 ? 'impact-wide' : 'impact-third'}>
                <div className="impact-item">
                  <strong>
                    <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
                  </strong>
                  <h3>{m.label}</h3>
                  <span>{m.source}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt principles-section" id="principles">
        <div className="section-inner">
          <Reveal>
            <Label number="04">HOW I WORK</Label>
            <div className="section-heading">
              <h2>
                Good software starts
                <br />
                with better questions.
              </h2>
              <p className="section-intro">Four habits I come back to whenever a problem gets complicated.</p>
            </div>
          </Reveal>
          <div className="principles-grid">
            {principles.map((p, i) => {
              const Icon = principleIcons[i];
              return (
                <Reveal key={p.title} delay={i * 0.06}>
                  <article className="principle-card">
                    {Icon && (
                      <span className="principle-icon">
                        <Icon />
                      </span>
                    )}
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section technology-section" id="skills">
        <div className="section-inner">
          <Reveal>
            <Label number="05">THE TOOLKIT</Label>
            <div className="section-heading">
              <h2>
                Tools, grouped by
                <br />
                <span className="text-muted-foreground">what they help me do.</span>
              </h2>
              <p className="section-intro">Pick a group to see what it covers and the tools I use for it.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="technology-system">
              <div className="skill-network">
                <div className="skill-core">
                  <Braces />
                  <strong>
                    Software
                    <br />
                    engineering
                  </strong>
                </div>
                <div className="skill-branches">
                  {skillGroups.map((group, i) => {
                    const Icon = skillIcons[i];
                    return (
                      <Button key={group.name} variant="ghost" className={`skill-node ${skill === i ? 'is-active' : ''}`} aria-pressed={skill === i} onMouseEnter={() => setSkill(i)} onFocus={() => setSkill(i)} onClick={() => setSkill(i)}>
                        {Icon && <Icon />}
                        <span>{group.name}</span>
                        <ArrowUpRight />
                      </Button>
                    );
                  })}
                </div>
              </div>
              <div className="skill-detail" aria-live="polite">
                <span className="eyebrow">{activeGroup?.name}</span>
                <p className="skill-summary">{activeGroup?.summary}</p>
                <div className="technology-list">
                  {activeGroup?.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt journey-section" id="journey">
        <div className="section-inner">
          <Reveal>
            <Label number="06">MY PATH</Label>
            <h2>
              Different beginnings.
              <br />
              <span className="text-muted-foreground">One habit: understand it, then improve it.</span>
            </h2>
          </Reveal>
          <Reveal>
            <ol className="journey-track">
              {journey.map((step, i) => (
                <li className={`journey-step ${i === journey.length - 1 ? 'journey-current' : ''}`} key={step}>
                  <span className="journey-dot" />
                  <span className="journey-label">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-inner">
          <Reveal>
            <Label number="07">EXPERIENCE</Label>
            <div className="section-heading">
              <h2>
                Every chapter
                <br />
                <span className="text-muted-foreground">added a new perspective.</span>
              </h2>
              <p className="section-intro">Open a role to read what I worked on.</p>
            </div>
          </Reveal>
          <div className="experience-list">
            {experience.map((role, i) => (
              <Reveal key={role.company}>
                <details className="experience-row" open={i === 0}>
                  <summary>
                    <span className="experience-date">{role.dates}</span>
                    <span className="experience-title">
                      <strong>{role.role}</strong>
                      <span>{role.company}</span>
                    </span>
                    <span className="experience-location">{role.location}</span>
                    <ChevronDown />
                  </summary>
                  <div className="experience-detail">
                    <p>{role.detail}</p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="education-row">
              <div>
                <span className="eyebrow">Where it began</span>
                <h3>{education.degree}</h3>
                <p>
                  {education.institution} · {education.years}
                </p>
              </div>
              <div className="languages">
                <span className="eyebrow">Languages</span>
                {languages.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="statement-section">
        <div className="section-inner">
          <Parallax className="statement-glow" speed={0.06} max={60} />
          <Reveal>
            <span className="statement-mark">
              <Braces />
            </span>
            <h2>
              I don’t just build features.
              <br />
              <span>I build software people can rely on.</span>
            </h2>
            <p>Curiosity brought me here, and learning keeps me going. There’s always a better question to ask, and something worth building.</p>
          </Reveal>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-inner">
          <Reveal>
            <Label number="08">SAY HELLO</Label>
            <div className="contact-heading">
              <h2>
                Have a problem worth solving?
                <br />
                <span className="text-muted-foreground">Let’s talk.</span>
              </h2>
              <ArrowUpRight />
            </div>
            <p className="contact-copy">Whether you’re hiring, planning a project, or just curious about my work, I’d love to hear from you.</p>
            <ContactActions />
            <div className="contact-bottom">
              <span>Based in Chennai, India</span>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="footer">
        <div className="section-inner">
          <div className="footer-top">
            <a href="#home" className="wordmark">
              JANAKIRAM<span>.</span>
            </a>
            <nav aria-label="Footer navigation">
              {[
                ['Home', 'home'],
                ['About', 'about'],
                ['Work', 'work'],
                ['Toolkit', 'skills'],
                ['Experience', 'experience'],
                ['Contact', 'contact'],
              ].map(([label, id]) => (
                <a key={id} href={`#${id}`}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <span>Software engineer · Chennai, India</span>
            <span>© {new Date().getUTCFullYear()} Janakiram</span>
            <a href="#home">
              Back to top <ArrowUpRight />
            </a>
          </div>
        </div>
      </footer>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="case-dialog">
          {selected && (
            <>
              <DialogHeader>
                <span className="eyebrow">
                  {selected.company} · {selected.category}
                </span>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.description}</DialogDescription>
              </DialogHeader>
              <div className="case-body">
                <div className="case-columns">
                  <div>
                    <span className="eyebrow">The challenge</span>
                    <p>{selected.problem}</p>
                  </div>
                  <div>
                    <span className="eyebrow">What I did</span>
                    <p>{selected.approach}</p>
                  </div>
                </div>
                <div className="case-impact">
                  <span className="eyebrow">What changed</span>
                  <p>{selected.impact}</p>
                </div>
                <div>
                  <span className="eyebrow">Under the hood</span>
                  {selected.flow && (
                    <div className="case-architecture">
                      {selected.id === 'calculation' && <p className="before-flow">Before: one request, one calculation, repeated again and again. After: two levels of batching.</p>}
                      <Flow steps={selected.flow} />
                      {selected.id === 'async-pdf' && <span className="flow-footnote">The finished PDF is delivered from S3 through a pre-signed download link.</span>}
                    </div>
                  )}
                  <ul className="case-highlights">
                    {selected.highlights.map((h) => (
                      <li key={h}>
                        <Check />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="eyebrow">Built with</span>
                  <div className="project-tags">
                    {selected.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <Button variant="outline" onClick={() => setSelected(null)}>
                  Back to selected work <X />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
