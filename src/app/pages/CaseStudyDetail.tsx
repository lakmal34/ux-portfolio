import { Link, useParams } from 'react-router';
import { useState, useEffect, useCallback, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { getCaseStudyBySlug } from '../content/caseStudyContent';
import logo from '../../imports/logo.webp';
import logoOutline from '../../imports/logo-outline.webp';

export function CaseStudyDetail() {
  const { id } = useParams<{ id: string }>();
  const study = id ? getCaseStudyBySlug(id) : null;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openLightbox = (index: number) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    lastFocusedRef.current?.focus();
  }, []);

  const goNext = useCallback(() => {
    if (lightboxIndex === null || !study) return;
    setLightboxIndex((lightboxIndex + 1) % study.images.length);
  }, [lightboxIndex, study]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null || !study) return;
    setLightboxIndex((lightboxIndex - 1 + study.images.length) % study.images.length);
  }, [lightboxIndex, study]);

  const renderInlineMarkdown = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_)/g).filter(Boolean);

    return parts.map((part, index) => {
      if (/^\*\*.+\*\*$/.test(part)) {
        return <strong key={`${part}-${index}`}>{part.slice(2, -2)}</strong>;
      }

      if (/^__.+__$/.test(part)) {
        return <strong key={`${part}-${index}`}>{part.slice(2, -2)}</strong>;
      }

      if (/^\*.+\*$/.test(part)) {
        return <em key={`${part}-${index}`}>{part.slice(1, -1)}</em>;
      }

      if (/^_.+_$/.test(part)) {
        return <em key={`${part}-${index}`}>{part.slice(1, -1)}</em>;
      }

      return <span key={`${part}-${index}`}>{part}</span>;
    });
  };

  const renderMarkdownBlocks = (markdown: string) => {
    const lines = markdown.split('\n');
    const blocks: JSX.Element[] = [];
    let paragraphLines: string[] = [];
    let listItems: string[] = [];

    const flushParagraph = () => {
      if (!paragraphLines.length) return;
      const text = paragraphLines.join(' ').trim();
      if (text) {
        blocks.push(
          <p key={blocks.length} className="text-lg leading-relaxed text-gray-700 mb-4 last:mb-0 whitespace-pre-line">
            {renderInlineMarkdown(text)}
          </p>
        );
      }
      paragraphLines = [];
    };

    const flushList = () => {
      if (!listItems.length) return;
      blocks.push(
        <ul key={blocks.length} className="space-y-2 mb-6 ml-6">
          {listItems.map((item, index) => (
            <li key={`${item}-${index}`} className="text-lg text-gray-700 list-disc">
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );
      listItems = [];
    };

    lines.forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) {
        flushParagraph();
        flushList();
        return;
      }

      if (/^#{1,6}\s/.test(trimmed)) {
        flushParagraph();
        flushList();
        const level = trimmed.match(/^#+/)?.[0].length ?? 1;
        const text = trimmed.replace(/^#{1,6}\s/, '');
        const className = level === 1
          ? 'text-3xl mb-4 mt-8'
          : level === 2
            ? 'text-2xl mb-3 mt-6'
            : 'text-xl mb-2 mt-4';
        const HeadingTag = (level === 1 ? 'h2' : level === 2 ? 'h3' : 'h4') as 'h2' | 'h3' | 'h4';
        blocks.push(
          <HeadingTag key={blocks.length} className={className} style={{ fontFamily: '"Fraunces", serif', fontWeight: 400 }}>
            {renderInlineMarkdown(text)}
          </HeadingTag>
        );
        return;
      }

      if (/^-\s/.test(trimmed)) {
        flushParagraph();
        listItems.push(trimmed.replace(/^-\s/, '').trim());
        return;
      }

      paragraphLines.push(trimmed);
    });

    flushParagraph();
    flushList();
    return blocks;
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, closeLightbox, goNext, goPrev]);

  useEffect(() => {
    if (lightboxIndex !== null) closeButtonRef.current?.focus();
  }, [lightboxIndex !== null]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) videoRef.current?.pause();
  }, [study]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIndex]);

  if (!study) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Case study not found</h1>
          <Link to="/" className="text-sm underline">Return home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="px-6 py-8 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center">
          <Link to="/" aria-label="Lakmal Kaviratne — home">
            <img src={logo} alt="" width={60} height={60} decoding="async" className="w-[60px] h-[60px]" />
          </Link>
        </div>
        <nav aria-label="Primary" className="flex gap-8 text-sm">
          <Link to="/" className="hover:opacity-60 transition-opacity">Work</Link>
          <Link to="/about" className="hover:opacity-60 transition-opacity">About</Link>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>

      {/* Breadcrumb */}
      <section className="px-6 py-4 max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-black" aria-current="page">{study.title}</span>
        </nav>
      </section>

      {/* Hero Section */}
      <section className="px-6 py-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl mb-4" style={{ fontFamily: '"Fraunces", serif', fontWeight: 400 }}>
          {study.title}
        </h1>
        <p className="text-xl text-gray-600 mb-12">{study.description}</p>

        {/* Project Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <p className="text-xs uppercase text-gray-500 mb-2">Role</p>
            <p className="text-sm">{study.role}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-gray-500 mb-2">Year</p>
            <p className="text-sm">{study.year}</p>
          </div>
          <div>
            <p className="text-xs uppercase text-gray-500 mb-2">Client</p>
            <p className="text-sm">{study.client}</p>
          </div>
        </div>
      </section>

      {/* Hero Media */}
      <section className="px-6 mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
            {study.heroVideo ? (
              <video
                ref={videoRef}
                aria-label={`${study.title} showcase video`}
                src={study.heroVideo}
                poster={study.heroImage}
                preload="metadata"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <ImageWithFallback
                src={study.heroImage}
                alt={`${study.title} case study preview`}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="px-6 pb-20 max-w-4xl mx-auto">
        <div className="space-y-4">
          {renderMarkdownBlocks(study.content)}
        </div>
      </section>

      {/* Image Grid */}
      <section className="px-6 pb-20">
        <h2 className="sr-only">Project images</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-4">
          {study.images.slice(0, 6).map((image, index) => (
            <button
              key={index}
              onClick={() => openLightbox(index)}
              aria-label={`View larger: ${study.title} image ${index + 1}`}
              className="aspect-[4/3] bg-gray-100 overflow-hidden block w-full group"
            >
              <ImageWithFallback
                src={image}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${study.title} image viewer`}
          className="fixed inset-0 z-50 bg-black/90 overflow-y-auto"
          onClick={closeLightbox}
        >
          <button
            ref={closeButtonRef}
            aria-label="Close image viewer"
            onClick={closeLightbox}
            className="fixed top-6 right-6 text-white hover:text-gray-300 transition-colors z-10"
          >
            <X size={28} aria-hidden="true" />
          </button>

          <button
            aria-label="Previous image"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="fixed left-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 p-2"
          >
            <ChevronLeft size={36} aria-hidden="true" />
          </button>

          <div
            className="max-w-5xl w-full mx-auto px-16 py-16"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={study.images[lightboxIndex]}
              alt={`${study.title} - Image ${lightboxIndex + 1}`}
              decoding="async"
              className="w-full h-auto"
            />
            <p aria-live="polite" className="text-center text-gray-300 text-sm mt-4">
              {lightboxIndex + 1} / {study.images.slice(0, 6).length}
            </p>
          </div>

          <button
            aria-label="Next image"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="fixed right-6 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10 p-2"
          >
            <ChevronRight size={36} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Back to Work */}
      <section className="px-6 py-20 text-center">
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-black text-white text-sm hover:bg-gray-800 transition-colors"
        >
          Back to Work
        </Link>
      </section>

      </main>
      {/* Footer */}
      <footer className="px-6 py-12 max-w-7xl mx-auto">
        <div className="flex justify-center">
          <img src={logoOutline} alt="" aria-hidden="true" width={72} height={72} loading="lazy" decoding="async" className="w-[72px] h-[72px]" />
        </div>
      </footer>
    </div>
  );
}
