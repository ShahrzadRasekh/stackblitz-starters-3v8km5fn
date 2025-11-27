// lib/contentful.ts
const spaceId = process.env.CONTENTFUL_SPACE_ID!;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN!;

const baseUrl = `https://cdn.contentful.com/spaces/${spaceId}/environments/master`;

export async function fetchProducts() {
  const res = await fetch(`${baseUrl}/entries?content_type=product&include=1`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    next: { revalidate: 60 }, // ISR: revalidate every 60 seconds
  });

  if (!res.ok) {
    throw new Error('Failed to fetch products from Contentful');
  }

  const data = await res.json();
  return data;
}
