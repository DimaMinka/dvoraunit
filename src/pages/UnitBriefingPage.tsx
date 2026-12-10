import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import SupportModal from '../components/briefing/SupportModal';
import { MOCK_GEAR_CATALOG } from '../data/gearMock';
import { GearLang } from '../i18n/gearUi';
import {
  IDF_ARTICLE_URL,
  UNIT_BRIEFING_TEXT,
} from '../i18n/unitBriefingUi';
import { saveGearLang } from '../lib/gearStorage';
import { getActiveGearRequests } from '../lib/supportersSync';
import { summarizeActiveGearRequests } from '../lib/unitBriefingSummary';

interface UnitBriefingPageProps {
  onBackToMain: () => void;
}

function getInitialBriefingLang(): GearLang {
  if (typeof window === 'undefined') return 'en';
  const pathname = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (pathname.includes('/mission/ru') || hash.includes('/mission/ru')) {
    return 'ru';
  }
  if (pathname.includes('/mission/en') || hash.includes('/mission/en')) {
    return 'en';
  }
  const params = new URLSearchParams(window.location.search);
  const langParam = params.get('lang');
  const ruParam = params.get('ru');
  if (langParam === 'ru' || ruParam === '1') return 'ru';
  if (langParam === 'en' || ruParam === '0') return 'en';
  if (typeof navigator !== 'undefined' && navigator.language?.startsWith('ru')) {
    return 'ru';
  }
  return 'en';
}

export default function UnitBriefingPage({
  onBackToMain,
}: UnitBriefingPageProps) {
  const [lang, setLang] = useState<GearLang>(() => getInitialBriefingLang());
  const [supportModalOpen, setSupportModalOpen] = useState(false);

  const t = UNIT_BRIEFING_TEXT[lang];

  const handleLangChange = (nextLang: GearLang) => {
    setLang(nextLang);
    saveGearLang(nextLang);
    if (typeof window !== 'undefined') {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', nextLang);
        window.history.replaceState({}, '', url.toString());
      } catch {
        // Ignore history errors
      }
    }
  };

  const needsSummary = useMemo(() => {
    const active = getActiveGearRequests(MOCK_GEAR_CATALOG);
    return summarizeActiveGearRequests(active, 6);
  }, []);

  const scrollToNeeds = () => {
    const el = document.getElementById('unit-needs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToReviews = () => {
    const el = document.getElementById('unit-reviews');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="grid-backdrop min-h-screen bg-[#121212] text-[#e5e2e1] selection:bg-[#bccca1] selection:text-[#121212]">
      {/* Sticky mobile-first header */}
      <header className="sticky top-0 z-30 border-b border-[#4a4e52]/30 bg-[#121212]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToMain}
              aria-label={t.backHome}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#4a4e52]/50 bg-[#1A1A19] text-[#c2c9bc] transition-colors hover:border-[#bccca1] hover:text-[#bccca1] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-display text-sm font-bold tracking-wider text-[#bccca1]">
              {t.headerBrand}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="flex h-9 items-center rounded-lg border border-[#4a4e52]/50 bg-[#1A1A19] p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => handleLangChange('en')}
                className={`h-full rounded-md px-2.5 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#bccca1] text-[#121212]'
                    : 'text-[#8f9287] hover:text-[#e5e2e1]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLangChange('ru')}
                className={`h-full rounded-md px-2.5 transition-colors cursor-pointer ${
                  lang === 'ru'
                    ? 'bg-[#bccca1] text-[#121212]'
                    : 'text-[#8f9287] hover:text-[#e5e2e1]'
                }`}
              >
                RU
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSupportModalOpen(true)}
              className="h-9 rounded-lg bg-[#bccca1] px-3.5 text-xs font-semibold text-[#121212] transition-colors hover:bg-[#d8e8bb] cursor-pointer"
            >
              {t.headerSupportBtn}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-20">
        {/* Hero Section */}
        <section className="pt-4 pb-10 md:pt-8 md:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-2xl border border-[#4a4e52]/40 bg-[#1A1A19]"
          >
            {/* Background photo: full-bleed on desktop, top banner on mobile */}
            <div className="relative h-64 w-full md:absolute md:inset-0 md:h-full">
              <img
                src="/mission/hero-sunset.jpg"
                alt={t.heroPhotoAlt}
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1A19] via-[#1A1A19]/30 to-transparent md:bg-gradient-to-r md:from-[#121212]/95 md:via-[#121212]/75 md:to-[#121212]/20" />
            </div>

            {/* Content overlay */}
            <div className="relative z-10 p-5 sm:p-7 md:max-w-2xl md:p-10 lg:p-12 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#bccca1]/35 bg-[#121212]/70 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#bccca1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#bccca1]" />
                {t.heroBadge}
              </div>

              <h1 className="font-display text-[26px] font-bold leading-[1.18] text-[#e5e2e1] sm:text-4xl md:text-[42px] md:leading-tight">
                {t.heroTitle}
              </h1>

              <p className="text-[15px] leading-snug text-[#c2c9bc] sm:text-base sm:leading-relaxed">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setSupportModalOpen(true)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#bccca1] px-5 text-sm font-semibold text-[#121212] transition-colors hover:bg-[#d8e8bb] cursor-pointer"
                >
                  <HeartHandshake className="h-4 w-4" />
                  {t.heroPrimaryCta}
                </button>
                <button
                  type="button"
                  onClick={scrollToNeeds}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#4a4e52]/60 bg-[#121212]/80 backdrop-blur-sm px-5 text-sm font-medium text-[#e5e2e1] transition-colors hover:border-[#bccca1] hover:text-[#bccca1] cursor-pointer"
                >
                  {t.heroSecondaryCta}
                </button>
                <button
                  type="button"
                  onClick={scrollToReviews}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#4a4e52]/60 bg-[#121212]/80 backdrop-blur-sm px-5 text-sm font-medium text-[#c2c9bc] transition-colors hover:border-[#bccca1] hover:text-[#bccca1] cursor-pointer"
                >
                  {t.headerReviewsBtn}
                </button>
              </div>

              {/* Official IDF verification card */}
              <a
                href={IDF_ARTICLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex flex-col gap-2.5 rounded-xl border border-[#4a4e52]/50 bg-[#121212]/85 backdrop-blur-sm p-3.5 transition-colors hover:border-[#bccca1]/70 group sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3 min-w-0 sm:items-center">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#bccca1]/15 text-[#bccca1]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-medium leading-tight text-[#bccca1]">
                      {t.idfBadgeLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-medium leading-snug text-[#e5e2e1]">
                      {t.idfBadgeTitle}
                    </div>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 pl-12 text-xs font-medium text-[#c2c9bc] group-hover:text-[#bccca1] sm:pl-0">
                  {t.idfBadgeAction}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* Operational Tempo Metrics */}
        <section className="py-8 md:py-12">
          <div className="mb-5 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#e5e2e1] sm:text-3xl">
              {t.metricsTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#c2c9bc] sm:text-base">
              {t.metricsSubtitle}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {t.metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-xl border border-[#4a4e52]/45 bg-[#1A1A19] p-5"
              >
                <div className="font-display text-3xl font-bold text-[#bccca1] sm:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-[#e5e2e1]">
                  {metric.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#8f9287] sm:text-sm">
                  {metric.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Story & Field Photos */}
        <section className="py-8 md:py-12">
          <div className="mb-6 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#e5e2e1] sm:text-3xl">
              {t.storyTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#c2c9bc] sm:text-base">
              {t.storyLead}
            </p>
          </div>

          <div className="space-y-6">
            {t.storyBlocks.map((block, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={block.tag}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className="grid gap-4 overflow-hidden rounded-2xl border border-[#4a4e52]/45 bg-[#1A1A19] p-4 sm:p-5 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div
                    className={`md:col-span-6 ${
                      isReversed ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-xl border border-[#4a4e52]/30">
                      <img
                        src={block.photo}
                        alt={block.photoAlt}
                        loading="lazy"
                        className="h-56 w-full object-cover sm:h-64 md:h-72 transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>
                    <p className="mt-2 text-xs text-[#8f9287]">{block.caption}</p>
                  </div>

                  <div
                    className={`space-y-2.5 md:col-span-6 ${
                      isReversed ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <span className="inline-block rounded-md bg-[#bccca1]/12 px-2.5 py-1 text-xs font-medium text-[#bccca1]">
                      {block.tag}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#e5e2e1] sm:text-2xl">
                      {block.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#c2c9bc] sm:text-base">
                      {block.body}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Live Equipment Needs (No Prices) */}
        <section id="unit-needs" className="py-8 md:py-12">
          <div className="rounded-2xl border border-[#4a4e52]/45 bg-[#1A1A19] p-5 sm:p-7">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-[#e5e2e1] sm:text-3xl">
                {t.needsTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#c2c9bc] sm:text-base">
                {t.needsSubtitle}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
              <div className="rounded-xl border border-[#4a4e52]/40 bg-[#121212] p-3.5">
                <div className="font-display text-2xl font-bold text-[#bccca1] sm:text-3xl">
                  {needsSummary.activeFightersCount}
                </div>
                <div className="mt-0.5 text-xs leading-tight text-[#c2c9bc]">
                  {t.needsStatsFighters}
                </div>
              </div>
              <div className="rounded-xl border border-[#4a4e52]/40 bg-[#121212] p-3.5">
                <div className="font-display text-2xl font-bold text-[#bccca1] sm:text-3xl">
                  {needsSummary.totalRequestedItems}
                </div>
                <div className="mt-0.5 text-xs leading-tight text-[#c2c9bc]">
                  {t.needsStatsItems}
                </div>
              </div>
              <div className="col-span-2 rounded-xl border border-[#4a4e52]/40 bg-[#121212] p-3.5 sm:col-span-1">
                <div className="font-display text-2xl font-bold text-[#bccca1] sm:text-3xl">
                  {needsSummary.squadsWithNeedsCount}
                </div>
                <div className="mt-0.5 text-xs leading-tight text-[#c2c9bc]">
                  {t.needsStatsSquads}
                </div>
              </div>
            </div>

            {needsSummary.topItems.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8f9287]">
                  {t.needsTopTitle}
                </h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {needsSummary.topItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#4a4e52]/40 bg-[#121212] px-4 py-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium leading-snug text-[#e5e2e1]">
                          {lang === 'ru' ? item.titleRu : item.title}
                        </div>
                        {item.category !== 'ALL' && (
                          <div className="mt-0.5 text-xs leading-tight text-[#8f9287]">
                            {t.categoryLabels[item.category]}
                          </div>
                        )}
                      </div>
                      <span className="shrink-0 rounded-md bg-[#bccca1]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#bccca1]">
                        {item.count} {t.needsUnitsLabel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-4 text-xs leading-relaxed text-[#8f9287] sm:text-sm">
              {t.needsNoPricesNote}
            </p>
          </div>
        </section>

        {/* 50% Co-funding & 100% Tracking */}
        <section className="py-4 md:py-8">
          <div className="rounded-2xl border border-[#bccca1]/35 bg-gradient-to-br from-[#1f261b] to-[#1A1A19] p-5 sm:p-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#bccca1]/15 px-3 py-1 text-xs font-semibold text-[#bccca1]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.transparencyBadge}
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold text-[#e5e2e1] sm:text-3xl">
              {t.transparencyTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#c2c9bc] sm:text-base">
              {t.transparencyLead}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.transparencyPoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-[#4a4e52]/45 bg-[#121212]/70 p-4"
                >
                  <div className="text-sm font-semibold text-[#bccca1]">
                    {point.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#c2c9bc] sm:text-sm">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="pt-6 md:pt-10">
          <div className="rounded-2xl border border-[#4a4e52]/50 bg-[#1A1A19] p-6 text-center sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#e5e2e1] sm:text-3xl">
              {t.closingTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-snug text-[#c2c9bc] sm:text-base sm:leading-relaxed">
              {t.closingBody}
            </p>
            <button
              type="button"
              onClick={() => setSupportModalOpen(true)}
              className="mt-5 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#bccca1] px-6 text-sm font-semibold text-[#121212] transition-colors hover:bg-[#d8e8bb] cursor-pointer"
            >
              <HeartHandshake className="h-4 w-4" />
              {t.closingCta}
            </button>
          </div>
        </section>

        {/* Supporter Reviews (Google Review style, no stars) */}
        <section id="unit-reviews" className="pt-10 md:pt-14 scroll-mt-16">
          <div className="mb-5 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#e5e2e1] sm:text-3xl">
              {t.reviewsTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-snug text-[#c2c9bc] sm:text-base sm:leading-relaxed">
              {t.reviewsSubtitle}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {t.reviews.map((review, idx) => {
              const isFullWidth =
                review.text.length > 260 || review.videoLayout === 'full';
              const isSideVideo = Boolean(review.video) && review.videoLayout === 'side';
              return (
                <motion.article
                  key={review.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`rounded-2xl border border-[#4a4e52]/45 bg-[#1A1A19] p-4 sm:p-5 flex flex-col gap-3 ${
                    isFullWidth ? 'md:col-span-2' : ''
                  }`}
                >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {review.avatar ? (
                      <img
                        src={review.avatar}
                        alt={review.name}
                        loading="lazy"
                        className="h-11 w-11 shrink-0 rounded-full object-cover border border-[#bccca1]/40"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#4a4e52]/60 bg-[#2e342b] font-display text-sm font-bold text-[#bccca1]">
                        {review.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-semibold leading-tight text-[#e5e2e1]">
                        {review.name}
                      </div>
                      <div className="mt-0.5 text-xs leading-tight text-[#8f9287]">
                        {review.location} · {review.date}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#bccca1]/30 bg-[#bccca1]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#bccca1]">
                    {t.reviewsBadge}
                  </span>
                </div>

                <div
                  className={
                    isSideVideo
                      ? 'grid gap-4 md:grid-cols-[1fr_200px] md:items-start'
                      : 'flex flex-col gap-3'
                  }
                >
                  <p className="whitespace-pre-line text-[15px] leading-snug text-[#c2c9bc] sm:text-base sm:leading-relaxed">
                    {review.text}
                  </p>

                  {review.video && (
                    <div
                      className={
                        isSideVideo
                          ? 'mx-auto w-full max-w-[200px] overflow-hidden rounded-xl border border-[#4a4e52]/40 bg-[#121212] aspect-[9/16]'
                          : 'w-full overflow-hidden rounded-xl border border-[#4a4e52]/40 bg-[#121212]'
                      }
                    >
                      <video
                        src={review.video}
                        controls
                        playsInline
                        preload="metadata"
                        className={
                          isSideVideo
                            ? 'h-full w-full object-cover'
                            : 'max-h-[420px] w-full object-contain'
                        }
                      />
                    </div>
                  )}
                </div>
              </motion.article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#4a4e52]/30 bg-[#121212]/80 px-4 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-center text-xs text-[#8f9287] sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} {t.headerBrand}</span>
          <span>{t.footerNote}</span>
        </div>
      </footer>

      <SupportModal
        isOpen={supportModalOpen}
        lang={lang}
        t={t}
        onClose={() => setSupportModalOpen(false)}
      />
    </div>
  );
}
