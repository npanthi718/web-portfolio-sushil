// Single source of truth for the public URL and search metadata.
// Used by the site itself and, at build time, by scripts/seo-plugin.mjs.
export const siteData = {
    url: 'https://www.sushilpanthi.com.np/',
    name: 'Sushil Panthi',
    alternateNames: ['सुशील पन्थी'],
    title: 'Sushil Panthi | Founder, Himnova Technologies | AI Developer',
    description:
        'Official website of Sushil Panthi, Founder and Chief Architect of Himnova Technologies and Himnova Academy, full stack and AI developer in Kathmandu, Nepal.',
    jobTitle: 'Founder, Chairman, Executive Director & Chief Architect',
    email: 'npanthi718@gmail.com',
    // Himnova Technologies was established on 3 November 2026.
    himnovaFoundingDate: '2026-11-03',
    sameAs: ['https://www.linkedin.com/in/sushilpanthi/', 'https://github.com/npanthi718'],
    company: {
        // The @id values match the structured data on the Himnova websites, so
        // search engines can connect all three sites to the same entities.
        id: 'https://www.himnovatech.com/#organization',
        name: 'Himnova Technologies Private Limited',
        url: 'https://www.himnovatech.com/',
    },
    academy: {
        id: 'https://academy.himnovatech.com/#organization',
        name: 'Himnova Academy',
        url: 'https://academy.himnovatech.com/',
    },
};

export const faqData = [
    {
        question: 'Who is Sushil Panthi?',
        answer:
            'Sushil Panthi is the Founder, Chairman, Executive Director and Chief Architect of Himnova Technologies Private Limited and the founder of Himnova Academy in Kathmandu, Nepal. Sushil is also a full stack (MERN) and Agentic AI developer.',
    },
    {
        question: 'What are Himnova Technologies and Himnova Academy?',
        answer:
            'Himnova Technologies is an IT and software development company founded by Sushil Panthi on 3 November 2026 and based at Dillibazar-30, Kathmandu, Nepal (www.himnovatech.com). Himnova Academy is its training wing for AI, automation, digital marketing and tech skills (academy.himnovatech.com).',
    },
    {
        question: 'What does Sushil Panthi specialize in?',
        answer:
            'Sushil Panthi specializes in MERN stack web applications, API-first backends with Node.js and FastAPI, Agentic AI workflows with LangChain and LangGraph, and data analytics with Power BI.',
    },
    {
        question: 'What is Sushil Panthi’s education?',
        answer:
            'Sushil Panthi holds a Bachelor of Computer Applications (BCA) from Sandip University with a CGPA of 8.6/10 and is pursuing a Master of Computer Applications (MCA, 2026-28) at Magadh University, Bodh Gaya.',
    },
    {
        question: 'What research has Sushil Panthi done?',
        answer:
            'Sushil Panthi has presented four research papers at international conferences on machine learning, blockchain and 6G, AR/VR animation and financial fraud detection. One is published on IEEE Xplore, three are in press, and one received a Best Paper Award at ICETDA 2025.',
    },
    {
        question: 'How can I contact Sushil Panthi for a business proposal or collaboration?',
        answer:
            'Use the contact form on this website and choose the closest option, such as Business Proposal / Partnership or Collaboration. You can also email npanthi718@gmail.com or connect on LinkedIn at linkedin.com/in/sushilpanthi.',
    },
];
