import { llmsFull, TEXT_HEADERS } from '@/lib/llms';

/** /llms.txt plus every blog post in full, as plain Markdown, for AI assistants. */
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsFull(), { headers: TEXT_HEADERS });
}
