import { getCollection, type CollectionEntry } from "astro:content";

export type Activity = CollectionEntry<"actividades">;

export async function getActivities(): Promise<Activity[]> {
  const activities = await getCollection("actividades", ({ data }) => {
    return import.meta.env.DEV || !data.draft;
  });

  return activities.sort((a, b) => a.data.order - b.data.order);
}
