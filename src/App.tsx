import { useEffect } from 'react';
import { useRouter } from './lib/router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { CasePage, DocuTrailPage, ReportPage, RequirementPage } from './pages/DocuTrail';
import { AiWorkflowPage } from './pages/Other';
import { LabPage } from './pages/Lab';
import { CaseStudyPage, Redirect } from './pages/CaseStudy';
import { href } from './lib/router';
import { AboutPage } from './pages/About';
import { WorkPage } from './pages/Work';
import { ContactPage } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { pageMeta } from './lib/meta';

function resolve(segments: string[], lang: 'en' | 'ar') {
  const [a, b, c, d] = segments;
  if (!a) return <Home />;
  if (a === 'work' && !b) return <WorkPage />;
  if (a === 'work' && b === 'docutrail' && !c) return <DocuTrailPage />;
  if (a === 'work' && b === 'docutrail' && c === 'cases' && d) return <CasePage id={d} />;
  if (a === 'work' && b === 'docutrail' && c === 'requirements' && d) return <RequirementPage id={d} />;
  if (a === 'work' && b === 'docutrail' && c === 'reports' && d) return <ReportPage id={d} />;
  if (a === 'work' && b && b !== 'docutrail' && !c) return <CaseStudyPage slug={b} />;
  // Old case study URLs (IA §8): /stories/<slug>/ → /work/<slug>/.
  if (a === 'stories' && b && !c) return <Redirect to={href(lang, `work/${b}`)} />;
  if (a === 'lab' && !b) return <LabPage />;
  if (a === 'lab' && b === 'ai-workflow' && !c) return <AiWorkflowPage />;
  // Old AI workflow URL (IA §8): /ai-workflow/ → /lab/ai-workflow/.
  if (a === 'ai-workflow' && !b) return <Redirect to={href(lang, 'lab/ai-workflow')} />;
  if (a === 'about' && !b) return <AboutPage />;
  if (a === 'contact' && !b) return <ContactPage />;
  return <NotFound />;
}

export function App() {
  const { route } = useRouter();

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
