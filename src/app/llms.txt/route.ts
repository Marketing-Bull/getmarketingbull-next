import { llmsIndex, TEXT_HEADERS } from '@/lib/llms';

/** The site map for AI assistants (llmstxt.org). Built from the same data as the pages. */
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsIndex(), { headers: TEXT_HEADERS });
}
