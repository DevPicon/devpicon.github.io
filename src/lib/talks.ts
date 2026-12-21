import archive from '@/data/talks.json';
import resourceCatalog from '@/data/talk-resources.json';
import type { Locale } from '@/i18n';

export const talkTopics = ['android', 'kotlin', 'compose', 'ios', 'swift', 'rust', 'ai', 'ux-ui', 'engineering'] as const;
export type TalkTopic = typeof talkTopics[number];
export const maxTopicsPerTalk = 5;

export interface TalkAppearance {
  groupId?: string;
  id: string;
  topics: TalkTopic[];
  title: string;
  titleLanguage: 'es' | 'en' | 'pt';
  language: 'es' | 'en' | 'pt';
  date: string;
  event: string;
  eventTranslations?: Partial<Record<Locale, string>>;
  location?: string;
  mode?: 'virtual' | 'inPerson';
  links: { slides?: string; video?: string; session?: string; code?: string };
  relatedResourceIds?: string[];
  provenance: { sources: string[]; note: string };
}

export interface TalkResource {
  id: string;
  title: string;
  titleLanguage: 'es' | 'en' | 'pt';
  language: 'es' | 'en' | 'pt';
  kind: 'video' | 'series';
  url: string;
  provenance: { source: string; note: string };
}

export const talkResources = resourceCatalog as TalkResource[];

export function relatedResourcesFor(talk: TalkAppearance): TalkResource[] {
  return (talk.relatedResourceIds || [])
    .map((id) => talkResources.find((resource) => resource.id === id))
    .filter((resource): resource is TalkResource => resource !== undefined);
}

export function sortTalks(appearances: readonly TalkAppearance[]): TalkAppearance[] {
  // Missing month/day remain unknown; padding is used only for a stable sort.
  const key = (date: string): string => {
    const [year, month = '00', day = '00'] = date.split('-');
    return `${year}-${month}-${day}`;
  };
  return [...appearances].sort((a, b) => key(b.date).localeCompare(key(a.date)) || a.id.localeCompare(b.id));
}

export const talks = sortTalks(archive as TalkAppearance[]);
export const talkYears = Array.from(new Set(talks.map((talk) => talk.date.slice(0, 4))));

export function talkGroupsForMonth(month: string, appearances: readonly TalkAppearance[] = talks): TalkAppearance[][] {
  const groups = new Map<string, TalkAppearance[]>();
  for (const talk of appearances.filter((appearance) => appearance.date.slice(0, 7) === month)) {
    const key = talk.groupId ?? talk.id;
    const group = groups.get(key);
    if (group) group.push(talk);
    else groups.set(key, [talk]);
  }
  return Array.from(groups.values());
}

export { displayDate as talkDate } from './display-date';

export function talksUrl(locale: Locale): string {
  return `https://picon.dev/${locale}/talks/`;
}

export const talkLabels = {
  es: {
    topics: 'Explorar por tema',
    topicTags: 'Temas',
    allTopics: 'Todos',
    topicNames: { android: 'Android', kotlin: 'Kotlin', compose: 'Compose', ios: 'iOS', swift: 'Swift', rust: 'Rust', ai: 'IA', 'ux-ui': 'UX/UI', engineering: 'Ingeniería de software' },
    title: 'Charlas y Talleres',
    description: 'Charlas y talleres sobre desarrollo móvil, Kotlin, ingeniería y comunidad. De lo más reciente a los primeros encuentros.',
    years: 'Explorar por año',
    language: 'Idioma del material',
    languages: { es: 'Español', en: 'Inglés', pt: 'Portugués' },
    modes: { virtual: 'Virtual', inPerson: 'Presencial' },
    links: { slides: 'Slides', video: 'Grabación', session: 'Sesión', code: 'Código' },
    profiles: 'Más sobre mis charlas',
    speakerProfile: 'Perfil de speaker',
    practice: 'Practica este tema',
    resourceKinds: { video: 'Video', series: 'Serie' },
  },
  pt: {
    topics: 'Explorar por tema',
    topicTags: 'Temas',
    allTopics: 'Todos',
    topicNames: { android: 'Android', kotlin: 'Kotlin', compose: 'Compose', ios: 'iOS', swift: 'Swift', rust: 'Rust', ai: 'IA', 'ux-ui': 'UX/UI', engineering: 'Engenharia de software' },
    title: 'Palestras e oficinas',
    description: 'Palestras e oficinas sobre desenvolvimento móvel, Kotlin, engenharia e comunidade, das mais recentes aos primeiros encontros.',
    years: 'Explorar por ano', language: 'Idioma do material',
    languages: { es: 'Espanhol', en: 'Inglês', pt: 'Português' },
    modes: { virtual: 'Online', inPerson: 'Presencial' },
    links: { slides: 'Slides', video: 'Gravação', session: 'Sessão', code: 'Código' },
    profiles: 'Mais sobre minhas palestras', speakerProfile: 'Perfil de palestrante',
    practice: 'Pratique este tema', resourceKinds: { video: 'Vídeo', series: 'Série' },
  },
  en: {
    topics: 'Browse by topic',
    topicTags: 'Topics',
    allTopics: 'All',
    topicNames: { android: 'Android', kotlin: 'Kotlin', compose: 'Compose', ios: 'iOS', swift: 'Swift', rust: 'Rust', ai: 'AI', 'ux-ui': 'UX/UI', engineering: 'Software Engineering' },
    title: 'Talks and Workshops',
    description: 'Talks and workshops on mobile development, Kotlin, engineering and community. From recent sessions to the first meetups.',
    years: 'Browse by year',
    language: 'Material language',
    languages: { es: 'Spanish', en: 'English', pt: 'Portuguese' },
    modes: { virtual: 'Online', inPerson: 'In person' },
    links: { slides: 'Slides', video: 'Recording', session: 'Session', code: 'Code' },
    profiles: 'More about my talks',
    speakerProfile: 'Speaker profile',
    practice: 'Practice this topic',
    resourceKinds: { video: 'Video', series: 'Series' },
  },
};
