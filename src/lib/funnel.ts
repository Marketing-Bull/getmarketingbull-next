/**
 * The sample personal injury intake funnel at /pi-intake-funnel. Each stage matches a section of
 * the free intake SOP (public/resources/pi-intake-sop.md); change the SOP and this together.
 * No outcome figures: each stage names what to measure, and the firm sets its own targets.
 */
export const PI_FUNNEL_SHORT_ANSWER =
  'A personal injury intake funnel is every step between a person seeing your ad and signing your retainer: the ad, the landing page, the call or form, the first conversation, qualification, follow-up and the signed agreement. Most lost cases fall between the form and the first real conversation, so this sample funnel puts the first call inside 5 minutes and keeps following up through Day 13.';

export const PI_FUNNEL_STAGES: { stage: string; owner: string; what: string; measure: string; sop?: string }[] = [
  {
    stage: 'Ad',
    owner: 'Marketing',
    what: 'A Google search or Meta ad for one case type, sent to a landing page built for that ad. Your attorneys approve the ad before it runs.',
    measure: 'Cost per call or form, by campaign, carried into your CRM.',
  },
  {
    stage: 'Landing page',
    owner: 'Marketing',
    what: 'One page per case type, with a tap-to-call button, a short form, and the office location and responsible attorney your bar requires.',
    measure: 'Share of visitors who call or submit the form.',
  },
  {
    stage: 'Capture',
    owner: 'CRM',
    what: 'Every call and form lands in the CRM with its source campaign, and the form asks for consent to texts.',
    measure: 'Leads with a known source, and leads with text consent.',
  },
  {
    stage: 'First call within 5 minutes',
    owner: 'Intake specialist',
    what: 'Answer inbound calls within three rings. Call every form back within 5 minutes, then again at 15 minutes and 2 hours on Day 0.',
    measure: 'Minutes from form to first call, after hours included.',
    sop: 'Phase 1, Initial contact',
  },
  {
    stage: 'Qualify',
    owner: 'Intake specialist, then attorney',
    what: 'Ask about the injury, liability, timing and insurance, and score the answers. Scores route the call to sign-on, to a same-day attorney review, or to a respectful pass with a referral.',
    measure: 'Calls scored, and the share sent to an attorney the same day.',
    sop: 'Phases 2 and 3, Qualification and case decision',
  },
  {
    stage: 'Same-call sign-on',
    owner: 'Intake specialist and attorney',
    what: 'Once the attorney accepts the case, send the fee agreement by text or email while the person is still on the line, with every disclosure your state requires.',
    measure: 'Accepted cases signed on the first call.',
    sop: 'Phase 4, Same-call closing',
  },
  {
    stage: 'Follow-up, Day 0 to Day 13',
    owner: 'CRM and intake specialist',
    what: 'Anyone who does not answer or wants to think it over gets 11 call attempts with texts, voicemails and emails at set times through Day 13. The sequence stops the moment they sign or ask you to stop.',
    measure: 'Leads that sign after Day 0, and opt-out requests.',
    sop: 'GHL follow-up sequences',
  },
];
