export interface CasinoProfile {
  slug: string;
  name: string;
  domain: string;
  operator: string;
  permissionDate: string;
  category: string;
  territory: string;
  regulator: string;
  summary: string;
}

export const registrySource =
  'https://www.gluecksspiel-behoerde.de/de/fuer-spielende/uebersicht-erlaubter-anbieter-whitelist';

export const registryUpdated = '2 November 2026';

export const casinos: CasinoProfile[] = [
  {
    slug: 'betano',
    name: 'Betano',
    domain: 'betano.de',
    operator: 'Betkick Sportsbetting Limited',
    permissionDate: '31 May 2023',
    category: 'Virtual slot games (Virtuelle Automatenspiele)',
    territory: 'Cross-state territory (länderübergreifend)',
    regulator: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
    summary: 'The GGL whitelist records betano.de for virtual slot games. The registry entry is a regulatory fact, not an independent product rating.'
  },
  {
    slug: 'bet-at-home',
    name: 'bet-at-home',
    domain: 'bet-at-home.de',
    operator: 'Bet-at-home.com Internet Limited',
    permissionDate: '28 December 2022',
    category: 'Virtual slot games (Virtuelle Automatenspiele)',
    territory: 'Cross-state territory (länderübergreifend)',
    regulator: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
    summary: 'The GGL whitelist records bet-at-home.de for virtual slot games. Payment terms, offers and the player experience still require separate review.'
  },
  {
    slug: 'betway',
    name: 'Betway',
    domain: 'betway.de',
    operator: 'Betway Limited',
    permissionDate: '2 October 2026',
    category: 'Virtual slot games (Virtuelle Automatenspiele)',
    territory: 'Cross-state territory (länderübergreifend)',
    regulator: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
    summary: 'The GGL whitelist records betway.de for virtual slot games, with an initial permission date of 2 October 2026.'
  },
  {
    slug: 'wunderino',
    name: 'Wunderino',
    domain: 'wunderino.de',
    operator: 'Megapixel Entertainment Limited',
    permissionDate: '24 November 2022',
    category: 'Virtual slot games (Virtuelle Automatenspiele)',
    territory: 'Cross-state territory (länderübergreifend)',
    regulator: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
    summary: 'The GGL whitelist records wunderino.de for virtual slot games. This does not by itself confirm the quality or terms of the service.'
  },
  {
    slug: 'dazn-bet',
    name: 'DAZN Bet',
    domain: 'daznbet.de',
    operator: 'DZBT Operations Limited',
    permissionDate: '24 June 2025',
    category: 'Virtual slot games (Virtuelle Automatenspiele)',
    territory: 'Cross-state territory (länderübergreifend)',
    regulator: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
    summary: 'The GGL whitelist records daznbet.de for virtual slot games, separately from its sports betting permission.'
  },
  {
    slug: 'slotmagie',
    name: 'Slotmagie',
    domain: 'slotmagie.de',
    operator: 'Solis Ortus Service Limited',
    permissionDate: '24 April 2025',
    category: 'Virtual slot games (Virtuelle Automatenspiele)',
    territory: 'Cross-state territory (länderübergreifend)',
    regulator: 'Gemeinsame Glücksspielbehörde der Länder (GGL)',
    summary: 'The GGL whitelist records slotmagie.de for virtual slot games. No independent score is published at this stage.'
  }
];

export function getCasino(slug: string) {
  return casinos.find((casino) => casino.slug === slug);
}
