---
layout: answer
title: "Should a medical practice build its own AI scribe?"
metaTitle: "Build Your Own AI Scribe or Use Heidi or Lyrebird? (2026)"
description: "Most practices should buy an AI scribe, not build one. What Heidi and Lyrebird cost, what a custom scribe costs, and what the TGA's 2026 review means."
eyebrow: "Comparison"
category: compare
published: 2026-12-07
updated: 2026-12-07
summary: "Usually not. Scribes such as Heidi and Lyrebird cost much less than a build: Lyrebird's plan for 8 GPs and 4 nurses lists from A$1,099 a month plus GST. Building suits a group that needs its own templates, systems or hosting. Keep it to transcription and summaries: the TGA says diagnostic suggestions can make a scribe a medical device."
method:
  - "Lyrebird and Heidi plan details come from their Australian pricing pages, checked in December 2026. Lyrebird's clinic plans are listed per month, paid annually, plus GST. Heidi's page lists its plans but no prices."
  - "Usage prices for AWS and Claude are each vendor's published US dollar list prices, checked in December 2026. AWS shows US East (N. Virginia) prices and says rates vary by region."
  - "Build ranges come from our AI development cost guide. Maintenance is assumed at 15 to 20% of the build a year."
  - "The yearly comparison is hypothetical arithmetic for an 8 GP clinic seeing 100 consults per GP a week for 48 weeks, at an assumed US$0.66 per Australian dollar. It is not a quote."
  - "TGA points come from the TGA's published key points on its digital scribe review, reported on 16 October 2026. This page is general information, not regulatory or legal advice."
faqs:
  - q: "How much does an AI scribe cost in Australia?"
    a: "At the time of writing, Lyrebird lists a free plan, a Pro plan at A$160 a month billed annually (A$1,920 a year), and clinic plans from A$299 to A$1,649 a month plus GST, paid annually. Lyrebird also lists a Best Practice Free plan with unlimited consult notes for practices on Best Practice. Heidi lists Free, Clinician, Practice and Enterprise plans but publishes no prices on its Australian pricing page, so ask its sales team."
  - q: "Is Heidi or Lyrebird a medical device?"
    a: "The TGA has not said. Its review looked at 12 scribes, including Heidi Health and Lyrebird Health, and found 8 had functions likely to meet the medical device definition, 2 needed more information and 2 appeared unlikely to be devices. The TGA did not publish which product fell into which group. Ask your vendor which features it treats as regulated and how it has assessed them."
  - q: "Do we need patient consent to use an AI scribe?"
    a: "Yes. AHPRA says practitioners should get informed consent and ideally note the patient's response in the record, and warns there may be criminal implications if a consultation is recorded without consent. RACGP says GPs must get consent before using a scribe, in writing if your medical defence organisation advises it."
  - q: "Can we keep AI scribe data in Australia?"
    a: "Often, but check each product and plan. Lyrebird's pricing page lists Australian data hosting on its Enterprise plan and does not state hosting for its other plans. A custom scribe can be built in an Australian cloud region, but check each service's regional availability first: AWS's HealthScribe pricing page lists only US East (N. Virginia)."
  - q: "Can we build a scribe on ChatGPT or Claude?"
    a: "Not through the consumer chat apps. The OAIC recommends, as best practice, not entering personal information, particularly sensitive information, into publicly available AI chatbots. A custom scribe would call a model through a business API under terms that suit health information, with data flows, storage location and retention documented before any patient audio goes through it."
  - q: "When does building our own AI scribe make sense?"
    a: "When a group has needs no product meets after asking the vendors: letters or care plans in its own formats across many clinicians, several clinical systems, hosting it must control, or a scribe it plans to sell. For a single clinic on Best Practice or a similar system, a subscription is almost always cheaper."
sources:
  - title: "Digital scribe review outcomes: key points"
    url: "https://www.tga.gov.au/node/599816"
    publisher: "Therapeutic Goods Administration"
  - title: "Eight of 12 AI scribes may be medical devices, TGA finds"
    url: "https://medicalrepublic.com.au/eight-of-12-ai-scribes-may-be-medical-devices-tga-finds/130085"
    publisher: "Medical Republic"
  - title: "Artificial intelligence (AI) scribes"
    url: "https://www.racgp.org.au/running-a-practice/technology/artificial-intelligence-ai/artificial-intelligence-ai-scribes"
    publisher: "RACGP"
  - title: "Meeting your professional obligations when using Artificial Intelligence in healthcare"
    url: "https://www.ahpra.gov.au/Resources/Artificial-Intelligence-in-healthcare.aspx"
    publisher: "Ahpra"
  - title: "Guidance on privacy and the use of commercially available AI products"
    url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products"
    publisher: "Office of the Australian Information Commissioner"
  - title: "Pricing"
    url: "https://www.lyrebirdhealth.com/au/pricing"
    publisher: "Lyrebird Health"
  - title: "Pricing"
    url: "https://www.heidihealth.com/au/pricing"
    publisher: "Heidi Health"
  - title: "AWS HealthScribe pricing"
    url: "https://aws.amazon.com/healthscribe/pricing/"
    publisher: "Amazon Web Services"
  - title: "Amazon Transcribe pricing"
    url: "https://aws.amazon.com/transcribe/pricing/"
    publisher: "Amazon Web Services"
  - title: "Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    publisher: "Anthropic"
related:
  - title: "GP practice software"
    href: "/solutions/gp-clinic-software"
  - title: "AI in healthcare: privacy, TGA rules and My Health Record"
    href: "/solutions/ai-in-healthcare"
  - title: "Recording laws for AI meeting and transcription tools"
    href: "/guides/ai-meeting-transcription-recording-laws"
  - title: "What LLMs cost to run"
    href: "/guides/llm-running-costs"
  - title: "AI development cost in Australia"
    href: "/guides/ai-development-cost-australia"
service:
  title: "LLM integration services"
  href: "/services/llm-integration"
---

## Should you build or buy an AI scribe?

**Buy one unless your practice needs something no scribe product does after you have asked the vendors.** Listening to a consult, transcribing it and drafting a note is a solved problem, sold at a price a single clinic cannot match by building.

| Your practice needs | Better fit |
|---|---|
| Consult notes, referral letters and care plans in standard formats | A scribe subscription |
| Notes written into Best Practice | A scribe with a Best Practice integration (Lyrebird lists one) |
| Australian data hosting, SSO and custom integrations | Ask about enterprise plans first (Lyrebird's Enterprise plan lists all three) |
| Letters, reports or care plans in formats your group designed, across many clinicians | Custom templates on a product, or a custom scribe |
| One scribe across clinics running different clinical systems | Custom scribe or custom integration layer |
| A scribe you plan to sell to other practices | Custom build, with TGA advice from day one |

## What do Heidi and Lyrebird cost?

**Lyrebird publishes its Australian prices; Heidi does not.** Lyrebird's pricing page, checked in December 2026, lists:

| Lyrebird plan | Listed price | What the page says is included |
|---|---|---|
| Free | $0 | 50 transcribe or dictate actions and 10 document actions a month |
| Best Practice Free | $0, included via Best Practice | Unlimited consult notes, 10 document actions a month, 20 care plans |
| Pro | A$160 a month, A$1,920 billed annually | Unlimited notes, documents and care plans, all integrations |
| Clinic Essentials | From A$299 a month plus GST, paid annually | 3 practice nurse seats |
| Clinic Starter | From A$799 a month plus GST, paid annually | 3 nurse seats, 4 Pro GP seats |
| Clinic Standard | From A$1,099 a month plus GST, paid annually | 4 nurse seats, 8 Pro GP seats |
| Clinic Premium | From A$1,649 a month plus GST, paid annually | Unlimited nurse seats, 14 Pro GP seats |
| Enterprise | Custom | Australian data hosting, SSO, custom EMR integrations on request |

Heidi's Australian pricing page lists Free, Clinician, Practice and Enterprise plans, with a 14 day free trial on Clinician, but no prices. Ask Heidi's sales team for a quote, including where your data would be hosted, before comparing.

## What does building your own scribe cost?

**Expect a production build in the $50,000 to $150,000 (AUD, ex GST) band, then usage, hosting and maintenance every year.** That is the range our [AI development cost guide](/guides/ai-development-cost-australia) gives for a production AI system covering one or two use cases. A scribe sits toward the top once you add live audio capture in the consult room, note and letter templates, a review screen, consent capture, an approved clinical system integration and Australian hosting.

The AI itself is cheap per consult. Hypothetical arithmetic for one 15 minute consult, using US dollar list prices checked in December 2026:

| Item | Assumption | Cost |
|---|---|---|
| Live transcription | Amazon Transcribe streaming, US$0.01 a minute (US East example price) | 15 x US$0.01 = US$0.150 |
| Note drafting, input | 6,000 tokens to Claude Sonnet 5.5 at US$2 per million | 6,000 x US$2 / 1,000,000 = US$0.012 |
| Note drafting, output | 1,000 tokens at US$10 per million | 1,000 x US$10 / 1,000,000 = US$0.010 |
| **Total per consult** | | **US$0.172** |

Managed medical services cost more. AWS HealthScribe, which transcribes and drafts clinical notes in one service, lists US$0.10 a minute, so the same consult costs 15 x US$0.10 = US$1.50. At 400 consults a month, that is US$600 per GP a month, far more than Lyrebird's Pro plan. Our guide to [what LLMs cost to run](/guides/llm-running-costs) covers caching and model choice, which move the token line further.

## How do the yearly costs compare?

**For an 8 GP clinic, the subscription is roughly four to five times cheaper a year on these numbers.** Hypothetical arithmetic, all ex GST, for 8 GPs seeing 100 consults each a week for 48 weeks (8 x 100 x 48 = 38,400 consults):

| | Lyrebird Clinic Standard | Custom scribe, A$100,000 build |
|---|---|---|
| Subscription | 12 x A$1,099 = A$13,188 | None |
| Build spread over 3 years | None | A$100,000 / 3 = about A$33,333 |
| Maintenance at 15 to 20% | Included | A$15,000 to A$20,000 |
| Usage | Included | 38,400 x US$0.172 = US$6,605, about A$10,007 at US$0.66 |
| Hosting and monitoring | Included | Extra |
| **Rough yearly total** | **A$13,188** | **About A$58,340 to A$63,340, plus hosting** |

A$58,340 / A$13,188 is about 4.4, and A$63,340 / A$13,188 is about 4.8. A practice on Best Practice with the free Lyrebird plan pays nothing for consult notes, which widens the gap further.

## When is a custom scribe worth it?

**When the scribe is part of how a group delivers care across its own systems, not just how a GP writes notes.** Signs it might be:

1. Your group's specialists or allied health clinicians need letters, reports or care plans in formats no product supports well.
2. Clinics run different clinical systems and you want one scribe, one template library and one audit trail.
3. Your board or a contract requires audio and notes held in an Australian region the group controls, and vendor enterprise plans don't meet that.
4. You want scribe output feeding other workflows, such as recalls, referrals or group reporting.
5. You plan to sell the scribe to other practices.

Often the better answer is custom work around a product: keep the scribe, and build the recall, reporting or referral layer that uses its notes. Our [GP practice software](/solutions/gp-clinic-software) page covers where custom work usually pays in general practice, including integration through Best Practice's partner program.

## Is a custom AI scribe a medical device?

**It can be. The TGA says pure transcription, summarising and administrative functions are unlikely to be devices, but functions that generate clinical conclusions or recommendations may be.** Its digital scribe review found about 100 suppliers in Australia, received 40 survey responses and looked closely at 12 products. Of those 12:

| TGA finding | Products |
|---|---|
| Functions likely to meet the medical device definition | 8 |
| More information needed | 2 |
| Unlikely to be medical devices on available information | 2 |
| Suppliers who said their own product was a device | 0 |

The TGA also said disclaimers alone don't decide whether a product is a medical device, and that it will run targeted, risk based compliance activity. It did not test safety or performance or assess privacy.

What this means for a build:

- [ ] **Keep the scope to transcription and summaries.** Features that analyse clinical information, prioritise findings or suggest diagnoses, tests or treatments are where device status comes in.
- [ ] **Check the clinical decision support exemption before adding insights.** The TGA describes conditions: the only purpose is recommending to a health professional, it doesn't replace clinical judgement, it doesn't analyse data from another medical device, and it shows how each recommendation was made. Exempt software is still regulated.
- [ ] **Don't rely on a disclaimer.** A "not a medical device" line in your terms won't settle the question if the features say otherwise.
- [ ] **Get regulatory advice early,** especially if you plan to sell the scribe.

RACGP's AI scribe fact sheet, last updated in June 2026 before the review was reported, says scribes used in general practice aren't regulated by the TGA because they have no therapeutic use. The TGA's review shows that holds only for scribes that stick to documentation. Our [AI in healthcare](/solutions/ai-in-healthcare) page covers where TGA rules apply to other clinical AI.

## What must a practice do either way?

**The obligations sit with the practitioner and the practice, whether you buy or build.** AHPRA says the practitioner remains responsible for safe, quality care and for checking the accuracy of scribed records. A checklist drawn from AHPRA, RACGP and OAIC guidance:

- [ ] Get informed consent before the scribe listens, and note the response in the record (in writing if your medical defence organisation advises it).
- [ ] Follow state and territory recording laws. Our [recording laws guide](/guides/ai-meeting-transcription-recording-laws) explains how they differ.
- [ ] Have the clinician check every note for errors and omissions before it is finalised.
- [ ] Update the practice privacy policy to tell patients you use AI scribes.
- [ ] Know where audio and notes are processed and stored, and whether data leaves Australia.
- [ ] Ask whether the vendor uses your data for secondary purposes, such as training models.
- [ ] Have a fallback for when the scribe fails.

The OAIC says sensitive information generally requires consent to be handled, and flags the sensitivity of health information in particular. For a custom build, that means documenting data flows and retention before any patient audio goes through the system.

## How we approach a scribe project

We would usually start by testing the products against your templates and systems, because a subscription is the cheaper answer for most practices. Where a group's needs go beyond them, we scope a custom scribe or the layer around one in a paid Discovery Audit, keep it to documentation unless you have regulatory advice for more, and host in an Australian cloud region where the services you need are available. See our [private LLM deployment](/services/private-llm-deployment) service for how we host models for sensitive data.
