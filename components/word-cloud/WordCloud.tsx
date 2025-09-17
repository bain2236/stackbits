import React from 'react';

// Define the interfaces as planned
export interface Word {
  text: string;
  weight?: number;
  tags: Array<"leadership" | "personal" | "colleague" | "engineer">;
  source?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  content: string;
  link?: string;
}

interface WordCloudProps {
  words: Word[];
  testimonials: Testimonial[];
}

const WordCloud: React.FC<WordCloudProps> = ({ words }) => {
  if (words.length === 0) {
    return <div>No words to display.</div>;
  }

  return (
    <div>
      {words.map((word) => (
        <div key={word.text}>{word.text}</div>
      ))}
    </div>
  );
};

export default WordCloud;
