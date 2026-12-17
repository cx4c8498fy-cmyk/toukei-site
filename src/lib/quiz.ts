import { getCollection, type CollectionEntry } from 'astro:content';

export function quizPath(id: string) {
  return `/quiz/${id}/`;
}

export async function getQuizGroups() {
  const groups = await getCollection('quiz');
  return groups.sort((a, b) => a.data.order - b.data.order);
}

export function questionCount(group: CollectionEntry<'quiz'>) {
  return group.body?.match(/^:{3,}question\[/gm)?.length ?? 0;
}
