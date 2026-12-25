export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  idealFor: string;
  highlightBadge?: string;
  iconName: 'code' | 'server' | 'globe' | 'layout-grid' | 'shield-check' | 'zap';
}

export interface FAQItem {
  question: string;
  answer: string;
}
