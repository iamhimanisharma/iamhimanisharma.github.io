// All the text and pictures of the About page live here.

export const about = {
  headlineDark: 'A curious mind,',
  headlineLight: 'exploring the many possibilities of design.',
  portrait: '/images/about/portrait.webp',
  portraitAlt: 'Himani Sharma sitting on a tree',
  skills: ['Creative Strategy,', 'Art Direction,', 'Design Thinking,', 'Ideation'],
  bio: [
    'I’m Himani, a multidisciplinary designer and Art Director interested in exploring the many possibilities of design.',
    'Over the years, I’ve worked across different disciplines, bringing together ideas, strategy and visual expression to create thoughtful and meaningful experiences.',
  ],
  processTitle: 'More than a visual',
  processSubtitle: 'Pidilite at AD Design Show',
  process: [
    {
      step: 'Discover',
      word: 'Feel',
      text: 'Understanding the brief, researching, questioning and finding opportunities.',
      image: '/images/about/process-1.webp',
    },
    {
      step: 'Conceptualise',
      word: 'Think',
      text: 'Developing ideas, building concepts and finding the right visual language.',
      image: '/images/about/process-2.webp',
    },
    {
      step: 'Create',
      word: 'Explore',
      text: 'Translating ideas into identities, objects, spaces and experiences.',
      image: '/images/about/process-3.webp',
    },
    {
      step: 'Execute',
      word: 'Experience',
      text: 'Guiding teams, collaborating with people and taking ideas through production and execution.',
      image: '/images/about/process-4.webp',
    },
  ],
  pathTitle: 'The path that made me',
  // Two columns on a computer (Study on the left, Work on the right), one list on a phone.
  // List them in time order. `col` is 'study' or 'work'; `row` says which line they sit on.
  pathLabels: { study: 'Study', work: 'Work' },
  path: [
    { col: 'study', row: 1, years: '2015\u20132019', place: 'College of Art, New Delhi', role: 'Bachelor of Fine Arts (Applied Art)' },
    { col: 'work', row: 1, years: '2017', place: 'Klove Studio', role: 'Internship' },
    { col: 'work', row: 2, years: '2017\u20132019', place: 'National Gallery of Modern Art, New Delhi', role: 'Various internships and volunteer work' },
    { col: 'work', row: 3, years: '2019', place: 'Nida Mahmood', role: 'Graphic Designer' },
    { col: 'study', row: 4, years: '2020\u20132022', place: 'Indian Institute of Technology, Guwahati', role: 'Master of Design' },
    { col: 'work', row: 5, years: '2023\u2013Present', place: 'Lemon Design', role: 'Senior Designer' },
  ],
  beyondTitle: 'Beyond Design',
  beyond: [
    { src: '/images/about/beyond-1.webp', alt: 'A bowl of dessert' },
    { src: '/images/about/beyond-2.webp', alt: 'Walking in a green field' },
    { src: '/images/about/beyond-3.webp', alt: 'A plate of food' },
  ],
};
