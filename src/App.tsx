import { useEffect } from 'react';
import { useRouter } from './lib/router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { CasePage, CasesPage, DocuTrailPage, ReportPage, ReportsPage, RequirementPage, RequirementsPage } from './pages/DocuTrail';
import { DOCUTRAIL, docutrailHashMap } from './data/portfolio';
import { AiWorkflowPage } from './pages/Other';
import { LabPage } from './pages/Lab';
import { CaseStudyPage, Redirect } from './pages/CaseStudy';
import { href } from './lib/router';
import { WorkPage } from './pages/Work';
import { ContactPage } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { pageMeta, type DetailName } from './lib/meta';
import { findCase, findRequirement } from './data/docutrail';

const detailName: DetailName = (kind, id) => (kind === 'case' ? findCase(id)?.title : findRequirement(id)?.text);

function resolve(segments: string[], lang: 'en' | 'ar') {
  const [a, b, c, d] = segments;
  if (segments.length > 4) return <NotFound />;
  if (!a) return <Home />;
  if (a === 'work' && !b) return <WorkPage />;
  // DocuTrail under the QA Lab (Phase 06B, IA §8).
  if (a === 'lab' && b === 'docutrail') {
    if (!c) return <DocuTrailPage />;
    if (c === 'cases') return d ? <CasePage id={d} /> : <CasesPage />;
    if (c === 'requirements') return d ? <RequirementPage id={d} /> : <RequirementsPage />;
    if (c === 'reports') return d ? <ReportPage id={d} /> : <ReportsPage />;
  }
  // Old DocuTrail URLs: /work/docutrail/… → /lab/docutrail/…; old one-page anchors go to their pages.
  if (a === 'work' && b === 'docutrail' && (!c || (['cases', 'requirements', 'reports'].includes(c) && d)))
    return <Redirect to={href(lang, [DOCUTRAIL, c, d].filter(Boolean).join('/'))} hashMap={c ? undefined : docutrailHashMap} />;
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

  useEffect(() => {
    const root = document.documentElement;
    root.lang = route.lang;
    root.dir = route.lang === 'ar' ? 'rtl' : 'ltr';
    const meta = pageMeta(route.lang, route.path, detailName);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.canonical);
  }, [route.lang, route.path]);

  return <Layout>{resolve(route.segments, route.lang)}</Layout>;
}
