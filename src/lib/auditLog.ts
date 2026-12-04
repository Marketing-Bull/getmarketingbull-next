import { neon } from '@neondatabase/serverless';
import type { AuditResult } from '@/lib/siteAudit';

/**
 * A lasting record of every AI Website Audit run, in the `site_audits` table of the Neon
 * database at AUDIT_DATABASE_URL: the site, its score and what it found, whether or not the
 * visitor asks for the fix prompt. No visitor details are stored here (no IP, name or email);
 * contact details go to GHL through /api/lead as before.
 *
 * Unset AUDIT_DATABASE_URL turns logging off. A failed write is logged and never reaches the
 * visitor: callers run these inside `after()`, once the response has gone.
 *
 *   CREATE TABLE site_audits (
 *     id bigserial PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now(),
 *     env text NOT NULL, ok boolean NOT NULL, requested_url text NOT NULL, host text NOT NULL,
 *     final_url text, score smallint, grade text, platform text, industry text, findings text[],
 *     mobile_speed smallint, error text, lead_at timestamptz, lead_source text
 *   );
 */

const url = process.env.AUDIT_DATABASE_URL;
const sql = url ? neon(url) : null;
const env = process.env.VERCEL_ENV ?? 'development';

/** The host as stored: lower case, without a leading www., so a lead's website matches its audit. */
export function auditHost(address: string): string {
  try {
    return new URL(/^https?:\/\//i.test(address) ? address : `https://${address}`).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return address.toLowerCase().slice(0, 300);
  }
}

export async function logAudit(requestedUrl: string, outcome: { result: AuditResult; mobileSpeed: number | null } | { error: string }): Promise<void> {
  if (!sql) return;
  try {
    if ('result' in outcome) {
      const r = outcome.result;
      await sql`INSERT INTO site_audits (env, ok, requested_url, host, final_url, score, grade, platform, industry, findings, mobile_speed)
        VALUES (${env}, true, ${requestedUrl}, ${auditHost(r.finalUrl)}, ${r.finalUrl}, ${r.score}, ${r.grade}, ${r.platform}, ${r.industry},
                ${r.findings.map((f) => f.id)}, ${outcome.mobileSpeed})`;
    } else {
      await sql`INSERT INTO site_audits (env, ok, requested_url, host, error)
        VALUES (${env}, false, ${requestedUrl}, ${auditHost(requestedUrl)}, ${outcome.error.slice(0, 500)})`;
    }
  } catch (e) {
    console.error('[audit-log] insert failed', e instanceof Error ? e.message : e);
  }
}

/** Marks the latest audit of this site in the past day as having turned into a lead. */
export async function markAuditLead(website: string, source: string): Promise<void> {
  if (!sql || !website) return;
  try {
    await sql`UPDATE site_audits SET lead_at = now(), lead_source = ${source}
      WHERE id = (SELECT id FROM site_audits WHERE host = ${auditHost(website)} AND ok AND created_at > now() - interval '1 day'
                  ORDER BY created_at DESC LIMIT 1)`;
  } catch (e) {
    console.error('[audit-log] lead update failed', e instanceof Error ? e.message : e);
  }
}
