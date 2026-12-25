import { describe, expect, it } from 'vitest';
import { cn, getWhatsAppLink } from './helpers';

describe('helpers', () => {
  it('combines class names and resolves Tailwind conflicts', () => {
    expect(cn('px-2', 'px-4', { hidden: false })).toBe('px-4');
  });

  it('encodes WhatsApp messages', () => {
    const link = getWhatsAppLink('Olá, mundo!');
    expect(link).toContain('https://wa.me/');
    expect(link).toContain('Ol%C3%A1%2C%20mundo!');
  });
});
