/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AssistantDrawer } from './components/AssistantDrawer';
import { ContactView } from './components/ContactView';
import { FloatingControls } from './components/FloatingControls';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { HistoryView } from './components/HistoryView';
import { HomeView } from './components/HomeView';
import { Lightbox } from './components/Lightbox';
import { OtherSectionsNav } from './components/OtherSectionsNav';
import { SpacesView } from './components/SpacesView';
import { TRANSLATIONS } from './data/translations';
import { useScrollMetrics } from './hooks/useScrollMetrics';
import type { ChatMessage, Locale, PageId, PhotoAsset } from './types';

const VALID_PAGES: PageId[] = ['home', 'history', 'spaces', 'gallery', 'contact'];

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').trim().toLowerCase();
  if (raw === 'lsnack' || raw === 'history') return 'history';
  if (raw === 'espais' || raw === 'spaces') return 'spaces';
  if (raw === 'galeria' || raw === 'gallery') return 'gallery';
  if (raw === 'contacte' || raw === 'contact') return 'contact';
  return VALID_PAGES.includes(raw as PageId) ? (raw as PageId) : 'home';
}

function scrollToTopInstant() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [locale, setLocale] = useState<Locale>('ca');
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    photos: PhotoAsset[];
    index: number;
  } | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  const copyTimerRef = useRef<number | null>(null);
  const hasNavigatedRef = useRef(false);
  const { isHeaderScrolled, showScrollControls, reducedMotion } = useScrollMetrics();
  const t = TRANSLATIONS[locale];

  // Keep <html lang="..."> synced with selected language
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Always open at the very top of the page (no browser scroll restoration)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    scrollToTopInstant();
    const rafId = window.requestAnimationFrame(scrollToTopInstant);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Ensure every view transition lands strictly at the very top after render
  useLayoutEffect(() => {
    scrollToTopInstant();
    const rafId = window.requestAnimationFrame(scrollToTopInstant);
    return () => window.cancelAnimationFrame(rafId);
  }, [activePage]);

  // Sync browser back/forward buttons with hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
      scrollToTopInstant();
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    hasNavigatedRef.current = true;
    setActivePage(page);
    setLightboxState(null);
    const targetHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    scrollToTopInstant();
    window.requestAnimationFrame(scrollToTopInstant);
  }, []);

  const handleCopy = useCallback(async (value: string, field: 'phone' | 'email') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = value;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedField(field);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 2400);
    } catch {
      // Fallback visual confirmation skipped if clipboard permission blocked
    }
  }, []);

  const handleOpenLightbox = useCallback((photos: PhotoAsset[], index: number) => {
    setLightboxState({ photos, index });
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#181818]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        locale={locale}
        onLocaleChange={setLocale}
        onOpenAssistant={() => setAssistantOpen(true)}
        t={t}
        isHeaderScrolled={isHeaderScrolled}
      />

      <main id="main-content">
        <div
          key={reducedMotion ? undefined : activePage}
          className={!reducedMotion && hasNavigatedRef.current ? 'view-enter' : ''}
        >
          {activePage === 'home' && (
            <HomeView
              locale={locale}
              t={t}
              reducedMotion={reducedMotion}
              messages={chatMessages}
              onMessagesChange={setChatMessages}
              onNavigate={handleNavigate}
              onOpenLightbox={handleOpenLightbox}
            />
          )}

          {activePage === 'history' && (
            <HistoryView
              locale={locale}
              t={t}
              reducedMotion={reducedMotion}
              onOpenLightbox={handleOpenLightbox}
            />
          )}

          {activePage === 'spaces' && (
            <SpacesView
              locale={locale}
              t={t}
              reducedMotion={reducedMotion}
              onNavigate={handleNavigate}
              onOpenLightbox={handleOpenLightbox}
            />
          )}

          {activePage === 'gallery' && (
            <GalleryView
              locale={locale}
              t={t}
              reducedMotion={reducedMotion}
              onOpenLightbox={handleOpenLightbox}
            />
          )}

          {activePage === 'contact' && (
            <ContactView
              locale={locale}
              t={t}
              reducedMotion={reducedMotion}
              copiedField={copiedField}
              onCopy={handleCopy}
            />
          )}
        </div>

        {/* Bottom navigation strip on inner views */}
        {activePage !== 'home' && (
          <OtherSectionsNav
            activePage={activePage}
            onNavigate={handleNavigate}
            t={t}
          />
        )}
      </main>

      <Footer
        locale={locale}
        t={t}
        onNavigate={handleNavigate}
        copiedField={copiedField}
        onCopy={handleCopy}
      />

      <FloatingControls
        activePage={activePage}
        t={t}
        showScrollControls={showScrollControls}
        reducedMotion={reducedMotion}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <AssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        locale={locale}
        t={t}
        messages={chatMessages}
        onMessagesChange={setChatMessages}
      />

      {/* Screen-reader live region for copy confirmation */}
      <div className="sr-only" aria-live="polite">
        {copiedField ? t.copied : ''}
      </div>

      {lightboxState && (
        <Lightbox
          photos={lightboxState.photos}
          activeIndex={lightboxState.index}
          locale={locale}
          t={t}
          onClose={() => setLightboxState(null)}
          onSelect={(index) =>
            setLightboxState((prev) => (prev ? { ...prev, index } : null))
          }
        />
      )}
    </div>
  );
}
