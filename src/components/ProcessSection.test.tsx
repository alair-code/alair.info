import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProcessSection } from './ProcessSection';

describe('ProcessSection', () => {
  it('renders the process heading and all stages', () => {
    render(<ProcessSection />);

    expect(screen.getByRole('heading', { name: 'Como trabalho', level: 2 })).toBeInTheDocument();
    for (const stage of ['Entendimento', 'Planejamento', 'Desenvolvimento', 'Entrega']) {
      expect(screen.getByRole('heading', { name: stage, level: 3 })).toBeInTheDocument();
    }
  });
});
