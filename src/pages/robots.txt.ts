import type { APIRoute } from "astro";

const ROBOTS_TXT = `User-agent: *
Disallow: /
`;

export const GET: APIRoute = () => {
  return new Response(ROBOTS_TXT, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
