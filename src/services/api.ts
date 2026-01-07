import { Post } from '../types/post';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function fetchPosts(signal?: AbortSignal): Promise<Post[]> {
  const res = await fetch(`${BASE_URL}/posts`, { signal });
  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.status}`);
  }
  const data = (await res.json()) as Post[];
  return data;
}
