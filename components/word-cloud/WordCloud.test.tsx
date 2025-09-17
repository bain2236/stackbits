import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import WordCloud from './WordCloud'; // This component doesn't exist yet

describe('WordCloud', () => {
  it('should render a message when there are no words', () => {
    render(<WordCloud words={[]} testimonials={[]} />);
    expect(screen.getByText('No words to display.')).toBeInTheDocument();
  });

  it('should render the words when data is provided', () => {
    const mockWords = [
      { text: 'Team Player', tags: ['colleague'] },
      { text: 'Leadership', tags: ['leadership'] },
      { text: 'Fast Learner', tags: ['personal'] },
    ];
    render(<WordCloud words={mockWords} testimonials={[]} />);

    expect(screen.getByText('Team Player')).toBeInTheDocument();
    expect(screen.getByText('Leadership')).toBeInTheDocument();
    expect(screen.getByText('Fast Learner')).toBeInTheDocument();
  });
});
