import WordCloud, { Word, Testimonial } from '@/components/word-cloud/WordCloud';
import { Document } from '../main';

const mockWords: Word[] = [
  { text: 'Collaboration', tags: ['colleague'], weight: 8, source: 'testimonial-1' },
  { text: 'Mentoring', tags: ['leadership', 'personal'], weight: 9, source: 'testimonial-2' },
  { text: 'Innovative', tags: ['engineer'], weight: 7, source: 'testimonial-3' },
  { text: 'Proactive', tags: ['personal'], weight: 8, source: 'testimonial-1' },
  { text: 'Ship on time', tags: ['leadership'], weight: 9, source: 'testimonial-2' },
];

const mockTestimonials: Testimonial[] = [
    { id: 'testimonial-1', author: 'Jane Doe', role: 'Software Engineer', content: 'Highly proactive and a great collaborator.' },
    { id: 'testimonial-2', author: 'John Smith', role: 'Engineering Manager', content: 'Excellent leadership and mentoring skills. Always delivers on time.' },
    { id: 'testimonial-3', author: 'Alice Johnson', role: 'Lead Engineer', content: 'Brings innovative solutions to complex problems.' },
];


export const wordCloudPreview = <WordCloud words={mockWords} testimonials={mockTestimonials} />;

export const wordCloud: Document = {
  content: {
    sections: [
      {
        sectionType: 'heading',
        heading: 'Word Cloud',
        description: 'A dynamic, interactive word cloud visualization using a Voronoi diagram.',
      },
      {
        sectionType: 'preview',
        preview: wordCloudPreview,
      },
      {
        sectionType: 'code',
        code: `
import WordCloud from '@/components/word-cloud/WordCloud';

const mockWords = [
  { text: 'Collaboration', tags: ['colleague'], weight: 8, source: 'testimonial-1' },
  { text: 'Mentoring', tags: ['leadership', 'personal'], weight: 9, source: 'testimonial-2' },
  // ... more words
];
        
const mockTestimonials = [
    { id: 'testimonial-1', author: 'Jane Doe', role: 'Software Engineer', content: '...' },
    { id: 'testimonial-2', author: 'John Smith', role: 'Engineering Manager', content: '...' },
    // ... more testimonials
];

<WordCloud words={mockWords} testimonials={mockTestimonials} />
`,
      },
    ],
  },
  sideBar: {
    group: 'Components',
    name: 'Word Cloud',
    order: 1,
  },
};
