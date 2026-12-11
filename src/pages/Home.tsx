import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, HardHat, KeyRound, Quote, Star } from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Reveal, RevealImage } from '../components/Reveal';
import { Parallax } from '../components/Parallax';
import { projects, testimonials } from '../data/mockData';
import { company } from '../data/company';
import legacyImage from '../assets/IMG_5254.JPG.jpeg';

// Ongoing projects lead, then the rest — three cards in total
const futureProjects = [...projects].sort((a, b) => Number(b.status === 'Ongoing') - Number(a.status === 'Ongoing')).slice(0, 3);

// Wording drawn from claims the site already makes (approvals, materials, engineers, delivery, support)
const buildSteps = [
  { icon: ClipboardCheck, title: 'Plan with purpose', text: 'Prime locations with RERA and municipal approvals in place.' },
  { icon: HardHat, title: 'Build with quality', text: 'Premium materials and experienced engineers on every site.' },
  { icon: KeyRound, title: 'Deliver on our promise', text: 'On-time handover, transparent pricing and post-handover support.' },
];

const initials = (name: string) => name.split(' ').map((n) => n[0]).join('').slice(0, 2);

export const Home = () => {
  return (
    <main id="main">
      <Hero />

      {/* Our legacy — a framed portrait beside a concise story */}
      <section className="section overflow-hidden bg-ivory" aria-labelledby="legacy-title">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Kakatiya Grandeur photo — matted portrait, not a full-height column */}
          <Reveal className="relative lg:col-span-5">
            <RevealImage
              className="relative mx-auto aspect-[4/5] w-full max-w-md"
              frameClassName="gilt rounded-[20px] shadow-[0_30px_60px_-35px_rgba(19,35,57,0.5)]"
            >
              <Parallax strength={6}>
                <img
                  src={legacyImage}
                  alt="Kakatiya Grandeur by Kakatiya Constructions, lit up at dusk"
                  width={960}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </Parallax>
            </RevealImage>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            <SectionTitle
              eyebrow="Our legacy"
              title={<span id="legacy-title">A legacy of <em className="text-gold-deep">excellence.</em></span>}
              subtitle={`Setting Hyderabad's standard since ${company.founded}.`}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl leading-relaxed text-muted">
                Trust, quality and on-time delivery — the same careful path on every {company.shortName} project, from first plan to key
                handover.
              </p>
            </Reveal>

            <ol className="mt-8 border-b border-line" aria-label="How we build">
              {buildSteps.map((step, i) => (
                <Reveal as="li" key={step.title} delay={0.15 + i * 0.1} className="group flex gap-4 border-t border-line py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-paper text-gold-deep shadow-[0_6px_16px_-10px_rgba(19,35,57,0.4)] ring-1 ring-line transition-colors duration-500 group-hover:bg-cta group-hover:text-white group-hover:ring-cta">
                    <step.icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="flex items-baseline gap-3">
                      <span className="font-serif text-sm text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-base font-semibold text-navy">{step.title}</span>
                    </span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-muted">{step.text}</span>
                  </span>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.45} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <Link to="/about" className="btn btn-navy group">
                Learn more about us
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link to="/projects" className="link-arrow">
                <span>View our projects</span>
                <ArrowRight size={16} className="text-gold-deep" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Future projects — ongoing developments first */}
      <section className="section bg-paper" aria-labelledby="featured-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Now building"
              title={<span id="featured-title">Future <em className="text-gold-deep">projects</em></span>}
              subtitle="Discover the homes and spaces we are building next — tap any project to explore its details and floor plan."
            />
            <Link to="/projects" className="btn btn-outline-dark shrink-0 self-start md:self-auto">
              View all projects
            </Link>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {futureProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} delay={i * 0.12} />
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Testimonials */}
      <section className="section bg-ivory" aria-labelledby="testimonials-title">
        <div className="container-x">
          <SectionTitle
            eyebrow="Testimonials"
            title={<span id="testimonials-title">What our clients say</span>}
            subtitle={`The trust of our clients is our greatest achievement. Hear from those who chose ${company.shortName}.`}
            centered
          />

          <ul className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
            {testimonials.map((t, i) => (
              <Reveal
                as="li"
                key={t.id}
                delay={i * 0.08}
                className="gilt flex flex-col rounded-[20px] p-7 shadow-[0_1px_2px_rgba(19,35,57,0.04),0_12px_32px_-16px_rgba(19,35,57,0.18),0_28px_64px_-32px_rgba(19,35,57,0.35)] transition-[translate,box-shadow] duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[0_1px_2px_rgba(19,35,57,0.05),0_16px_40px_-16px_rgba(19,35,57,0.22),0_44px_88px_-40px_rgba(19,35,57,0.5)] md:p-8"
              >
                <figure className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-deep/10 text-gold-deep" aria-hidden="true">
                      <Quote size={20} strokeWidth={1.6} />
                    </span>
                    <span className="flex gap-0.5" aria-label={`Rated ${t.rating} out of 5`} role="img">
                      {Array.from({ length: 5 }, (_, s) => (
                        <Star
                          key={s}
                          size={15}
                          aria-hidden="true"
                          className={s < t.rating ? 'fill-gold-deep text-gold-deep' : 'text-navy/15'}
                        />
                      ))}
                    </span>
                  </div>
                  <blockquote className="mt-6 flex-1 font-serif text-xl leading-[1.5] text-navy md:text-[1.3rem]">
                    “{t.review}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold tracking-widest text-white">
                      {initials(t.name)}
                    </span>
                    <span>
                      <span className="block font-semibold text-navy">{t.name}</span>
                      <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">{t.apartment}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};
