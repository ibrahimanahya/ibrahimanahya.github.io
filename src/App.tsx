import { useEffect } from 'react';
import { useRouter } from './lib/router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { AiWorkflowPage } from './pages/Other';
import { LabPage } from './pages/Lab';
import { CaseStudyPage, Redirect } from './pages/CaseStudy';
import { href } from './lib/router';
import { WorkPage } from './pages/Work';
import { ContactPage } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { pageMeta } from './lib/meta';

function resolve(segments: string[], lang: 'en' | 'ar') {
  const [a, b, c] = segments;
  if (segments.length > 4) return <NotFound />;
  if (!a) return <Home />;
  if (a === 'work' && !b) return <WorkPage />;
  // The fictional DocuTrail project was removed (V3-R-13): every old DocuTrail URL goes to the QA Lab.
  if ((a === 'lab' || a === 'work') && b === 'docutrail') return <Redirect to={href(lang, 'lab')} />;
  if (a === 'work' && b && b !== 'docutrail' && !c) return <CaseStudyPage slug={b} />;
  // Old case study URLs (IA §8): /stories/<slug>/ → /work/<slug>/.
  if (a === 'stories' && b && !c) return <Redirect to={href(lang, `work/${b}`)} />;
  if (a === 'lab' && !b) return <LabPage />;
  if (a === 'lab' && b === 'ai-workflow' && !c) return <AiWorkflowPage />;
  // Old AI workflow URL (IA §8): /ai-workflow/ → /lab/ai-workflow/.
  if (a === 'ai-workflow' && !b) return <Redirect to={href(lang, 'lab/ai-workflow')} />;
  // Portfolio 3.0 (V3-D-006): /about/ retires; the home page is the About experience.
  if (a === 'about' && !b) return <Redirect to={href(lang, '')} hash="about" />;
  if (a === 'contact' && !b) return <ContactPage />;
  return <NotFound />;
}

export function App() {
  const { route } = useRouter();

  // Until the app runs, a page written at build time shows the light drawing (see .pay-iso in v4.css).
  useEffect(() => document.getElementById('root')?.setAttribute('data-live', ''), []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = route.lang;
    root.dir = route.lang === 'ar' ? 'rtl' : 'ltr';
    const meta = pageMeta(route.lang, route.path);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.canonical);
  }, [route.lang, route.path]);

  return <Layout>{resolve(route.segments, route.lang)}</Layout>;
}
