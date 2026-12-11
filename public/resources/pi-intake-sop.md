# Personal Injury Intake & Same-Call Sign-On SOP (Template)

> Free template from Marketing Bull (https://www.getmarketingbull.com). Replace every [BRACKETED] field with your firm's details.
>
> Before your team uses it, have your attorneys review every script, text and email against your state bar's advertising and solicitation rules, your contingency fee rules (in Florida, Rule 4-1.5(f)), and the TCPA. Intake staff do not give legal opinions: whether a case is accepted is an attorney's call. This template is not legal advice.

**Firm:** [FIRM NAME]
**Effective Date:** [DATE] 
**Version:** 1.0 
**Last Revised:** [DATE] 
**Owner:** Intake Lead Manager

---

## TABLE OF CONTENTS

1. [INTAKE WORKFLOW OVERVIEW](#intake-workflow-overview)
2. [PHASE 1: INITIAL CONTACT (DAY 0 - 0:00)](#phase-1-initial-contact)
3. [PHASE 2: QUALIFICATION FRAMEWORK](#phase-2-qualification-framework)
4. [PHASE 3: CASE DECISION LOGIC](#phase-3-case-decision-logic)
5. [PHASE 4: SAME-CALL CLOSING](#phase-4-same-call-closing)
6. [PHASE 5: OBJECTION HANDLING](#phase-5-objection-handling)
7. [GHL FOLLOW-UP SEQUENCES](#ghl-follow-up-sequences)
8. [DOCUMENTATION & CRM ENTRY](#documentation--crm-entry)
9. [QUALITY ASSURANCE & MONITORING](#quality-assurance--monitoring)
10. [TROUBLESHOOTING](#troubleshooting)

---

## INTAKE WORKFLOW OVERVIEW

### Purpose
This SOP standardizes the personal injury intake process to:
- Quickly and accurately qualify cases
- Sound empathetic while maintaining efficiency
- Convert qualified leads to signed clients on the initial call
- Document all interactions for compliance and case management

### Scope
Applies to all intake personnel answering inbound calls or making outbound calls to leads generated through digital channels (web forms, ads, referrals).

### Success Metrics (example targets: set your own)
- **Target Sign-On Rate**: 60%+ of qualified leads sign same-call
- **Average Call Length**: 6-10 minutes for qualified cases
- **Client Satisfaction**: 4.5+ stars (post-sign survey)
- **Follow-Up Sequence Conversion**: 30%+ of Day 0 missed calls convert by Day 13

### Organizational Structure
```
Intake Lead Manager (oversees all intake operations)
├── Senior Intake Specialist (trains & QA)
├── Intake Specialist #1
├── Intake Specialist #2
└── Intake Specialist #3
```

---

## PHASE 1: INITIAL CONTACT

### 1.1 Inbound Call Reception

**Trigger**: Lead submits form or contacts firm directly 
**Timeframe**: Answer within 3 rings, or route to voicemail

#### Call Reception Script

```
[Phone rings]

ANSWER BY RING 3:
"Thank you for calling [FIRM NAME]. This is [Your Name]. 
How can I help you today?"

[Listen to their description—don't interrupt]

THEN:
"I'm sorry to hear you've been injured. We help people in exactly 
your situation. I'm going to ask some quick questions so we understand 
what happened and whether we can truly help you. Is now a good time, 
or should I call you back in a few minutes?"

[If not a good time, schedule callback within 2 hours]
[If good time, proceed to Phase 2]
```

**Key Points**:
- Sound warm, not rushed
- Acknowledge their situation immediately
- Get permission before asking questions
- Don't oversell—focus on understanding first

#### Handling "Not a Good Time"

If caller says they're busy:

```
"I completely understand. Let me grab your best number, 
and I'll call you back in about [suggest specific window: 
2 hours / tomorrow morning / etc.]. 
Does [TIME] work better for you?"

[Get confirmation + preferred time, note in CRM]

"Perfect. I'll call you at [TIME]. In the meantime, 
if anything comes up, you can always reach us at [FIRM PHONE]. 
Talk soon!"
```

**CRM Entry**: Mark as "Callback Scheduled," set automated reminder

---

### 1.2 Outbound Call Execution (Day 0 - 0:00, 0:15, 2:00)

**Trigger**: Lead submitted form, intake specialist initiating outbound 
**Timeframe**: First call within 5 minutes of form submission

#### Outbound Call Script

```
[Phone rings - lead picks up]

OPENING:
"Hi {{contact.name}}, this is [Your Name] with [FIRM NAME]. 
Is this a good time for a quick call? I received your information 
about your injury, and I'd really like to help."

[If yes, proceed. If no, schedule callback.]

IF YES:
"Thank you. I'm going to ask you a few quick questions—
this should take about 5-10 minutes. Sound good?"

[Proceed to Phase 2: Qualification]
```

#### Call Not Answered

**For Voicemail (0:00)**:
```
"Hi {{contact.name}}, this is [FIRM NAME]. We received your 
information and we're excited to discuss your case with you. 
We'll be calling you right back, but in the meantime, feel free 
to call us at [FIRM PHONE]. Thanks!"
```

**For Text/SMS Follow-Up (0:15)**:
```
"{{contact.name}}, we're sorry we missed you. We know dealing 
with an injury is tough, and we're here to support you. 
Call us back at [FIRM PHONE] whenever you're ready. 
We're standing by."
```

**For Second Voicemail (2:00)**:
```
"{{contact.name}}, this is [FIRM NAME]. We genuinely want 
to support you through this. Please call us at [FIRM PHONE] 
([FIRM PHONE]). We're standing by."
```

#### CRM Actions
- Log call attempt with timestamp
- Note answered/voicemail/no answer
- Trigger GHL automation sequences (see Phase 7)
- Set next retry time based on workflow

---

## PHASE 2: QUALIFICATION FRAMEWORK

### 2.1 Qualification Overview

**Purpose**: Determine case viability in under 10 minutes 
**Method**: Conversational questioning, not robotic checklist 
**Outcome**: Clear "Take," "Pass," or "Maybe" decision

### 2.2 The Five Core Questions

These questions must be asked in order, conversationally. Listen for both explicit answers and emotional cues.

---

#### QUESTION 1: INJURY & SEVERITY

**Asked as**:
```
"So, tell me what happened—walk me through it. 
And how are you doing physically right now?"
```

**What You're Listening For**:
- ✅ **Serious injury**: Hospital visit, ongoing medical treatment, lost work time
- ✅ **Recent injury**: Within last 3-6 months
- ⚠️ **Moderate injury**: Needed medical attention but mild/resolved
- ❌ **Minor injury**: No treatment, no pain, self-resolved
- ❌ **Old injury**: Years old, medical history unclear

**Emotional Cues**:
- Pain in voice = takes injury seriously
- Frustration = understands impact
- Vagueness = possibly exaggerating or confused

**Follow-Up If Needed**:
```
"Are you still in treatment right now, or did your doctor say 
you're recovered?"

[If still in treatment] → Strong case indicator
[If resolved months ago] → May be harder to win

"Have you had to miss work because of this?"
[If yes] → Damages calculation (lost wages)
[If no] → Still viable, but lower damages
```

**Disqualifier Red Flags**:
- ❌ No medical treatment sought ("Just some bruises")
- ❌ Completely resolved 18+ months ago
- ❌ Vague about actual injuries ("My back kind of hurts")

**CRM Entry**: Log injury type, severity 1-10, treatment status

---

#### QUESTION 2: LIABILITY & NEGLIGENCE

**Asked as**:
```
"Walk me through exactly how this happened. 
Who was at fault, and why do you think they caused this?"
```

**What You're Listening For**:
- ✅ **Clear negligence**: "He ran a red light and hit me"
- ✅ **Property liability**: "The store had water on the floor—no warning signs"
- ✅ **Medical malpractice indicators**: Misdiagnosis, wrong procedure
- ⚠️ **Shared fault**: "I was partly in the intersection..."
- ❌ **Pure accident**: "It just happened, nobody's fault"
- ❌ **Own negligence**: "I wasn't paying attention"

**Follow-Up Questions**:
```
"Do you know the name of the person/business responsible?"
→ Identifiable defendant = good sign

"Were there any witnesses to what happened?"
→ Witnesses strengthen case

"Is there any documentation—police report, medical records, photos?"
→ Evidence availability matters
```

**Disqualifier Red Flags**:
- ❌ Defendant unidentifiable ("I don't know who hit me")
- ❌ Pure accident with no negligence
- ❌ Lead's own fault ("I should have been paying attention")

**CRM Entry**: Log defendant name, type of accident, liability clarity (clear/gray/unclear)

---

#### QUESTION 3: TIMING & STATUTE OF LIMITATIONS

**Asked as**:
```
"When exactly did this happen? 
[Get specific date: month, day, year]"
```

**What You're Listening For**:
- ✅ **Recent**: Last 3 months (strongest)
- ✅ **Recent-ish**: 3-18 months ago (good)
- ⚠️ **Getting old**: 18-24 months (may still be viable)
- ❌ **Too old**: Over 3 years (likely barred by statute)

**Follow-Up Questions**:
```
"Have you talked to any other lawyers about this, 
or filed anything with insurance?"
→ Could affect statute of limitations in some cases

"Why are you reaching out now?"
→ Shows urgency level, may reveal obstacles
```

**Quick SOL Reference** (example only: confirm your state's deadlines with your attorneys):
- Motor Vehicle: 3 years
- Premises Liability: 3 years
- Medical Malpractice: 2.5 years (with exceptions)
- Workers' Compensation: 1-3 years depending on type

**Disqualifier Red Flags**:
- ❌ Outside statute of limitations
- ❌ No clear explanation for long delay in reaching out

**CRM Entry**: Log injury date, calculate deadline date, flag if SOL is close (within 6 months)

---

#### QUESTION 4: INSURANCE & DEFENDANT SOLVENCY

**Asked as**:
```
"Do you know if the person or business responsible 
has insurance? Is there a business involved, or was it 
a private individual?"
```

**What You're Listening For**:
- ✅ **Commercial defendant with insurance**: Best case scenario
- ✅ **Insured individual**: Good (policy usually covers)
- ⚠️ **Defendant might be insured**: Unknown, need investigation
- ❌ **Uninsured defendant**: May get judgment but can't collect
- ❌ **Defendant judgment-proof**: Bankrupt, no assets

**Follow-Up Questions**:
```
"Do you know what company was involved?"
→ Helps research insurance quickly

"What's your insurance—do you have medical payments coverage?"
→ May cover treatment while waiting for settlement

"If we win, can this person actually pay?"
→ Assesses collectability
```

**Disqualifier Red Flags**:
- ❌ Uninsured + low-income defendant = uncollectable judgment
- ❌ No information about defendant's ability to pay
- ❌ Defendant out of country/jurisdiction

**CRM Entry**: Log defendant entity type, insurance status (yes/no/unknown), note for investigation

---

#### QUESTION 5: PRIOR REPRESENTATION

**Asked as**:
```
"Have you already talked to another lawyer about this, 
or have you hired anyone to help you?"
```

**What You're Listening For**:
- ✅ **No prior representation**: Clean to take
- ⚠️ **Talked to someone but didn't hire**: May be okay, verify
- ❌ **Already hired a lawyer**: Conflict of interest, cannot take
- ❌ **Signed something with another firm**: Definite conflict

**Follow-Up Questions**:
```
"If you have talked to someone, did you sign any agreement with them?"
→ Critical—some agreements are binding

"How did that conversation go? Why didn't you move forward?"
→ Tells you if they're hard to work with, or if prior firm wasn't good fit
```

**Disqualifier Red Flags**:
- ❌ Already signed representation agreement with another firm
- ❌ Currently in litigation with another attorney
- ❌ Multiple prior attorney consultations (pattern of not committing)

**CRM Entry**: Log prior counsel (if any), whether agreement signed, any conflicts

---

### 2.3 Qualification Scoring

After all 5 questions, rate the case:

| Factor | Strong (2 pts) | Moderate (1 pt) | Weak (0 pts) |
|--------|---|---|---|
| **Injury Severity** | Hospitalized, ongoing treatment, lost work | Some medical treatment, healing | Minor, no treatment, resolved |
| **Liability** | Clear negligence, witnesses | Likely negligence, some evidence | Unclear, no witnesses, some fault |
| **Timing** | <3 months old | 3-18 months old | >2 years old |
| **Solvency** | Insured business/individual | Unknown but likely insured | Uninsured/uncollectable |
| **Prior Rep** | None | Discussed but not hired | Already represented |

**Scoring**:
- **8-10 points** = STRONG TAKE (proceed to close)
- **5-7 points** = QUALIFIED TAKE (proceed to close with caveats)
- **3-4 points** = MAYBE (need investigation, call back)
- **0-2 points** = PASS (refer or decline)

---

## PHASE 3: CASE DECISION LOGIC

### 3.1 Decision Framework

After qualification questions and scoring, make a clear decision:

```
IF Score ≥ 5 → PROCEED TO PHASE 4 (SAME-CALL CLOSING)

IF Score 3-4 → PROCEED TO PHASE 3.2 (MAYBE DECISION)

IF Score ≤ 2 → PROCEED TO PHASE 3.3 (PASS WITH RESPECT)
```

---

### 3.2 "MAYBE" Protocol (Score 3-4)

These cases have potential but need verification. Do NOT pass them to the follow-up sequence—handle immediately.

#### Decision Conversation

```
"Okay, so here's what I'm hearing: [summarize key facts]. 
This has potential, but I want to make sure we fully understand 
your situation before we move forward.

Here's what I'm going to do: I'm going to dig into [SPECIFIC THING] 
and make some calls to verify [INSURANCE/DEFENDANT/TIMELINE]. 
I'll call you back by [SPECIFIC TIME] tomorrow with a clear answer.

Does that work for you?"

[Get confirmation]

"Perfect. I have your number as [REPEAT NUMBER]. 
I'll call you at [TIME] with my decision. In the meantime, 
if anything urgent comes up, you can always reach us at [FIRM PHONE]."
```

**What to Investigate**:
- Check statute of limitations calculation (verify date)
- Research defendant (insurance? Solvency?)
- Verify medical timeline and treatment records
- Check for prior litigation on this defendant (pattern?)

**Callback Script** (24 hours later):

```
IF VERDICT IS "TAKE":
"Hi {{contact.name}}, I got some information back, 
and I'm ready to move forward. This is a solid case, 
and we'd love to represent you. I'm going to send you 
a retainer agreement right now via [SMS/email]. 
Can you take 5 minutes to review and sign it?"
[Proceed to retainer signing]

IF VERDICT IS "PASS":
"I wanted to call you back with an update. After 
looking into this more carefully, we've determined 
that [SPECIFIC REASON]. This isn't the right fit for us.

But I don't want to leave you without help. 
[REFERRAL PARTNER] specializes in [CASE TYPE], 
and I'm sending you their number right now. 
Tell them we sent you—they'll take care of you."
```

**CRM Entry**: Mark as "Pending Investigation," set callback time, log investigation notes

---

### 3.3 "PASS" Protocol (Score ≤ 2)

These cases are not viable. Handle with respect—maintain firm reputation.

#### Pass Conversation

Use this framework based on the primary reason:

```
[Choose the appropriate reason below]

REASON: Workers' Compensation Case
"{{contact.name}}, I appreciate you reaching out. 
It sounds like this happened at work, which means 
it's likely covered by workers' compensation. 
That's actually better for you—it moves faster. 
You should file a workers' comp claim with your employer. 
Here's the number for your state's workers' compensation board..."

REASON: Outside Statute of Limitations
"I want to be straight with you. The injury happened 
[DATE], which is over [X] years ago. Unfortunately, 
there's a legal deadline—statute of limitations—
that has likely expired. We can't take cases past that point."

REASON: Uninsured/Uncollectable Defendant
"Here's the honest truth: Even if we win your case, 
if the defendant doesn't have insurance and no assets, 
we can't actually collect the judgment. It means months 
of work with no payment to you. I don't want to put you 
through that. But here are some other options..."

REASON: Unclear Liability / Pure Accident
"Your situation is tough, but honestly, the law requires 
someone to have been negligent or careless. From what 
you've described, it sounds more like an accident where 
no one was at fault. Our case wouldn't be strong enough 
to recover, and I don't want to take your money on a losing case."

REASON: Minor Injury / No Medical Treatment
"I'm glad you weren't seriously hurt, but for us to take 
a case, we need significant damages—medical bills, lost wages, 
ongoing issues. Without those, the case isn't strong enough 
for us to invest the time. But if things change and you need 
ongoing treatment, please call us back."

[Always follow with:]

"But I don't want to leave you without help. [REFERRAL PARTNER] 
handles [CASE TYPE], and I'm going to send you their contact 
right now. Tell them we sent you."

[Get confirmation they have the referral]

"Take care of yourself, and thank you for thinking of us."
```

**Referral Partners to Have Ready**:
- Workers' Compensation specialist
- Medical Malpractice specialist (if not your focus)
- Employment Law specialist
- Small claims / unbundled legal services

**CRM Entry**: Mark as "Declined - [REASON]," log referral, set to remove from follow-up sequences

---

## PHASE 4: SAME-CALL CLOSING

### 4.1 The Close (For TAKE Cases)

Once you've decided the case qualifies (Score ≥ 5), move directly to closing. **Do not hesitate or create doubt.**

#### Closing Script

```
"Okay, {{contact.name}}, here's what I'm hearing, 
and here's why we want to help you:

[SUMMARIZE CASE STRENGTH IN 2-3 SENTENCES]
- You were injured due to [DEFENDANT]'s negligence
- You've had medical treatment and [specific injury detail]
- There's clear insurance/defendant solvency to recover from
- You're within the legal timeframe to file

This is the type of case we handle, and 
an attorney will confirm whether we can take your case.

Here's how we work: We take cases on contingency. 
That means we don't get paid unless YOU get paid. 
If we recover money for you, we take [FEE %] of the recovery, as your agreement spells out. If we don't recover anything, 
you owe us nothing—no upfront costs, no hidden fees.

We'll immediately start: documenting your injury, 
reaching out to the other party's insurance, and building 
your case. Every case is different, and we can't promise 
an outcome or a timeline.

I'm going to send you a retainer agreement right now via 
[SMS/email link]. It's just 1-2 pages—basically formalizing 
everything we just talked about. Can you take 5 minutes 
to review it and sign?"
```

**Key Points**:
- ✅ Summarize case strength concisely (builds confidence)
- ✅ Explain contingency clearly (removes financial barrier)
- ✅ Set expectations (timeline, process)
- ✅ Make signing frictionless (link, simple doc, quick review)
- ✅ Confident tone (not tentative or asking permission)

---

### 4.2 Retainer Agreement Preparation

You must have retainer agreements **ready to send immediately**.

#### Retainer Template Standards

**Version A: Motor Vehicle / Clear Liability**
- 1 page maximum
- Pre-filled: firm name, fee structure ([FEE %]), signature lines
- Key sections:
 - Client represents injury occurred
 - Firm agrees to represent on contingency
 - Fee structure and what's covered
 - Client responsibilities (medical records, communication)
 - Signature line + date

**Version B: Premises Liability / More Complex**
- 2 pages
- Same as Version A, plus:
 - Detailed case strategy outline
 - Timeline for investigation
 - What disputes might arise (partial liability)
 - Explanation of settlement vs. trial

**Version C: Medical Records Release**
- Attached to retainer
- HIPAA-compliant authorization
- Allows firm to obtain medical records without client involvement

#### Retainer Delivery & Signing

**Via SMS** (Preferred for speed):
```
"Hi {{contact.name}}, here's your retainer agreement: 
[DOCUSIGN LINK / HELLOSIGN LINK]

Just review and sign—takes 2 minutes. 
Once you sign, we'll officially be your attorneys. 
Call me at [EXTENSION] if you have any questions."
```

**Via Email** (If client prefers):
```
Subject: Your Retainer Agreement - [FIRM NAME]

Hi {{contact.name}},

I've attached your retainer agreement as discussed. 
Please review it and let me know if you have any questions.

You can sign digitally here: [DOCUSIGN LINK]

Or reply to this email with "SIGNED" once you've reviewed it.

Looking forward to getting started on your case!

[Your Name]
[FIRM NAME]
[FIRM PHONE]
```

**Signing Platforms**:
- ✅ **DocuSign** (most professional, allows e-signature)
- ✅ **HelloSign** (fast, mobile-friendly)
- ✅ **Adobe Sign** (integrates with CRM)
- ❌ Avoid: Email attachment with "print and sign" (too much friction)

---

### 4.3 After Signing

#### Immediate Actions (Within 1 Hour)

1. **Confirm Receipt in CRM**
 - Mark client as "SIGNED"
 - Update case status to "Active"
 - Assign to case attorney
 - Log time of signing

2. **Send Welcome Email**
 ```
 Subject: Welcome to [FIRM NAME]—Your Case Starts Now

 Hi {{contact.name}},

 Thank you for signing your retainer agreement. 
We're officially your attorneys, and we're excited 
to fight for you.

 Here's what happens next:

 WEEK 1:
 - We'll obtain your medical records
 - We'll send a demand letter to the insurance company
 - You'll receive a case packet with next steps

 WEEK 2-4:
 - Insurance company responds to our demand
 - We begin settlement negotiations
 - We keep you updated on all developments

 Your dedicated attorney is [ATTORNEY NAME], 
and they'll be your main point of contact. 
You can reach them at [PHONE/EMAIL].

 If you need anything in the meantime, 
don't hesitate to reach out.

 We're glad you called.

 [Your Name]
 [FIRM NAME]
 ```

3. **Stop All Follow-Up Sequences**
 - Remove from GHL automation
 - Mark in marketing system: "Active Client - Do Not Contact"
 - Prevent duplicate calls/emails

4. **Schedule First Follow-Up**
 - Attorney to contact within 48 hours
 - Confirm medical records authorization
 - Begin investigation

#### CRM Entry: Client Onboarded
```
Status: ACTIVE CLIENT
Signed: [DATE/TIME]
Attorney: [NAME]
Fee Structure: [FEE %] contingency
Case Type: [INJURY TYPE]
Defendant: [NAME/ENTITY]
Insurance: [YES/NO/POLICY #]
SOL Deadline: [DATE]
Next Action: Attorney intake call
```

---

## PHASE 5: OBJECTION HANDLING

### 5.1 Common Objections & Responses

Not every call ends in immediate signing. Here's how to handle the most common objections:

---

#### OBJECTION #1: "I Want to Think About It"

**Why They Say It**: Uncertain, scared of commitment, wants to compare options

**Response Framework**:
```
"I totally understand. This is an important decision. 
Here's the thing though—we have time pressure working against us.

[Pick one, based on case]:
- The statute of limitations expires [DATE], which is [X weeks] away
- The other party's insurance is waiting for our demand, 
and the longer we wait, the more they doubt our timeline
- Your medical treatment is ongoing, and every day we delay 
means less fresh evidence

I'm not trying to pressure you. I just want you to make 
an informed decision. 

Here's what I suggest: You take the retainer agreement, 
review it with someone you trust, and call me back by 
[TOMORROW/TOMORROW EVENING]. I'll be waiting for your call. 
Does that work?"

[If they agree]:
"Perfect. I'm sending you the agreement via text right now. 
Read it over, and let's connect tomorrow at [TIME]. 
Any questions before then, you have my number: [EXTENSION]."

[If they're vague]:
"What specifically do you want to think about? 
Is it the fee structure? The process? Let me address 
any concerns right now."
[Answer their concern, then re-offer signing]
```

**CRM Entry**: Mark as "Pending Decision," schedule callback, send retainer link

**Follow-Up Sequence**: Special "Thinking About It" sequence
- Tomorrow AM: Call reminder
- Tomorrow PM: Text: "Just wanted to check—any questions about the agreement?"
- Next Day: Email: "Ready to move forward? We're standing by"
- Day 3: Final call with specific close time

---

#### OBJECTION #2: "Can You Email Me Information?"

**Why They Say It**: Wants time to research, comparing with other firms, not ready to commit

**Response Framework**:
```
"I can definitely email you information. But here's what 
I want to be honest about: most people who ask for email 
information and say they'll review it later... they get busy, 
the email gets buried, and they never follow up.

And meanwhile, time is passing. Your statute of limitations 
is ticking, and the other party's insurance is moving on.

What if we do this instead: I send you the retainer right now 
via text—it takes 2 minutes to review. You skim it. 
Then you tell me yes or no, or you tell me your specific 
concerns and we address them together. 

That way, you're not starting from scratch when you finally 
have time to think about it. You'll actually have a decision, 
not just an unanswered email.

Can we do it that way?"

[If yes]: Send retainer link immediately
[If no]: "What specific information do you want to review? 
Let's talk through it right now so you can make a decision today."
```

**Why This Works**: 
- Acknowledges their request without enabling procrastination
- Points out sunk time (urgency)
- Offers a compromise that moves them forward
- Puts decision back on them

**CRM Entry**: Note objection, send retainer anyway, follow up per sequence

---

#### OBJECTION #3: "How Much Will This Cost?"

**Why They Say It**: Worried about upfront costs or misunderstands contingency

**Response Framework**:
```
"Great question. Here's the short answer: You don't pay 
anything upfront. Zero. No retainer, no costs to you.

Here's how it works: We work on contingency. We take the case 
on the understanding that we get paid from your settlement, 
not from your pocket. 

Our fee is [FEE %] of what we recover, and your agreement shows exactly how costs are handled.

If we recover $0, you owe us nothing. No fees, no costs. 
You're not liable for anything.

The only thing that might happen: If we go to trial and have 
to pay court filing fees or expert witness fees, we'd typically 
advance those. But those come out of your settlement, not from 
your pocket today.

Does that make sense? Any other concerns about the fees?"

[If they worry about the percentage]:
"Our fee covers our work on your case: the investigation, 
negotiation, and litigation if it comes to that. You'll get 
the fee agreement in writing before you sign anything, and 
you can ask the attorney any question about it."
```

**CRM Entry**: Note fee concern addressed, proceed to signing or follow-up

---

#### OBJECTION #4: "I Want to Talk to [Family Member / Another Lawyer]"

**Why They Say It**: Wants validation, scared of making wrong choice, seeking second opinion

**Response Framework**:
```
"That's actually smart. Getting advice from people you trust 
is a good idea. Who are you thinking of talking to?"

[If family member]:
"Great. Take the agreement, review it with them. You can show 
them everything we've discussed. Then call me back by [TIME]. 
I'm sending the agreement via text right now."

[If another lawyer]:
"I understand you want to compare. Just keep in mind: 
the moment you consult with another lawyer about this case, 
we're legally bound not to contact you again or discuss your 
case. So if you do consult with someone else, make sure you're 
serious about that direction.

But here's what I'd ask: Call them today. Don't wait. Because 
the clock is ticking on your statute of limitations. 
If they can see you today or tomorrow, great—compare and decide. 
But don't let this fall into a waiting game.

Either way, call me back by [TOMORROW/DATE] and let me know 
where you stand. Fair?"
```

**Why This Works**:
- Validates their desire for advice (doesn't fight it)
- Acknowledges legal ethics (no multi-repping)
- Creates urgency (SOL, opportunity cost)
- Gives them a clear decision deadline

**CRM Entry**: Mark as "Seeking Second Opinion," set follow-up date, prepare for possible decline

---

#### OBJECTION #5: "I'm Not Sure This Happened Due to Someone's Fault"

**Why They Say It**: Doubting liability, worried case is weak

**Response Framework**:
```
"I hear you. That's actually a good instinct—not everything 
that happens is someone's fault.

Let me ask you this: Walk me back through what happened. 
[LISTEN]

Okay, here's the legal standard: The other party had a duty 
to be careful, and they breached that duty. So in your case, 
[DEFENDANT] had a duty to [SPECIFIC OBLIGATION], and they 
failed to do that. That's negligence.

Is that what happened?"

[If yes]: "Then we have a case. This is exactly what we handle."

[If unclear]: "Here's what I'm going to do: I'm going to have 
our attorney review your case in detail and make a determination. 
But based on what you've told me, I think there's liability. 
I'm comfortable moving forward. Does that work for you?"

[If they're still uncertain]: "Look, this is one of those cases 
where we need an attorney to review all the facts. I'm going 
to put you with [ATTORNEY NAME], and they'll make the final 
determination. Are you willing to meet with them to discuss?"
```

**CRM Entry**: Note liability concern, may require attorney consultation before signing

---

#### OBJECTION #6: "I Already Called Another Law Firm"

**Why They Say It**: Shopping around, wants comparison

**Response Framework**:
```
"Smart move—you should talk to multiple firms. So, what 
was your experience with them? Did they seem interested?"

[If firm wasn't interested]:
"Here's why I think we're different: [FIRM-SPECIFIC REASON]. 
We actually took your case seriously enough to dive deep 
into the facts. They clearly didn't see what we see.

In my experience, firms that turn people away are being lazy. 
Our job is to fight for you, not turn you away."

[If firm was interested but didn't sign]:
"Did they send you a retainer agreement? Did anything feel off?"
[Address their concern]

"Look, I can't speak to their firm. But I can tell you: 
we'd like to help, and we're ready to start once our attorney 
confirms we can take your case. Would you like to move forward?"

[If they want to keep shopping]:
"I understand. Take the agreement, review it, and call me 
back with any questions. Keep in mind there are legal 
deadlines for filing a claim, so it helps not to wait too long. 
If you want to go with another firm, we understand. But if you 
want to work with us, we're ready now."
```

**CRM Entry**: Note competitor, set follow-up timeline, prepare to lose to competitor if needed

---

### 5.2 When to Accept a "No"

Not every objection should be overcome. Some people are genuinely not ready. Accept it gracefully:

```
"I understand. If circumstances change, or if you want 
to revisit this, we're always here. But I respect your decision. 
Take care of yourself, and I hope your recovery goes well."

[Then remove from follow-up sequences to avoid harassment]
```

---

## GHL FOLLOW-UP SEQUENCES

### 6.1 Sequence Overview

The GoHighLevel (GHL) follow-up sequence is designed to re-engage leads who:
- Didn't answer Day 0 call
- Answered but didn't sign
- Want to "think about it"

### 6.2 Sequence Structure

**Timeline**: 14 days, 4 channels (calls, SMS, email, voicemail)

**Triggering Conditions**:
- Lead submitted form but intake specialist couldn't reach
- Lead answered but objected ("thinking about it")
- Qualified lead who wanted to consult family/attorney first

**Stopping Conditions**:
- Lead signs retainer (immediately remove from sequence)
- Lead explicitly declines (mark "do not contact")
- Lead doesn't respond by Day 13 (final attempt)

---

### 6.3 Day-by-Day Execution

#### DAY 0 - IMMEDIATE (0:00)

**Call Attempt #1** (5 minutes after form submission)
- Intake specialist calls within 5 minutes
- Opens with: "Hi {{contact.name}}, this is [NAME] with [FIRM NAME]. Is this a good time?"
- If no answer → Voicemail
- If yes → Proceed to qualification

**Voicemail** (if call unanswered):
```
"Hi {{contact.name}}, this is [FIRM NAME]. 
We received your information and we're excited to discuss 
your case with you. We'll be calling you right back, 
but in the meantime, feel free to call us at [FIRM PHONE]. 
Thanks!"
```

**CRM Action**: Log call attempt, trigger Day 0 (0:15) sequence

---

#### DAY 0 - 15 MINUTES (0:15)

**Call Attempt #2**
- Same approach as 0:00
- If no answer → Voicemail + SMS

**Voicemail**:
```
"{{contact.name}}, this is [FIRM NAME]. 
We're trying to reach you regarding your injury claim. 
Please call us back at [FIRM PHONE]. 
We're here to help."
```

**SMS** (auto-send):
```
"{{contact.name}}, we're sorry we missed you. 
We know dealing with an injury is tough, and we're here 
to support you. Call us back at [FIRM PHONE] whenever 
you're ready. We're standing by."
```

**CRM Action**: Log call attempt, trigger Day 0 (2:00) sequence

---

#### DAY 0 - 2 HOURS (2:00)

**Call Attempt #3** (final push on Day 0)
- Different angle: "Hi {{contact.name}}, I'm checking in one more time today..."

**Voicemail**:
```
"{{contact.name}}, this is [FIRM NAME]. 
We genuinely want to support you through this. 
Please call us at [FIRM PHONE]. 
We're standing by."
```

**Email** (auto-send):
```
Subject: Welcome to [FIRM NAME] — We're Here for You

Hi {{contact.name}},

Thank you so much for reaching out to us. 
We're truly honored that you've chosen [FIRM NAME] 
during this challenging time.

We received your information and are already reviewing 
your situation. One of our team members will be calling 
you very soon to discuss your case and answer any questions 
you have.

In the meantime, know that you're in good hands. 
We're committed to supporting you every step of the way.

We'll be in touch shortly.

Warmly,
[FIRM NAME] Team
```

**CRM Action**: Log attempt, mark as "Day 0 Complete," trigger Day 1 sequence

---

#### DAY 1 - 8:00 AM

**Call Attempt #4** (before work timing)

**Voicemail**:
```
"Hi {{contact.name}}, this is [FIRM NAME]. 
We received your information, and we really want to talk 
with you about your situation. We'd love 
to help you too. Give us a call at [FIRM PHONE]—that's 
[FIRM PHONE]. We're here for you."
```

**CRM Action**: Log attempt, trigger Day 2 sequence

---

#### DAY 2 - 12:00 PM (LUNCH)

**Call Attempt #5** (lunch-time timing)

**Voicemail**:
```
"{{contact.name}}, this is [FIRM NAME] checking in. 
We know recovery is challenging, and we genuinely care 
about your case. Our team is ready to support you and 
answer any questions you have. Please call us back at 
[FIRM PHONE]. We're waiting to help."
```

**SMS** (auto-send):
```
"Hi {{contact.name}}, we're sorry we missed you. 
We know dealing with an injury is stressful, and we're 
here to make this easier. Call us at [FIRM PHONE] whenever 
you're ready—no pressure."
```

**Email** (auto-send):
```
Subject: We're Here to Help—No Pressure

Dear {{contact.name}},

We're so glad you reached out to us. We know an injury 
can be overwhelming, and we wanted you to know that 
you're not alone in this.

We tried to connect with you earlier, and we'd love the 
chance to talk. Our team genuinely cares about helping 
people like you understand their options.

When you're ready—even if it's just to ask questions—
we're here. No pressure, just real people who want to help.

Call us at [FIRM PHONE] whenever suits 
you best.

We're rooting for your recovery.

Warmly,
[FIRM NAME] Team
```

**CRM Action**: Log attempt, trigger Day 4 sequence

---

#### DAY 4 - 5:00 PM (COMMUTE HOME)

**Call Attempt #6**

**Voicemail**:
```
"{{contact.name}}, this is [FIRM NAME]. 
We want to make sure your questions get answered. 
Give us a call at [FIRM PHONE]. 
We're here for you."
```

**CRM Action**: Log attempt, trigger Day 5 sequence

---

#### DAY 5 - 8:00 AM

**Call Attempt #7**

**Voicemail**:
```
"{{contact.name}}, we're still thinking of you. 
Our team at [FIRM NAME] is ready to help with your case. 
Please call us back at [FIRM PHONE]. 
We care about your recovery."
```

**SMS** (auto-send):
```
"Thinking of you, {{contact.name}}. We know recovery is tough. 
We're here if you'd like to talk. 
Call [FIRM PHONE]. We're ready when you are."
```

**Email** (auto-send):
```
Subject: Your Recovery Matters to Us

Dear {{contact.name}},

We understand that an injury can shake your world—
physically, emotionally, and financially. That's exactly 
why we do what we do.

[ONE TRUE, VERIFIABLE SENTENCE ABOUT YOUR FIRM. Have your attorneys approve it.]

Our team 
is ready to listen, answer your questions, and help you 
understand what options are available to you.

Give us a call at [FIRM PHONE]. 
Let's talk about your situation and how we can help.

You've got this—and you've got us in your corner.

Best regards,
[FIRM NAME] Team
```

**CRM Action**: Log attempt, trigger Day 6 sequence

---

#### DAY 6 - 12:00 PM

**Call Attempt #8**

**Voicemail**:
```
"{{contact.name}}, this is [FIRM NAME]. 
We genuinely believe we can help you through this. 
One quick call could change everything. Reach us at 
[FIRM PHONE]. We're ready to help."
```

**CRM Action**: Log attempt, trigger Day 8 sequence

---

#### DAY 8 - 5:00 PM

**Call Attempt #9** (escalating urgency begins)

**Voicemail**:
```
"{{contact.name}}, this is your friendly reminder from 
[FIRM NAME]. We're still here and still want to help. 
Call us at [FIRM PHONE]. 
We're here when you're ready."
```

**CRM Action**: Log attempt, trigger Day 10 sequence

---

#### DAY 10 - 8:00 AM (ESCALATION PHASE)

**Call Attempt #10** (higher urgency on tone)

**Voicemail**:
```
"{{contact.name}}, this is [FIRM NAME]. This is important—
we've tried to reach you several times because we genuinely 
want to help. Time matters in these situations. Please call 
us today at [FIRM PHONE]. 
Reply STOP to opt out of texts."
```

**SMS** (auto-send):
```
"{{contact.name}}, we're still here if you have questions 
about your accident. Call [FIRM PHONE] when you're ready. 
Reply STOP to opt out."
```

**Email** (auto-send):
```
Subject: Still here if you have questions

Dear {{contact.name}},

We've tried to reach you a few times now, and we hope 
everything is okay. We're checking in because your 
situation matters to us.

If you were hurt, you may have questions about what comes 
next, and we're happy to answer them.

What's at stake: Time. Deadlines. The evidence that 
protects your case.

We don't want to see you miss an opportunity because you 
didn't realize how quickly things move in these situations.

Please give us a call today at [FIRM PHONE]. 
Let's have a real conversation about what we can do for you.

We're here, we're listening, and we're ready to fight for you.

With genuine concern,
[FIRM NAME] Team
```

**CRM Action**: Log attempt, trigger Day 13 sequence

---

#### DAY 13 - 5:00 PM (FINAL CONTACT)

**Call Attempt #11** (last attempt, respectful)

**Voicemail**:
```
"{{contact.name}}, this is [FIRM NAME]. 
If you're still interested in discussing your case, 
we're still here for you. No judgment, no pressure—
just a team ready to help. Call [FIRM PHONE] at 
[FIRM PHONE]. We genuinely hope to hear from you."
```

**Email** (auto-send):
```
Subject: We're Still Here If You Need Us

Dear {{contact.name}},

We understand if now wasn't the right time. Life is complicated, 
and every person's situation is different.

But we want you to know something: If you change your mind, 
if circumstances shift, or if you simply have questions down 
the road—we're still here for you. We haven't moved on. 
We still believe we can help.

[FIRM NAME] isn't just a business to us—it's our mission 
to support people through their hardest moments. And that 
mission doesn't have an expiration date.

If you're ready to talk, call us at [FIRM PHONE]. 
We're always ready to listen.

Take care of yourself,
[FIRM NAME] Team
```

**CRM Action**: Mark as "Sequence Complete," set lead to inactive status, preserve for future re-engagement

---

### 6.4 Stopping the Sequence

**Automatic Stops**:
- Lead calls back and qualifies → Move to Phase 4 (close)
- Lead explicitly says "no" → Remove from sequence
- Lead signs retainer → Remove from sequence immediately
- CRM shows "Do Not Contact" flag → Respect immediately

**Manual Stops** (Intake Lead oversight):
- Review leads not responding by Day 5
- If multiple opt-outs/complaints → Stop sequence
- If lead's statute of limitations passed → Remove immediately
- If case becomes stale (over 90 days no response) → Archive

---

## DOCUMENTATION & CRM ENTRY

### 7.1 CRM Field Requirements

Every lead in the system must have these fields completed:

#### TIER 1: INTAKE ESSENTIALS
```
Lead Name:
Phone Number:
Email:
Date of Injury:
Injury Type:
Defendant/At-Fault Party:
Liability Clarity: [Clear / Gray / Unclear]
Medical Treatment: [Yes / No]
Treatment Status: [Ongoing / Resolved / None]
Insurance Status: [Yes / No / Unknown]
Prior Representation: [None / Discussed / Signed]
SOL Deadline: [DATE - auto-calculated]
```

#### TIER 2: QUALIFICATION SCORING
```
Qualification Score: [0-10]
Case Decision: [TAKE / MAYBE / PASS]
Decision Reason: [Text field for reason]
Qualifying Specialist: [Name]
Date of Qualification: [Date/Time]
Next Action: [Follow-up call / Retainer send / Referral / etc.]
```

#### TIER 3: SIGNING & ONBOARDING
```
Status: [New Lead / Qualified / Signed / Active / Closed / Pass]
Retainer Sent: [Date/Time]
Retainer Signed: [Date/Time]
Signed By: [Client name]
Fee Structure: [FEE %] contingency
Assigned Attorney: [Name]
Case Number: [Once created in case management]
Onboarding Complete: [Yes / No]
```

#### TIER 4: FOLLOW-UP & TRACKING
```
Last Contact: [Date/Time]
Last Contact Method: [Call / SMS / Email / Voicemail]
Next Scheduled Contact: [Date/Time]
Follow-Up Sequence: [GHL / Retainer Reminder / Attorney Intake / etc.]
Response Status: [Responded / Not Responded / Opted Out]
Objections Noted: [Free text]
Conversion Date: [When/if they converted]
```

---

### 7.2 Call Intake Notes Template

Every call must be documented with these notes:

```
CALL INTAKE NOTES
\================
Call Date/Time: [Date and exact time]
Called By: [Specialist name]
Contact Method: [Inbound / Outbound / Callback]
Contact Reached: [Yes / No / Voicemail / Wrong Number]

IF REACHED:
-----------
Duration: [Minutes]
Caller Stated Injury: [Brief description]
Injury Severity (1-10): [Number]
Type of Incident: [Auto / Slip & Fall / Assault / etc.]
Location of Incident: [Address/City]
Date of Incident: [Date]

At-Fault Party: [Name/Business]
Witnesses: [Yes/No - if yes, names]
Police Report: [Yes/No - report #]
Medical Treatment Sought: [Yes/No - where/when]
Currently in Treatment: [Yes/No - describe]

Clear Negligence: [Yes/No/Maybe - explain]
Insurance/Solvency: [Yes/No/Unknown - explain]
Prior Counsel: [None/Discussed/Hired - explain]

QUALIFICATION SCORE: [0-10]

DECISION: [TAKE / MAYBE / PASS]

REASON: [Narrative explanation]

NEXT STEPS: [What will happen next]

OBJECTIONS RAISED: [Any client concerns]

OBJECTION RESPONSE: [How handled]

OUTCOME: [Signed / Pending / Will Callback / Pass / etc.]
```

---

### 7.3 Case Decline Notes Template

If you pass on a case, document it thoroughly:

```
CASE DECLINE NOTES
\==================
Lead: [Name]
Date Declined: [Date]
Reason Code: [Workers Comp / SOL Expired / Liability Unclear / Uninsured / Other]
Reason Details: [Narrative explanation]

Why We Can't Help:
[Clear statement of why firm declined]

Referral Provided: [Yes/No]
Referral Partner: [Name/Firm]
Referral Contact: [Phone/Email]

Client Contacted: [Yes/No - date/time]
Client Reaction: [Brief note on how they took it]

Removed from Sequences: [Yes/No - date]
Do Not Contact Flag: [Yes/No]
```

---

## QUALITY ASSURANCE & MONITORING

### 8.1 QA Responsibilities

**Intake Lead Manager supervises**:
- All intake calls (live monitoring 20% of time)
- Compliance with scripts and objection handling
- CRM data entry accuracy and completeness
- GHL sequence execution and timing
- Retainer agreement processing
- Client satisfaction metrics

---

### 8.2 Call Monitoring Protocol

**Weekly Review**:
- Listen to 5-10 recorded calls per specialist
- Grade on:
 - Opening/rapport (0-10)
 - Qualification accuracy (0-10)
 - Objection handling (0-10)
 - Closing technique (0-10)
 - Overall tone/empathy (0-10)

**Monthly Review**:
- Analyze conversion rate by specialist
- Identify top performers and underperformers
- Group training on weak areas
- Individual coaching for specialists below 50% sign-on rate

---

### 8.3 Key Performance Indicators (KPIs)

**Intake Metrics**:
```
Calls Handled Per Day: [Target: 20-30]
Conversion Rate (Qualified → Signed): [Target: 60%+]
Average Call Duration: [Target: 6-10 min]
Same-Call Sign Rate: [Target: 80%+ of closeable cases]
```

**Quality Metrics**:
```
Client Satisfaction (Post-Sign Survey): [Target: 4.5+ stars]
CRM Data Accuracy: [Target: 100% complete tier 1 & 2]
Compliance (Scripts Followed): [Target: 95%+]
```

**Business Metrics**:
```
Cost Per Signed Client: [Calculate: $$/signed clients]
Client Lifetime Value: [Track settled case amounts]
Case Settlement Rate: [Set your target]
Case Quality: [Set your target]
```

**GHL Sequence Performance**:
```
Day 0 Reach Rate: [Target: 40%+ answer/respond by Day 2]
Overall 14-Day Conversion: [Target: 30%+ of Day 0 missers]
Sequence Completion Rate: [Track who completes all 14 days]
```

---

### 8.4 Performance Improvement Plan

**If Specialist Falls Below Standards**:

**Warning Level 1** (Below 50% sign rate for 2 weeks):
- 1-on-1 meeting with Intake Lead Manager
- Review specific calls
- Identify weak areas
- Pair with top performer for shadowing
- Daily review for 1 week

**Warning Level 2** (Below 50% sign rate for 4 weeks):
- Written performance plan
- Daily call monitoring
- Weekly coaching sessions
- Clear improvement metrics required in 30 days

**Termination** (Below 50% sign rate for 6+ weeks):
- Consider role fit
- Explore other positions or termination

**High Performer Recognition**:
- Monthly bonus for 75%+ sign rate
- Recognition in team meetings
- Potential lead specialist promotion

---

## TROUBLESHOOTING

### 9.1 Common Issues & Solutions

#### ISSUE #1: Calls Going Unanswered

**Symptom**: Multiple rings before voicemail, no answer on Day 0

**Root Cause**: 
- Lead's phone is off/silent
- Lead is unavailable at time form submitted
- Wrong number provided

**Solution**:
- ✅ Execute full GHL sequence (Day 0, 0:15, 2:00)
- ✅ SMS reminders at multiple times
- ✅ Email as backup channel
- ✅ Consider calling at different times (morning, evening)

**Prevention**:
- Add SMS notification: "We received your info—we'll call in 5 min"
- Offer callback time preference on intake form

---

#### ISSUE #2: Lead Keeps Saying "Call Me Back Tomorrow"

**Symptom**: Repeated conversations where lead defers decision

**Root Cause**:
- Lead is genuinely busy
- Lead is scared to commit
- Lead is shopping around
- Lead lost interest

**Solution**:
- Set SPECIFIC callback time: "I'll call you at 9 AM Tuesday. Will you be available?"
- Get confirmation they'll be ready
- If they're vague again: "It sounds like now might not be the right time. If you decide you want help, we're here. But I don't want to keep calling if you're not ready."
- Remove from active outreach; wait for them to call back

**Prevention**:
- On initial contact: "I need to know if you're serious about moving forward. If not, no pressure—call us when you're ready."
- Don't chase ambivalent leads

---

#### ISSUE #3: Retainer Not Getting Signed After Sent

**Symptom**: Sent retainer link but lead doesn't sign within 24 hours

**Root Cause**:
- Link expired or not working
- Lead lost email/SMS with link
- Lead changed mind but didn't tell you
- Lead is procrastinating

**Solution**:
- **Hour 4**: Check link is working, resend if needed
- **Hour 24**: Call lead: "I sent you a retainer via [SMS/email]. Did you get it? Any questions?"
- **Hour 48**: Text: "Just want to make sure you got the agreement. Call me if you have any questions: [EXTENSION]"
- **Hour 72**: Final call: "I'm following up on that agreement. Do you still want to move forward?"

**Prevention**:
- Use email + SMS (redundancy)
- Test all links before sending
- Set calendar reminder for follow-up

---

#### ISSUE #4: Specialist Not Following Scripts

**Symptom**: CRM shows inconsistent language, clients complaining about tone

**Root Cause**:
- Specialist thinks scripts are "too stiff"
- Specialist doesn't understand why scripts matter
- Specialist making up their own approach

**Solution**:
- Training review: Explain why scripts exist (consistency, tested language, legal compliance)
- Role-play with scripts until natural
- Record their calls and review together
- Pair with top performer for observation

**Prevention**:
- Monthly script updates and training
- Share conversion data that shows script effectiveness
- Frame scripts as "guidance, not rigid"

---

#### ISSUE #5: Qualifying Questions Skipped

**Symptom**: CRM shows incomplete qualification info, decision made without all 5 questions

**Root Cause**:
- Specialist rushing to close
- Specialist assumes they know the answer
- Specialist uncomfortable asking certain questions

**Solution**:
- Quality audit: Review 5+ recent calls
- Identify which questions are being skipped
- 1-on-1 coaching on those specific questions
- Require complete Tier 1 CRM fields before ANY case decision

**Prevention**:
- CRM system should block "Case Decision" field unless all 5 questions answered
- Weekly QA spot checks
- Incentivize complete qualification (bonus includes data accuracy)

---

#### ISSUE #6: Low Sign-On Rate (Below 50%)

**Symptom**: Many qualified leads not converting to signed clients

**Root Cause**:
- Weak closing technique
- Not addressing objections effectively
- Rushing through case summary
- Not confident in case quality

**Solution**:
- Review recorded calls for closing
- Identify where objections are coming up
- Practice objection responses
- Build up confidence with attorney on case strength before presenting to lead
- Consider if you're qualifying correctly (maybe "qualified" cases aren't actually that strong)

**Prevention**:
- Weekly role-plays on closing
- Analyze top performer's closing calls
- Monthly conversion rate review

---

#### ISSUE #7: GHL Sequences Not Triggering

**Symptom**: Leads not receiving follow-up calls/emails/SMS on schedule

**Root Cause**:
- Automation setup incorrect in CRM/marketing platform
- Manual entries missing trigger fields
- System glitch or downtime
- Leads incorrectly flagged as "signed" before sequence runs

**Solution**:
- Test automation manually: submit form, verify Day 0 emails/SMS/calls trigger
- Check CRM automation rules are correctly built
- Review leads: any showing "signed" but aren't actually? Fix in CRM
- Have IT/platform support audit automation setup

**Prevention**:
- Daily check: "Did all Day 0 sequences trigger for today's leads?"
- Weekly spot audit of 5 random leads' GHL sequences
- Monthly full automation review with platform manager

---

### 9.2 Escalation Path

**For Issues You Can't Resolve**:

1. **Intake Specialist** encounters issue → Tries solution from SOP
2. **Intake Specialist** documents issue → Logs in CRM with "Manager Review" flag
3. **Intake Lead Manager** reviews within 24 hours
4. **Intake Lead Manager** decides:
 - Can fix themselves (coaching, CRM adjustment, tech fix) OR
 - Requires attorney input (case viability question) OR
 - Requires IT/platform support (automation glitch)
5. **Escalation**: Contact relevant support person with issue details + attempted solutions
6. **Resolution**: Log resolution in CRM for future reference

---

## APPENDIX

### A. Qualification Score Reference

```
CASE SCORING RUBRIC
\===================

INJURY SEVERITY (2 points max)
- 2 pts: Hospital visit, ongoing treatment, lost work time
- 1 pt: Medical treatment sought, some ongoing issues
- 0 pts: Minor injury, self-resolved, no treatment

LIABILITY (2 points max)
- 2 pts: Clear negligence, multiple witnesses
- 1 pt: Likely negligence, some evidence
- 0 pts: Pure accident, unclear/own fault

TIMING (2 points max)
- 2 pts: <3 months old
- 1 pt: 3-18 months old
- 0 pts: >2 years old

SOLVENCY (2 points max)
- 2 pts: Insured defendant/business
- 1 pt: Unknown but likely insured
- 0 pts: Uninsured/uncollectable

PRIOR REP (2 points max)
- 2 pts: None
- 1 pt: Consulted but not hired
- 0 pts: Already represented

TOTAL SCORE: Add all points
8-10 = STRONG TAKE
5-7 = QUALIFIED TAKE
3-4 = MAYBE (investigate)
0-2 = PASS (refer)
```

---

### B. Referral Partners Directory

**Maintain this list and update quarterly:**

```
WORKERS' COMPENSATION SPECIALIST
Name: [NAME]
Firm: [FIRM]
Phone: [PHONE]
Email: [EMAIL]
Notes: Handles all WC claims, fast turnaround
Send Rate: [How often you refer]

MEDICAL MALPRACTICE SPECIALIST
Name: [NAME]
Firm: [FIRM]
Phone: [PHONE]
Email: [EMAIL]
Notes: Complex cases, high-value settlements
Send Rate: [How often you refer]

EMPLOYMENT LAW SPECIALIST
Name: [NAME]
Firm: [FIRM]
Phone: [PHONE]
Email: [EMAIL]
Notes: Wrongful termination, discrimination
Send Rate: [How often you refer]

[Add 2-3 more as needed for your practice area]
```

---

### C. Retainer Agreement Checklist

Before sending any retainer, verify:

```
☐ Client name spelled correctly
☐ Firm name and address correct
☐ Fee percentage correct ([FEE %])
☐ Contingency language clear
☐ Date field blank for client to fill
☐ Signature lines ready
☐ DocuSign/HelloSign link working
☐ HIPAA release form attached
☐ Case type matches template version
☐ No typos or formatting issues
```

---

### D. Onboarding Checklist (Post-Signing)

Once retainer is signed:

```
IMMEDIATE (Within 1 hour):
☐ Confirm receipt in CRM
☐ Mark client as "SIGNED" status
☐ Remove from GHL sequences
☐ Send Welcome Email
☐ Log time of signing
☐ Assign to case attorney

WITHIN 24 HOURS:
☐ Attorney contacts client for intake call
☐ Confirm medical records authorization
☐ Begin records request process

WITHIN 1 WEEK:
☐ Complete initial investigation
☐ Identify all defendant parties
☐ Research insurance information
☐ Create case file
☐ Schedule first case update call with client

WITHIN 2 WEEKS:
☐ Send demand letter to insurance
☐ Provide case status update to client
☐ Establish communication schedule
```

---

### E. Compliance & Legal Notes

**Important reminders**:
- Verify the firm is licensed in the state where the case would be filed
- Have your attorneys confirm all scripts, texts and emails comply with your state bar's rules
- Provide any disclosures your state requires before a contingency agreement is signed (in Florida, the Statement of Client's Rights under Rule 4-1.5(f))
- Send texts only to people who gave consent, and honor STOP replies
- No false/misleading statements about case outcomes
- Honor all statute of limitations deadlines
- Maintain attorney-client privilege in all communications
- Do not contact leads who request "do not call"
- Comply with TCPA (Telephone Consumer Protection Act) for SMS
- Document all client interactions for potential malpractice defense
- Annual training on ethics, confidentiality, consumer protection laws

---

## DOCUMENT CONTROL

| Version | Date | Author | Change Summary |
|---------|------|--------|-----------------|
| 1.0 | [DATE] | [NAME] | Initial SOP Creation |

---

**Next Review Date**: [DATE + 90 days]

**Questions or Updates**: Contact [Intake Lead Manager Name] at [EMAIL/PHONE]

---

**END OF 