import { countWords, readingMinutes } from '@/lib/article';
import choosePlan from './posts/choose-iptv-plan';
import fixBuffering from './posts/fix-iptv-buffering';

/**
 * Blog articles. Each lives in ./posts/<slug>.js, written in the light
 * Markdown-style format parsed by lib/article.js.
 * If a slug ever changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [fixBuffering, choosePlan].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug === slug);
