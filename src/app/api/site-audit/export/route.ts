import { timingSafeEqual } from 'node:crypto';
import { neon } from '@neondatabase/serverless';

/**
 * CSV of every successful live AI Website Audit run, newest first, for a Google Sheet that pulls it
 * with =IMPORTDATA("https://www.getmarketingbull.com/api/site-audit/export?key=…"). Google refreshes
 * IMPORTDATA on its own, about once an hour.
 *
 * Locked by AUDIT_EXPORT_KEY: the request's `key` must match it, and the route answers 404 when the
 * key is unset or wrong. The rows hold no visitor details (see lib/auditLog.ts), only the audited site,
 * its score and findings, and whether that audit became a lead.
 */

export const dynamic = 'force-dynamic';

const MAX_ROWS = 5000;

function keyMatches(given: string, expected: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function csvCell(v: unknown): string {
  const s = v === null || v === undefined ? '' : String(v);
  // A leading = + - @ would run as a formula in Sheets; prefix a quote so the text shows as written.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

export async function GET(req: Request) {
  const expected = process.env.AUDIT_EXPORT_KEY;
  const dbUrl = process.env.AUDIT_DATABASE_URL;
  const given = new URL(req.url).searchParams.get('key') ?? '';
  if (!expected || !dbUrl || !keyMatches(given, expected)) return new Response('Not found', { status: 404 });

  const sql = neon(dbUrl);
  const rows = (await sql`
    SELECT to_char(created_at AT TIME ZONE 'America/New_York', 'YYYY-MM-DD HH24:MI') AS date,
           host, score, grade, platform, industry, mobile_speed,
           array_to_string(findings, ', ') AS findings,
           CASE WHEN lead_at IS NULL THEN 'No' ELSE 'Yes' END AS lead, lead_source, final_url
    FROM site_audits
    WHERE env = 'production' AND ok AND host <> 'example.com'
    ORDER BY created_at DESC
    LIMIT ${MAX_ROWS}`) as Record<string, unknown>[];

  const header = ['Date (ET)', 'Website', 'Score', 'Grade', 'Built with', 'Industry', 'Mobile speed', 'Problems found', 'Became a lead', 'Lead type', 'Page audited'];
  const keys = ['date', 'host', 'score', 'grade', 'platform', 'industry', 'mobile_speed', 'findings', 'lead', 'lead_source', 'final_url'];
  const body = [header.map(csvCell).join(','), ...rows.map((r) => keys.map((k) => csvCell(r[k])).join(','))].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}
