const PROJECT_ID = 'zljgqa11';
const DATASET = 'production';
const API_VERSION = 'v2025-02-19';

export interface Show {
  title: string;
  when: string | null;
  where: string | null;
  tickets: string | null;
  startedAt: string | null;
}

export interface CastMember {
  name: string;
  role: string;
  spotlight: string | null;
  bio: string[] | null;
  photo: { url: string; width: number; height: number } | null;
}

export interface SiteContent {
  settings: {
    title: string;
    subtitle: string;
    description: string;
    trailer: string | null;
  };
  shows: Show[];
  review: { title: string | null; snippet: string[] };
  production: { writer: string; director: string; costumes: string };
  cast: CastMember[];
  manifesto: { title: string; text: string[] };
}

const QUERY = `{
  "settings": *[_type == "siteSettings"][0]{title, subtitle, description, trailer},
  "shows": *[_type == "show" && defined(title)] | order(_id){title, when, where, tickets, startedAt},
  "review": *[_type == "review"][0]{title, snippet},
  "production": *[_type == "production"][0]{writer, director, costumes},
  "cast": *[_type == "person"] | order(_id){
    name,
    role,
    spotlight,
    "bio": bio[]{"text": array::join(children[].text, "")}.text,
    "photo": image.asset->{
      url,
      "width": metadata.dimensions.width,
      "height": metadata.dimensions.height
    }
  },
  "manifesto": *[_type == "manifesto"][0]{
    title,
    "text": text[]{"text": array::join(children[].text, "")}.text
  }
}`;

export async function getContent(): Promise<SiteContent> {
  const url = new URL(
    `https://${PROJECT_ID}.api.sanity.io/${API_VERSION}/data/query/${DATASET}`,
  );
  url.searchParams.set('query', QUERY);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Sanity ${response.status}: ${await response.text()}`);
  }
  const { result } = await response.json();
  return result;
}
