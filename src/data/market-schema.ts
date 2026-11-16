export type MarketLocale = 'en' | 'de';

export interface MarketCategory {
  id: string;
  label: Record<MarketLocale, string>;
}

export interface MarketSourceLink {
  label: string;
  url: string;
}

export interface MarketDomainRecord {
  domain: string;
  statusLabel: Record<MarketLocale, string>;
  categories: string[];
  note?: Record<MarketLocale, string>;
  sourceUrl?: string;
  operator?: string;
}

export interface MarketActivityRecord {
  label: Record<MarketLocale, string>;
  statusLabel: Record<MarketLocale, string>;
  categories: string[];
  sourceUrl?: string;
}

export interface MarketEntry {
  slug: string;
  name: string;
  reviewedDomain: string;
  exactDomainStatus: 'listed' | 'related-domain-only' | 'not-listed';
  operator: string | null;
  operators?: string[];
  accountNumber: string | null;
  licenceStatusLabel: Record<MarketLocale, string> | null;
  domains: MarketDomainRecord[];
  activities: MarketActivityRecord[];
  note: Record<MarketLocale, string>;
  sources: MarketSourceLink[];
}

export interface MarketSnapshot {
  key: string;
  territory: Record<MarketLocale, string>;
  title: Record<MarketLocale, string>;
  description: Record<MarketLocale, string>;
  eyebrow: Record<MarketLocale, string>;
  headingFirst: Record<MarketLocale, string>;
  headingSecond: Record<MarketLocale, string>;
  lede: Record<MarketLocale, string>;
  authority: string;
  authorityShort: string;
  registerName: string;
  sourceUrl: string;
  sourceLastUpdated: string;
  checkedOn: string;
  nextReview: string;
  categories: MarketCategory[];
  scopeNote: Record<MarketLocale, string>;
  sourceLimitations: Record<MarketLocale, string>;
  refreshNote: Record<MarketLocale, string>;
  entries: MarketEntry[];
}
