import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import logo from '../../imports/logo.webp';
import logoOutline from '../../imports/logo-outline.webp';
import figmaCommunityImg from '../../imports/figma-community.webp';
import { homeCaseStudyCards } from '../content/caseStudyContent';

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 py-8 flex items-center justify-between max-w-7xl mx-auto">
        <Link to="/" aria-label="Lakmal Kaviratne — home" className="flex items-center">
          <ImageWithFallback src={logo} alt="" width={60} height={60} decoding="async" className="w-[60px] h-[60px] object-contain" />
        </Link>
        <nav aria-label="Primary" className="flex gap-8 text-sm">
          <Link to="/" className="hover:opacity-60 transition-opacity">Work</Link>
          <Link to="/about" className="hover:opacity-60 transition-opacity">About</Link>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>

      {/* Hero Section */}
      <section className="px-6 py-20 max-w-2xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl leading-tight mb-8" style={{ fontFamily: '"Fraunces", serif', fontWeight: 400 }}>
          I'm Lakmal Kaviratne,<br />
          UX & Product Designer<br />
          based on the Gold Coast, Australia.
        </h1>
        <p className="text-lg text-neutral-600 max-w-2xl mb-8">10+ years designing SaaS, mobile and design-system experiences that help teams ship with clarity.</p>
      </section>

      {/* Project Grid */}
      <section className="px-6 pb-20 max-w-6xl mx-auto">
        <h2 className="sr-only">Selected work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {homeCaseStudyCards.map((study) => (
            <Link
              key={study.id}
              to={`/case-study/${study.id}`}
              className="space-y-4 block group"
            >
              <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                <ImageWithFallback
                  src={study.image}
                  srcSet={study.imageSrcSet}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  alt=""
                  width={1600}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-gray-600">{study.title}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="px-6 py-20 max-w-4xl mx-auto">
        <div className="relative flex items-start justify-between mb-20">
          <div className="absolute top-4 left-0 right-0 border-t border-dashed border-gray-300 mx-12" />
          {[
            {
              label: 'Discover',
              icon: (
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              )
            },
            {
              label: 'Learn',
              icon: (
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
              )
            },
            {
              label: 'Build',
              icon: (
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              )
            },
            {
              label: 'Launch',
              icon: (
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/>
                </svg>
              )
            },
            {
              label: 'Improve',
              icon: (
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
              )
            },
          ].map((step) => (
            <div key={step.label} className="relative flex flex-col items-center gap-3 z-10">
              <div className="w-8 h-8 rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-600">
                {step.icon}
              </div>
              <span className="text-xs text-gray-500">{step.label}</span>
            </div>
          ))}
        </div>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: '"Fraunces", serif', fontWeight: 400 }}>
            Every product is a journey.
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-gray-600 mb-10">
            Whether it's finding calm, buying a first home, managing complex projects, or making confident business decisions, I design experiences that help people move forward with clarity.
          </p>
          <a href="mailto:lakmalkaviratne@gmail.com" className="inline-block px-8 py-3 bg-black text-white text-sm hover:bg-gray-800 transition-colors">
            Let's work together
          </a>
        </div>
      </section>

      {/* Figma Community Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="sr-only">Figma Community</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <p className="text-6xl md:text-7xl mb-3" style={{ fontFamily: '"Fraunces", serif', fontWeight: 400 }}>49.9K</p>
            <p className="text-xs tracking-widest uppercase text-gray-500 mb-8">Figma Community Views</p>
            <p className="text-sm leading-relaxed text-gray-600 mb-8">
              My Figma Community design system has 49.9K views and 19.6K usages by designers around the world.
            </p>
            <a href="https://www.figma.com/@lakmal" target="_blank" rel="noopener noreferrer" aria-label="View Community Profile (opens in new tab)" className="text-sm flex items-center gap-2 hover:opacity-60 transition-opacity">
              View Community Profile <span aria-hidden="true">→</span>
            </a>
          </div>
          {/* Right — mockup */}
          <div className="rounded-lg overflow-hidden border border-gray-100 shadow-sm">
            <ImageWithFallback
              src={figmaCommunityImg}
              alt="Preview of Lakmal's Figma Community design system"
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      </main>
      {/* Footer */}
      <footer className="px-6 py-12 max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-6">
          <img src={logoOutline} alt="" aria-hidden="true" width={72} height={72} loading="lazy" decoding="async" className="w-[72px] h-[72px]" />
          <p className="text-xs text-gray-500">© 2026 Lakmal Kaviratne. All rights reserved.</p>
          <nav aria-label="Footer" className="flex gap-8 text-xs tracking-widest uppercase text-gray-500">
            <Link to="/" className="hover:opacity-60 transition-opacity">Work</Link>
            <Link to="/about" className="hover:opacity-60 transition-opacity">About</Link>
            <a href="mailto:lakmalkaviratne@gmail.com" className="hover:opacity-60 transition-opacity">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
