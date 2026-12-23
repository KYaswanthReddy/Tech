export const seedPosts = [
  {
    title: 'Shipping TechLog with the MERN Stack',
    summary:
      'Kicking off my personal changelog for web engineering, AI experiments, cloud setups, and open-source discoveries.',
    content:
      'I built TechLog as a fast, distraction-free homepage where I can publish short engineering notes and longer breakdowns whenever I ship something interesting.\n\nThe backend runs on Node.js, Express, and Mongoose with a clean REST API, paired with a React + Vite frontend styled for quick reading. When a MongoDB URI is connected, everything persists in MongoDB; locally, it seamlessly falls back to a JSON file store so you can boot it in seconds.',
    category: 'Web Dev',
    tags: ['MERN', 'React', 'Node.js', 'Express'],
    author: 'K Yaswanth Reddy',
    link: 'https://github.com/KYaswanthReddy/Tech',
    featured: true,
    likes: 24,
    readTime: '2 min read',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  },
  {
    title: 'Faster API Latency with Lightweight Query Projection',
    summary:
      'How trimming unused fields and adding targeted MongoDB indexes cut our feed endpoint response time by more than half.',
    content:
      'When feed endpoints grow, the easiest performance win is often returning only what the card list needs. Adding compound indexes on createdAt and category keeps filtering snappy as post counts scale.\n\nCombining lean queries with proper pagination prevents unnecessary memory allocation on the Express server and keeps mobile clients fast even on shaky connections.',
    category: 'Cloud',
    tags: ['MongoDB', 'Performance', 'API'],
    author: 'K Yaswanth Reddy',
    link: '',
    featured: false,
    likes: 18,
    readTime: '3 min read',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  },
  {
    title: 'Practical Prompting Patterns for Coding Agents',
    summary:
      'Lessons from pairing with AI tools on real repositories: narrow scope, explicit verification steps, and clean PR boundaries.',
    content:
      'The biggest difference between messy AI-generated diffs and merge-ready PRs comes down to framing. Give clear acceptance criteria, split independent changes into focused branches, and always run a quick build or smoke test before shipping.\n\nKeeping commits atomic makes code review straightforward and preserves a readable git history for future debugging.',
    category: 'AI & ML',
    tags: ['AI', 'Workflow', 'Git'],
    author: 'K Yaswanth Reddy',
    link: '',
    featured: true,
    likes: 31,
    readTime: '4 min read',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 52).toISOString(),
  },
  {
    title: 'Why I Keep Vite Configs Minimal',
    summary:
      'Using dev-server proxies for /api requests removes CORS headaches during local full-stack development.',
    content:
      'A 10-line Vite proxy forwarding /api to localhost:5000 lets the React frontend use clean relative paths in both development and production builds.\n\nNo hardcoded URLs, fewer environment variables to juggle, and faster onboarding when cloning the repo on a new machine.',
    category: 'Tools',
    tags: ['Vite', 'DX', 'JavaScript'],
    author: 'K Yaswanth Reddy',
    link: '',
    featured: false,
    likes: 12,
    readTime: '2 min read',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 80).toISOString(),
  },
  {
    title: 'Open-Source Notes: Writing READMEs People Actually Read',
    summary:
      'Lead with what the project does, a three-command quickstart, and the API surface — save deep theory for the end.',
    content:
      'Most developers decide within 20 seconds whether to keep exploring a repository. Clear architecture summaries, copy-pasteable install commands, and documented environment variables go a long way.\n\nPair that with clean pull request titles and descriptive commit messages so contributors immediately understand how the project evolves.',
    category: 'Open Source',
    tags: ['Docs', 'GitHub', 'Community'],
    author: 'K Yaswanth Reddy',
    link: '',
    featured: false,
    likes: 15,
    readTime: '2 min read',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 110).toISOString(),
  },
];
