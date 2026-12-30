import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';
import Section from '../../components/ui/Section.jsx';
import DashboardPreview from '../../components/ui/DashboardPreview.jsx';
import { features, steps, categories, stats, testimonials } from '../../data/landingContent.js';
const card = 'rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue/40 hover:shadow-xl';

export default function Landing() {
  const { hash } = useLocation();
  useEffect(() => { if (hash) document.querySelector(hash)?.scrollIntoView(); }, [hash]);
  return (
    <>
      <section id="home" className="hero px-5 py-16 text-white md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl leading-tight font-bold tracking-tight md:text-6xl">Discover Your Skills. Unlock Your Career Potential.</h1>
            <p className="mt-5 max-w-lg text-lg text-slate-300">Add your skills, see which careers fit, and get a clear plan for what to learn next.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/register">Get Started Free</Button>
              <Button to="#careers" variant="outline">Explore Careers</Button>
            </div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <Section id="features" title="From skill list to study plan">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, title, text]) => <article key={title} className={card}><Icon className="mb-4 text-blue" /><h3 className="font-semibold">{title}</h3><p className="mt-2 text-muted">{text}</p></article>)}
        </div>
      </Section>

      <Section id="how" title="How It Works" className="bg-white">
        <ol className="grid gap-8 md:grid-cols-4">
          {steps.map(([title, text], i) => <li key={title} className="border-t-4 pt-4" style={{ borderColor: `rgb(${37 + i * 29} ${99 - i * 14} 236)` }}><span className="text-sm font-semibold text-violet">Step {i + 1}</span><h3 className="mt-1 font-semibold">{title}</h3><p className="mt-2 text-muted">{text}</p></li>)}
        </ol>
      </Section>

      <Section id="careers" title="Explore career paths">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(([Icon, name, roles]) => <article key={name} className={card}><Icon className="mb-4 text-violet" /><h3 className="font-semibold">{name}</h3><ul className="mt-3 space-y-1 text-muted">{roles.map((r) => <li key={r}>{r}</li>)}</ul></article>)}
        </div>
      </Section>

      <Section id="about" title="About SkillTrack AI" className="bg-navy text-white">
        <p className="max-w-2xl text-slate-300">A college project that helps students and job seekers connect their current skills to a career goal.</p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {stats.map(([value, label]) => <div key={label} className="flex flex-col-reverse border-l-2 border-violet pl-5"><dt className="text-slate-400">{label}</dt><dd className="text-4xl font-bold">{value}</dd></div>)}
        </dl>
        <p className="mt-6 text-sm text-slate-400">Usage figures are illustrative samples, not real data.</p>
      </Section>

      <Section title="Sample testimonials" className="bg-white">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map(([quote, who]) => <figure key={who} className={card}><blockquote className="text-lg">“{quote}”</blockquote><figcaption className="mt-4 text-sm text-muted">{who} (fictional)</figcaption></figure>)}
        </div>
      </Section>

      <section className="bg-mist px-5 pb-20 pt-4">
        <div className="mx-auto max-w-6xl rounded-2xl bg-linear-to-r from-blue to-violet p-8 text-white md:p-14">
          <h2 className="text-3xl font-bold">Find your next skill to learn</h2>
          <p className="mt-3 mb-7 text-blue-50">Create a profile and see your first career matches.</p>
          <Button to="/register" variant="light">Get Started Free</Button>
        </div>
      </section>
    </>
  );
}
