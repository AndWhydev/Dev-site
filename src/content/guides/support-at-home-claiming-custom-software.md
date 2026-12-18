---
layout: answer
title: "How do I add Support at Home claiming to custom aged care software?"
metaTitle: "Add Support at Home Claiming to Custom Aged Care Software"
description: "How custom aged care software claims Support at Home in Australia: ACPP CSV import, a claiming partner, or a direct Services Australia B2G integration."
eyebrow: "Integration guide"
category: australia
published: 2026-12-14
updated: 2026-12-14
summary: "Pick the lightest route that fits. Custom software can export invoices as a CSV for the Aged Care Provider Portal with no government integration at all, or pass claims to a provider already listed by Services Australia. A direct business to government (B2G) integration means registering as a developer, building to Services Australia's specifications and passing integration testing first."
method:
  - "Claiming rules come from Services Australia's Claim for Support at Home services page (updated 12 November 2026) and Support at Home Program for aged care providers page (updated 1 December 2025), and from the department's claim and payment process page and Support at Home provider training module 4 (August 2026 edition), all read on 14 December 2026."
  - "Developer steps come from Services Australia's Get started as a software developer page, which covers Aged Care Online claiming. We could not open Services Australia's aged care software developer page or the department's B2G developer portal, so this page makes no claim about their contents."
  - "Vendor and API release details come from Services Australia's Software for aged care online claiming list (updated 24 November 2025) and the department's Digital Transformation slides of 20 November 2025, 18 March 2026 and 2 July 2026. Tyro Health details come from a 27 October 2025 IT Brief article based on Tyro Health's own announcement."
  - "Build ranges come from our API integration cost guide: typical effort at Australian agency day rates, AUD, ex GST. They are ranges, not quotes, and exclude any fees a claiming partner or software vendor charges. The worked example is hypothetical."
  - "This page is general information about software integration, not billing, legal or compliance advice. Check the Support at Home program manual and your own obligations."
faqs:
  - q: "Can our in house system claim Support at Home without an integration?"
    a: "Yes. The Aged Care Provider Portal accepts invoices entered by hand or imported as a CSV file, and Services Australia says a CSV can hold up to 10,000 line items. Your system can produce that file and a staff member uploads it and presses claim. You still need individual PRODA accounts for the people who use the portal."
  - q: "How often can we claim Support at Home?"
    a: "As often as suits you, within limits. The department says that from December 2025 providers can choose how often to claim for ongoing services, from daily to quarterly. In the Aged Care Provider Portal you can claim submitted invoices at most once a day, and only when no earlier claim is still pending approval."
  - q: "What is the deadline for Support at Home claims?"
    a: "For ongoing services, 60 days after the last day of the quarter. The department lists 30 May, 29 August, 29 November and 28 February as the quarterly deadlines. Short term pathways have 60 days after the episode ends, and departures 60 days after the exit date. Late claims need a reason and evidence."
  - q: "Do we upload evidence with every Support at Home claim?"
    a: "No. Services Australia says you don't need to upload evidence for every invoice item, but you must keep records for everything you claim. Items marked as requiring information need documents, and bulk document uploads are matched to invoice items by file name. Higher tier assistive technology and home modification claims need a final invoice including GST, itemised where it covers more than one item."
  - q: "Who calculates the participant contribution?"
    a: "Services Australia does. The department says it calculates the contribution when it processes the claim, deducts it from the participant's budget and confirms the amount due, so the provider can invoice the participant directly. Your software should read that amount back rather than calculate its own."
  - q: "Are the My Aged Care Client APIs the same as claiming?"
    a: "No. The department's B2G team released the Client APIs on 29 June 2026, covering referral management, client management, support plans and assessments, so My Aged Care information can flow into provider systems. Claiming runs through Services Australia's channel. Many providers will want both, and each has its own approval process."
sources:
  - title: "Claim for Support at Home services"
    url: "https://www.servicesaustralia.gov.au/claim-for-support-home-services"
    publisher: "Services Australia"
  - title: "Support at Home Program for aged care providers"
    url: "https://www.servicesaustralia.gov.au/support-home-program-for-aged-care-providers"
    publisher: "Services Australia"
  - title: "Get started as a software developer"
    url: "https://www.servicesaustralia.gov.au/get-started-software-developer"
    publisher: "Services Australia"
  - title: "Software for aged care online claiming"
    url: "https://www.servicesaustralia.gov.au/software-for-aged-care-online-claiming?context=20"
    publisher: "Services Australia"
  - title: "Support at Home claim and payment process"
    url: "https://www.health.gov.au/node/53339"
    publisher: "Department of Health, Disability and Ageing"
  - title: "Support at Home provider training module 4: claiming and payment arrangements"
    url: "https://www.health.gov.au/sites/default/files/2026-08/support-at-home-provider-training-module-4-claiming-and-payment-arrangements.pdf"
    publisher: "Department of Health, Disability and Ageing"
  - title: "Digital Transformation Tech Talk, 20 November 2025 (slides)"
    url: "https://www.health.gov.au/sites/default/files/2025-12/digital-transformation-tech-talk-20-november-2025-presentation-slides.pdf"
    publisher: "Department of Health, Disability and Ageing"
  - title: "Digital Transformation Tech Talk, 18 March 2026 (slides)"
    url: "https://www.health.gov.au/sites/default/files/2026-03/digital-transformation-tech-talk-18-march-2026-presentation-slides.pdf"
    publisher: "Department of Health, Disability and Ageing"
  - title: "Digital Transformation Sector Partners, 2 July 2026 (slides)"
    url: "https://www.health.gov.au/sites/default/files/2026-07/digital-transformation-sector-partners-slide-presentation-2-july-2026.pdf"
    publisher: "Department of Health, Disability and Ageing"
  - title: "Tyro Health unveils digital platform for home aged care reform"
    url: "https://itbrief.com.au/story/tyro-health-unveils-digital-platform-for-home-aged-care-reform"
    publisher: "IT Brief Australia"
related:
  - title: "Aged care software in Australia"
    href: "/solutions/aged-care-software"
  - title: "How do I add Medicare and health fund claiming to custom software?"
    href: "/guides/integrate-medicare-health-fund-claiming-custom-software"
  - title: "API integration cost in Australia"
    href: "/guides/api-integration-cost-australia"
  - title: "NDIS provider software"
    href: "/solutions/ndis-provider-software"
  - title: "Software maintenance cost"
    href: "/guides/software-maintenance-cost"
service:
  title: "API development"
  href: "/services/api-development"
---

## Which claiming route should custom aged care software use?

**Choose by how many claims you make and whether you plan to sell the software to other providers.** Services Australia accepts Support at Home claims through two channels: its Aged Care Provider Portal (ACPP), and integrated business to government (B2G) software. Custom software can reach either one in four ways.

| Your situation | Usually the best route |
|---|---|
| A provider on AlayaCare, Brevity, CareMaster or similar, wanting a custom rostering, family or reporting tool | Leave claiming in the platform and build around it |
| A provider with its own client and rostering system, a few hundred participants, staff happy to upload a file | Export invoices as an ACPP CSV, upload and claim in the portal |
| A custom system where staff should never touch the portal | A claiming partner that already lodges with Services Australia, connected by API |
| Aged care software you will sell to other providers | A direct B2G integration with Services Australia, tested before any live claim |

The CSV route is the one most guides skip. It needs no developer registration and no integration testing, because a person still signs in to the ACPP and submits the claim. For a single provider it is often the sensible first release, with a full integration later if volume justifies it. Our [aged care software](/solutions/aged-care-software) page covers what else a provider system has to handle under the new Aged Care Act.

## What does each claiming route involve?

**The routes differ in who holds the government connection and who fixes rejected claims.** What each source says, checked on 14 December 2026:

| Route | What the source says | What your software does |
|---|---|---|
| ACPP, entered by hand | Staff create invoices in the portal; each user needs an individual PRODA account (Services Australia) | Nothing, beyond reports staff key from |
| ACPP, CSV import | Up to 10,000 line items per CSV, which the portal separates into invoices of up to 500 items; dates as YYYY-MM-DD; no quotation marks, commas or negative amounts (Services Australia) | Produces a clean CSV and reads the outcome back from staff or the payment statement |
| A listed software provider | Services Australia lists developers with web services ready software and marks which support Support at Home; the list is not complete and was last updated 24 November 2025 | Sends claims through that provider's product or API |
| Tyro Health's aged care platform | Described in October 2025 as a single channel for Support at Home claims and payments, with an API and a web portal for providers not yet integrated (IT Brief, from Tyro Health's announcement) | Calls the partner's API with claim lines and stores the results |
| Direct B2G integration | Services Australia's developer process: registration, an Interface Agreement, integration testing and a Notice of Integration | Implements the claiming web services itself and handles every response |

Names on the Services Australia list marked for Support at Home include AlayaCare, Brevity, CareMaster Global, Leecare Solutions and Tyro Health. Services Australia says it only lists developers that agreed to be published, can't guarantee the list is accurate or complete, and doesn't endorse any of them. Confirm a partner's current status and fees directly before you design around it.

## What must every claim line contain?

**One service, on one date, with the identifiers and units Services Australia validates against the participant's approval and budget.** The department's training module says a line must relate to a single service delivered on a single date, so three cleaning visits are three lines, not one. A checklist drawn from that module and the department's claim and payment page:

- [ ] Participant identifier.
- [ ] Provider identifier, claimed through the relevant service delivery branch's National Approved Provider System (NAPS) Service ID.
- [ ] Service identifier: service type, service, third party indicator where a subcontractor delivered it, service unit type and unit price.
- [ ] Quantity of units delivered. Most services are per hour, some per meal or per trip, and part hours go in 15 minute increments.
- [ ] Date of service, after delivery. The department says you must not claim for a service you have not delivered.
- [ ] Extra fields for some claims, such as assistive technology and home modifications, home maintenance expenses, nursing care consumables and indirect transport.
- [ ] The agreed unit price and the units actually delivered, even if that exceeds the remaining budget. Services Australia pays up to the budget left and the provider decides how to manage any overspend.

Before paying, Services Australia checks that the participant is a valid My Aged Care client with a current classification, is approved for the service, has budget or other funding, has no overlapping excluded claim type and is within an active claim period. Your software should run the same checks before a line leaves the building, because each failure is a line someone fixes by hand.

### Worked example: CSV volume for a mid sized provider

**Hypothetical figures, to show how the CSV limits play out.** Say a provider has 400 participants on ongoing services and each receives an average of 12 service lines a month.

- Lines per month: 400 × 12 = 4,800 lines.
- That is under the 10,000 line limit for one CSV, so one monthly upload works.
- On import the portal separates lines into invoices of up to 500 items: 4,800 ÷ 500 = 9.6, so 10 invoices, all from one file.
- One participant's 1 hour 45 minutes of cleaning is 1.75 hours, a quantity of 1.75 at the hourly rate. At a hypothetical agreed price of $80 an hour, that line is 1.75 × $80 = $140.

If the same provider claimed weekly instead, each upload would be roughly a quarter of that. Volume alone rarely forces a full integration; the case for one is usually staff time on rejections and the risk of keying errors.

## When are claims due and when are they paid?

**Claims can go in as often as daily, are due 60 days after each quarter, and Services Australia expects to pay within 7 days.** The timing rules your software's scheduling and alerts should follow:

| Rule | What the source says |
|---|---|
| Claim frequency | From December 2025, providers choose how often to claim ongoing services, from daily to quarterly (department) |
| Claim limit in the ACPP | Submitted invoices can be claimed at most once a day, and only with no claim pending approval (Services Australia) |
| Ongoing services deadline | 60 days after the last day of the quarter: 30 May, 29 August, 29 November and 28 February (department) |
| Short term pathways | 60 days after the end of the episode or allocation period (department) |
| Participant exits | Up to 60 days after the exit date (department) |
| Late claims | Lodged after day 61 with a reason, keeping evidence; a Services Australia delegate decides (training module) |
| Processing | Services Australia expects to process and pay within 7 days, in arrears (department) |
| Care management | 10% of each participant's quarterly budget is pooled into the provider's care management account on the first day of each quarter (department) |

While a claim is pending approval, Services Australia says invoices in it can't be amended, and the department says no further claim can be submitted until it is approved. Build your claim run so a stuck claim raises an alert rather than silently blocking the next cycle.

## Who handles participant contributions?

**Services Australia calculates the contribution, deducts it from the budget and tells you the amount to invoice the participant.** The department says the provider then invoices the participant directly, and the monthly statement must show the contribution for each service and the month's total. In practice, your software should read the contribution back from the payment statement or the partner's API and use that figure, rather than calculate its own and risk a mismatch.

Contribution rules change. The department's July 2026 sector partners slides record signed amendments to the personal care contribution taking effect on 1 October 2026. A system that hard codes contribution rates goes wrong the next time that happens.

## What does a direct Services Australia integration involve?

**Registration as a software developer, a legal agreement, a build to the aged care claiming specifications and passing integration testing before any live claim.** Services Australia's general developer process, which covers Aged Care Online claiming:

1. An authorised officer, such as a director, creates an individual PRODA account.
2. They register the organisation in the Health Systems Developer Portal. Services Australia reviews the request.
3. Sign in and accept the Interface Agreement, which Services Australia calls a legal contract between your organisation and the agency.
4. Invite developers to the portal.
5. Build. Services Australia says there is no set development timeframe, and its Online Technical Support team helps.
6. Test in house, then book integration testing through the portal. The software must pass every test.
7. Receive a Notice of Integration. Only then can the product transmit claims.
8. Each provider using the product registers with Services Australia, including the aged care web services form.

The department's training module says the aged care APIs are on a vendor test environment, with specifications in the Health Systems Developer Portal. Services Australia frames the B2G channel as software bought from an independent software developer, so if you are a provider building for yourself, ask Online Technical Support early whether you can register as your own developer.

The government side was still settling in late 2025. The department's November 2025 slides said Services Australia had certified applications for 26 vendors, was soft launch testing Support at Home claims with a select group of developers, and had released a sample Support at Home invoice CSV. Expect the specifications to keep moving, and budget for it.

### Claiming is not the only government API

The department runs its own B2G APIs, separate from Services Australia's claiming. Its July 2026 slides say the Client APIs were released on 29 June 2026, covering referral management, client management, support plans and assessments, and group integrations into conformance tiers: client management and support plans first, then referrals and assessments, then provider management, quality indicators and registered nurses. A provider system that wants My Aged Care referrals flowing in and claims flowing out deals with both agencies.

## What does it cost?

**A CSV export usually sits in our one way sync range of $5k to $18k (AUD, ex GST); a partner integration that sends claims and reads results back sits in the two way range of $16k to $60k.** Both ranges come from our [API integration cost guide](/guides/api-integration-cost-australia). A direct B2G integration costs more than either, because each claiming service is built to Services Australia's specifications, every response has to be handled and integration testing must pass before a single claim is sent.

| Cost item | What to expect |
|---|---|
| ACPP CSV export from your system | One way sync band, $5k to $18k, plus staff time to upload and claim |
| Claiming partner integration | Two way sync band, $16k to $60k, plus the partner's own fees, which IT Brief's article did not state |
| Direct B2G integration | Above the two way band; most of the effort is error handling, reconciliation and testing |
| Services Australia developer registration | Its get started page lists no fees |
| Maintenance | About 15 to 20% of the build a year, as with other integrations; see our [software maintenance cost guide](/guides/software-maintenance-cost) |

The yearly cost is real here. The department's March 2026 roadmap listed a reset of Support at Home budgets and price caps for Support at Home services among its planned changes for 2026, and every change like that touches claim logic. Our [Medicare claiming guide](/guides/integrate-medicare-health-fund-claiming-custom-software) shows the same pattern in health: the partner route is cheaper to own unless claiming is part of a product you sell.

## How we approach a claiming integration

We would start by mapping every Support at Home claim type the provider makes, the volume per month and how many lines are rejected today, then check whether the current platform, a CSV export or a listed partner already covers it, because that is cheaper than owning a government connection. Where custom work is the right call, we scope the claim validation, reconciliation and rejection handling in a paid Discovery Audit and confirm the route with Services Australia or the partner before building. See our [API development](/services/api-development) service, and our [NDIS provider software](/solutions/ndis-provider-software) page for how the same budget and claim logic shows up in disability services.
