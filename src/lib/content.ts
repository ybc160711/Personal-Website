import { getCollection } from 'astro:content';

export async function getProjects() {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

export async function getAchievements() {
  const entries = await getCollection('achievements');
  return entries.sort((a, b) => {
    if (a.data.example !== b.data.example) return Number(a.data.example) - Number(b.data.example);
    return (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);
  });
}
