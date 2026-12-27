/**
 * Structured data (schema.org) for each page, and llms.txt. Pure data, used by scripts/postbuild.mjs.
 * Every value is already on the site: nothing here is a new claim.
 */
import { aiWorkflow, caseStudyPath, certificates, contact, futureProjects, pages, site, skillGroups, stories, type Lang } from '../data/portfolio.ts';
import { canonicalFor, pageMeta } from './meta.ts';

const PERSON = `${site.url}/#person`;
const WEBSITE = `${site.url}/#website`;
const istqb = certificates.find((c) => c.id === 'istqb')!;
const profile = (id: string) => contact.links.find((x) => x.id === id)!.href;
const core = skillGroups.find((g) => g.id === 'core')!;

function person(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': PERSON,
    name: site.name[lang],
    alternateName: site.alsoWritten.filter((n) => n !== site.name[lang]),
    jobTitle: site.role[lang],
    description: site.summary[lang],
    url: canonicalFor(lang, ''),
    address: { '@type': 'PostalAddress', addressLocality: lang === 'ar' ? 'عمّان' : 'Amman', addressCountry: 'JO' },
    knowsLanguage: ['ar', 'en'],
    knowsAbout: core.items.map((x) => x[lang]),
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: istqb.title[lang],
      credentialCategory: 'certificate',
      recognizedBy: { '@type': 'Organization', name: 'ISTQB' },
    },
    sameAs: ['github', 'linkedin'].map(profile),
  };
}

/** Where the page sits: Home, its section, the page. */
function crumbs(lang: Lang, path: string) {
  const trail = [{ name: site.name[lang], path: '' }];
  const [section, page] = path.split('/');
  if (section === 'work' || section === 'lab' || section === 'contact') trail.push({ name: pages[section].title[lang], path: section });
  if (section === 'work' && page) trail.push({ name: stories.find((s) => s.slug === page)!.title[lang], path });
  if (section === 'lab' && page) trail.push({ name: aiWorkflow.title[lang], path });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: canonicalFor(lang, x.path) })),
  };
}

export function schemaFor(lang: Lang, path: string) {
  const { title, description, canonical } = pageMeta(lang, path);
  const story = stories.find((s) => caseStudyPath(s.slug) === path);
  const page = { '@id': `${canonical}#page`, url: canonical, name: title, description, inLanguage: lang, isPartOf: { '@id': WEBSITE } };
  const about = { '@id': PERSON };

  let main: object = { '@type': 'WebPage', ...page, about };
  if (path === '') main = { '@type': 'ProfilePage', ...page, mainEntity: about };
  else if (path === 'contact') main = { '@type': 'ContactPage', ...page, about };
  else if (path === 'work')
    main = {
      '@type': 'CollectionPage',
      ...page,
      about,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: stories.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title[lang], url: canonicalFor(lang, caseStudyPath(s.slug)) })),
      },
    };
  else if (path === 'lab')
    main = {
      '@type': 'CollectionPage',
      ...page,
      about,
      hasPart: futureProjects.map((p) => ({ '@type': 'CreativeWork', name: p.title[lang], description: p.summary[lang], url: p.href, keywords: p.tools.join(', '), author: about })),
    };
  else if (story)
    main = {
      '@type': 'Article',
      ...page,
      headline: story.title[lang],
      articleSection: pages.work.title[lang],
      about: story.area[lang],
      image: `${site.url}/og-image.png`,
      author: { '@type': 'Person', '@id': PERSON, name: site.name[lang], url: canonicalFor(lang, '') },
      mainEntityOfPage: canonical,
    };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': WEBSITE, url: `${site.url}/`, name: site.name[lang], inLanguage: ['en', 'ar'], publisher: about },
      person(lang),
      main,
      ...(path ? [crumbs(lang, path)] : []),
    ],
  };
}

/** llms.txt (llmstxt.org): a short map of the site for AI assistants. Google does not use it. */
export function llmsTxt() {
  const link = (name: string, path: string, note: string) => `- [${name}](${canonicalFor('en', path)}): ${note}`;
  return `# ${site.name.en}

> ${site.summary.en}

- Role: ${site.role.en}
- Location: ${site.location.en}
- Certificate: ${istqb.title.en}, ${istqb.date.en}
- Works in Arabic and English

The case studies are real and anonymized. The fixes were made by the developers. The QA Lab is personal practice, not employer work.

## Pages

${link('Home', '', site.description.en)}
${link(pages.work.title.en, 'work', pages.work.description.en)}
${link(pages.lab.title.en, 'lab', pages.lab.description.en)}
${link(aiWorkflow.title.en, 'lab/ai-workflow', aiWorkflow.intro.en)}
${link(pages.contact.title.en, 'contact', pages.contact.description.en)}

## Case studies

${stories.map((s) => link(s.title.en, caseStudyPath(s.slug), `${s.summary.problem.en} ${s.result.en}.`)).join('\n')}

## Code

${futureProjects.map((p) => `- [${p.title.en}](${p.href}): ${p.summary.en}`).join('\n')}

## Optional

- [Arabic version](${canonicalFor('ar', '')}): the same pages in Arabic
- [CV (PDF)](${site.url}/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf)
- [LinkedIn](${profile('linkedin')})
`;
}
