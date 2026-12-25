import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FaqSection } from './FaqSection';

describe('FaqSection', () => {
  it('toggles FAQ answers', () => {
    render(<FaqSection />);

    const firstQuestion = screen.getAllByRole('button')[0];
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(firstQuestion);
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(firstQuestion);
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
  });
});
