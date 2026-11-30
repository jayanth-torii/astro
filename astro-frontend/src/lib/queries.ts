import type { Astrologer, Product, LiveSession, KarmaTransaction } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

type Doc = Record<string, any>;

const toAstrologer = (doc: Doc): Astrologer => ({
  id: String(doc._id),
  name: doc.name,
  avatar: doc.avatar,
  skills: doc.skills ?? [],
  experience: doc.experience,
  rating: doc.rating,
  reviews: doc.reviews,
  price: doc.price,
  language: doc.language,
  status: doc.status,
  bio: doc.bio,
});

const toProduct = (doc: Doc): Product => ({
  id: String(doc._id),
  name: doc.name,
  category: doc.category,
  purpose: doc.purpose ?? [],
  price: doc.price,
  originalPrice: doc.originalPrice,
  images: doc.images ?? [],
  description: doc.description,
  benefits: doc.benefits ?? [],
  howToWear: doc.howToWear,
  rating: doc.rating,
  reviews: doc.reviews,
});

/**
 * GET a resource from the backend API. Returns null on any non-2xx response
 * or network failure so pages can render an empty state instead of crashing.
 */
async function getJson<T>(path: string, token?: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      cache: 'no-store',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });

    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (error) {
    console.error(`Failed to fetch ${path}:`, error);
    return null;
  }
}

export async function getAstrologers(): Promise<Astrologer[]> {
  const docs = await getJson<Doc[]>('/astrologers');
  return (docs ?? []).map(toAstrologer);
}

export async function getAstrologerById(id: string): Promise<Astrologer | null> {
  const doc = await getJson<Doc>(`/astrologers/${id}`);
  return doc ? toAstrologer(doc) : null;
}

export async function getProducts(): Promise<Product[]> {
  const docs = await getJson<Doc[]>('/products');
  return (docs ?? []).map(toProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  const doc = await getJson<Doc>(`/products/${id}`);
  return doc ? toProduct(doc) : null;
}

export async function getKarmaTransactionsForUser(
  token: string
): Promise<KarmaTransaction[]> {
  if (!token) return [];

  const docs = await getJson<Doc[]>('/karma', token);

  return (docs ?? []).map((doc) => ({
    id: String(doc._id),
    date: doc.date,
    description: doc.description,
    points: doc.points,
    type: doc.type,
  }));
}

export async function getLiveSessions(): Promise<LiveSession[]> {
  const docs = await getJson<Doc[]>('/live-sessions');

  return (docs ?? [])
    .filter((doc) => doc.astrologer)
    .map((doc) => ({
      id: String(doc._id),
      title: doc.title,
      description: doc.description,
      astrologer: toAstrologer(doc.astrologer),
      status: doc.status,
      startTime: doc.startTime,
      image: doc.image,
    }));
}
