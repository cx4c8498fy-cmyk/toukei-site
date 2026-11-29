import { getCollection, type CollectionEntry } from 'astro:content';
import { catalogs, levels, levelLabels, sections, topics, topicLabels, type Section } from './site';

export type Article = CollectionEntry<Section>;
type Filter = 'topics' | 'difficulty' | 'years';

export interface Archive {
  section: Section;
  filter: Filter;
  value: string;
  label: string;
  articles: Article[];
}

export async function getPublishedArticles() {
  const collections = await Promise.all(sections.map((section) => getCollection(section)));
  return collections.flat()
    .filter((entry) => !entry.data.draft)
    .sort((a, b) => b.data.publishedDate.localeCompare(a.data.publishedDate) || a.id.localeCompare(b.id));
}

export function articlePath(entry: Article) {
  return `/${entry.collection}/${entry.id}/`;
}

export function archivePath({ section, filter, value }: Archive) {
  return `/${section}/${filter}/${value}/`;
}

export function getArchives(articles: Article[]): Archive[] {
  const archives: Archive[] = [];

  for (const section of sections) {
    const entries = articles.filter((entry) => entry.collection === section);
    if (section === 'past-exams') {
      const exams = entries.filter((entry) => entry.collection === 'past-exams');
      const years = [...new Set(exams.map((entry) => entry.data.year))].sort((a, b) => b - a);
      for (const year of years) {
        archives.push({
          section, filter: 'years', value: String(year), label: `${year}年度`,
          articles: exams.filter((entry) => entry.data.year === year),
        });
      }
      continue;
    }

    for (const topic of topics) {
      const matches = entries.filter((entry) => entry.data.topic === topic);
      if (matches.length) {
        archives.push({ section, filter: 'topics', value: topic, label: topicLabels[topic], articles: matches });
      }
    }

    if (section === 'exercises') {
      for (const level of levels) {
        const matches = entries.filter((entry) => entry.collection === 'exercises' && entry.data.level === level);
        if (matches.length) {
          archives.push({ section, filter: 'difficulty', value: level, label: levelLabels[level], articles: matches });
        }
      }
    }
  }
  return archives;
}

export function getRelatedArticles(entry: Article, articles: Article[]) {
  const references = (from: Article, to: Article) => from.data.related.some(
    ({ section, id }) => section === to.collection && id === to.id,
  );
  const otherArticles = articles.filter((item) => articlePath(item) !== articlePath(entry));
  const linked = otherArticles.filter((item) => references(entry, item) || references(item, entry));
  const sameTopic = otherArticles.filter((item) => entry.data.topic && item.data.topic === entry.data.topic && !linked.includes(item));
  return [...linked, ...sameTopic].slice(0, Math.max(linked.length, 4));
}

export function articleLabel(entry: Article) {
  return catalogs[entry.collection].title;
}

export function articleMetadata(entry: Article) {
  if (entry.collection === 'past-exams') {
    return [`${entry.data.year}年度`, entry.data.subject, levelLabels[entry.data.level]];
  }
  const topic = topicLabels[entry.data.topic];
  return entry.collection === 'exercises' ? [topic, levelLabels[entry.data.level]] : [topic];
}
