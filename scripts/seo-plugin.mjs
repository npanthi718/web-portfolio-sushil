import {
    aboutData,
    additionalExperienceData,
    achievementsData,
    categorizedSkillsData,
    copyrightsData,
    coursesData,
    educationData,
    experienceData,
    heroData,
    projectsData,
    researchpapersData,
} from '../src/data/portfolioData.js';
import { faqData, siteData } from '../src/data/seoData.js';

const url = (path = '') => new URL(path, siteData.url).href;
const personId = url('#person');

const escapeHtml = (value) =>
    String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

const link = (href, label) => `<a href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const section = (title, body) => `<section><h2>${escapeHtml(title)}</h2>${body}</section>`;

const structuredData = () => ({
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebSite',
            '@id': url('#website'),
            url: siteData.url,
            name: siteData.name,
            inLanguage: 'en',
            publisher: { '@id': personId },
        },
        {
            '@type': 'ProfilePage',
            '@id': url('#profilepage'),
            url: siteData.url,
            name: siteData.title,
            description: siteData.description,
            inLanguage: 'en',
            isPartOf: { '@id': url('#website') },
            mainEntity: { '@id': personId },
        },
        {
            '@type': 'Person',
            '@id': personId,
            name: siteData.name,
            alternateName: siteData.alternateNames,
            url: siteData.url,
            image: url('sushil-panthi.jpg'),
            description: siteData.description,
            jobTitle: siteData.jobTitle,
            email: `mailto:${siteData.email}`,
            address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
            worksFor: [{ '@id': siteData.company.id }, { '@id': siteData.academy.id }],
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'Sandip University' },
            affiliation: { '@type': 'CollegeOrUniversity', name: 'Magadh University' },
            knowsAbout: [
                'MERN Stack',
                'Full Stack Development',
                'Agentic AI',
                'LangChain',
                'LangGraph',
                'FastAPI',
                'Power BI',
                'Data Analytics',
            ],
            sameAs: siteData.sameAs,
        },
        {
            '@type': 'Organization',
            '@id': siteData.company.id,
            name: siteData.company.name,
            url: siteData.company.url,
            foundingDate: siteData.himnovaFoundingDate,
            founder: { '@id': personId },
            subOrganization: { '@id': siteData.academy.id },
        },
        {
            '@type': 'EducationalOrganization',
            '@id': siteData.academy.id,
            name: siteData.academy.name,
            url: siteData.academy.url,
            foundingDate: siteData.himnovaFoundingDate,
            founder: { '@id': personId },
            parentOrganization: { '@id': siteData.company.id },
        },
        ...researchpapersData
            .filter((paper) => paper.paperLink)
            .map((paper) => ({
                '@type': 'ScholarlyArticle',
                '@id': `${paper.paperLink}#article`,
                headline: paper.title.trim(),
                url: paper.paperLink,
                contributor: { '@id': personId },
            })),
        {
            '@type': 'FAQPage',
            '@id': url('#faqpage'),
            mainEntity: faqData.map(({ question, answer }) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
        },
    ],
});

const headTags = () => {
    const title = escapeHtml(siteData.title);
    const description = escapeHtml(siteData.description);
    const image = url('og-image.jpg');
    // Escape "<" so text in the data can never close the script tag.
    const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c');

    return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${siteData.url}" />
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content="${siteData.name}" />
    <meta property="og:url" content="${siteData.url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${title}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${jsonLd}</script>`;
};

const experienceHtml = (items) =>
    items
        .map(
            (item) =>
                `<article><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(
                    [item.company, item.date, item.location].filter(Boolean).join(' | ')
                )}</p>${item.links ? `<p>${item.links.map((l) => link(l.href, l.label)).join(' | ')}</p>` : ''}${list(
                    item.description.map(escapeHtml)
                )}</article>`
        )
        .join('');

// The same content the React app shows, as plain HTML. React replaces it on
// load; crawlers and AI assistants that do not run JavaScript read this copy.
const staticHtml = () =>
    `<main class="static-content"><h1>${escapeHtml(siteData.name)}</h1>` +
    `<p>${escapeHtml(heroData.roles.join(' | '))}</p>` +
    `<p>${escapeHtml(heroData.overview)}</p>` +
    section(
        'About Me',
        aboutData.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('') +
            list(
                aboutData.contact.map(
                    (c) => `${escapeHtml(c.label)}: ${c.href ? link(c.href, c.value) : escapeHtml(c.value)}`
                )
            )
    ) +
    section(
        'Skills',
        Object.entries(categorizedSkillsData)
            .map(([name, skills]) => `<h3>${escapeHtml(name)}</h3><p>${escapeHtml(skills.map((s) => s.name).join(', '))}</p>`)
            .join('')
    ) +
    section(
        'Projects',
        projectsData
            .map(
                (p) =>
                    `<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.technologies.join(', '))}</p>${list(
                        p.keyContributions.map(escapeHtml)
                    )}<p>${[p.liveLink && link(p.liveLink, 'Live Demo'), p.githubLink && link(p.githubLink, 'Source Code')]
                        .filter(Boolean)
                        .join(' | ')}</p></article>`
            )
            .join('')
    ) +
    section('Experience', experienceHtml(experienceData)) +
    section('Additional Experience', experienceHtml(additionalExperienceData)) +
    section(
        'Education',
        list(
            educationData.map((e) =>
                escapeHtml([e.degree, e.institution, e.dates, e.cgpa && `CGPA: ${e.cgpa}`].filter(Boolean).join(' | '))
            )
        )
    ) +
    section('Courses', list(coursesData.map((c) => escapeHtml([c.name, c.institution, c.date].join(' | '))))) +
    section('Achievements', experienceHtml(achievementsData)) +
    section(
        'Research Papers',
        researchpapersData
            .map(
                (p) =>
                    `<article><h3>${escapeHtml(p.title.trim())}</h3><p>${escapeHtml(
                        [p.organizer, p.institution, p.date].join(' | ')
                    )}</p>${list(p.description.map(escapeHtml))}${
                        p.paperLink ? `<p>${link(p.paperLink, 'View Live Paper')}</p>` : ''
                    }</article>`
            )
            .join('')
    ) +
    section('Copyright', experienceHtml(copyrightsData)) +
    section(
        'FAQ',
        faqData.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('')
    ) +
    '</main>';

const sitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteData.url}</loc>
    <image:image>
      <image:loc>${url('sushil-panthi.jpg')}</image:loc>
    </image:image>
  </url>
</urlset>
`;

const robotsTxt = () => `# All search engines and AI assistants are welcome.
User-agent: *
Allow: /

Sitemap: ${url('sitemap.xml')}
`;

const llmsTxt = () => `# ${siteData.name}

> ${siteData.description}

${aboutData.paragraphs[0]}

## Key links

- [Official website](${siteData.url}): Profile, projects, experience, education and research
- [${siteData.company.name}](${siteData.company.url}): IT and software development company founded by ${siteData.name}
- [${siteData.academy.name}](${siteData.academy.url}): Training wing of Himnova Technologies
${siteData.sameAs.map((profile) => `- [${new URL(profile).hostname.replace('www.', '')}](${profile})`).join('\n')}

## Experience

${experienceData.map((e) => `- ${e.title}, ${e.company} (${e.date})`).join('\n')}

## Education

${educationData.map((e) => `- ${e.degree}, ${e.institution} (${e.dates})`).join('\n')}

## Projects

${projectsData
    .map((p) => {
        const projectUrl = p.liveLink || p.githubLink;
        return `- ${projectUrl ? `[${p.title}](${projectUrl})` : p.title}: ${p.keyContributions[0]}`;
    })
    .join('\n')}

## Frequently asked questions

${faqData.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}
`;

export default function seoPlugin() {
    return {
        name: 'portfolio-seo',
        // Function replacements keep any "$" in the content literal.
        transformIndexHtml: (html) =>
            html.replace('<!--seo-head-->', () => headTags()).replace('<!--seo-content-->', () => staticHtml()),
        generateBundle() {
            const files = { 'sitemap.xml': sitemapXml(), 'robots.txt': robotsTxt(), 'llms.txt': llmsTxt() };
            for (const [fileName, source] of Object.entries(files)) {
                this.emitFile({ type: 'asset', fileName, source });
            }
        },
    };
}
