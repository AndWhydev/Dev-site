---
layout: answer
title: "Should a GP clinic build its own booking system instead of HotDoc or HealthEngine?"
metaTitle: "GP Clinic: Build Your Own Booking System or Use HotDoc?"
description: "Should an Australian GP clinic swap HotDoc or HealthEngine for its own booking system? Subscription prices, build and SMS costs, and Bp integration rules."
eyebrow: "Comparison"
category: compare
published: 2026-12-16
updated: 2026-12-20
summary: "Usually not. HotDoc charges a flat monthly rate per active practitioner with reminder and recall SMS included; its last published rate was $81 per doctor and its help pages give a $192 minimum. Your own system costs tens of thousands to build, pays for its own SMS, and needs Best Practice partner approval. Build around the booking product instead."
method:
  - "HotDoc prices come from its practice pricing page, read on 16 December 2026, and its support articles on minimum monthly fees and practitioner billing. The pricing page listed $81 per doctor and a $162 minimum, but HotDoc had taken it down by 20 December 2026; its GP page now says only that it charges a flat rate per practitioner. Two support articles updated on 16 September 2026, still live on 20 December 2026, say the minimum is $192. Treat $81 as the last published rate and ask HotDoc for a current quote."
  - "The $2.45 platform fee comes from Medical Republic's report of 28 August 2026, which quotes HotDoc's notice and a HotDoc spokesperson. Practice counts come from Medical Republic's 11 September 2026 feature, which cites company figures. HealthEngine's terms come from its practice homepage, read on 16 December 2026; it publishes no prices."
  - "Integration rules come from Best Practice's Partner Network, Approve third party integrations and Setup third party integrations knowledge base pages (the Bp Premier Orchid versions, checked on 20 December 2026), MedicalDirector's HotDoc marketplace page and its 2021 HealthEngine integration release, and HotDoc's Best Practice setup article, all read on 16 December 2026."
  - "SMS prices come from ClickSend's Australian pricing page, read on 16 December 2026 (AUD, excluding GST). Build ranges come from our booking system cost guide: indicative Australian market ranges, AUD, ex GST, not quotes. Both worked examples are hypothetical."
faqs:
  - q: "How much does HotDoc cost a GP clinic?"
    a: "HotDoc's pricing page listed $81 per doctor a month and $35 per allied health practitioner a month, ex GST, when we read it on 16 December 2026, with nurses, treatment rooms and admin free and no new patient fees. HotDoc has since taken that page down and no longer publishes the rate. It charges only for practitioners active on Online Bookings, Reminders or Recalls in the billing month. Its support articles, updated September 2026, describe a $192 minimum monthly fee per database, against $162 on the old pricing page, so ask for a written quote."
  - q: "How much does HealthEngine charge practices?"
    a: "HealthEngine does not publish practice prices. Its practice site invites you to book a demo and says there is no lock in contract. Ask for a written quote that covers bookings, reminders, recalls, forms, any AI receptionist and any payment fees, so you can compare it line by line with HotDoc and with a build."
  - q: "What is HotDoc's $2.45 platform fee?"
    a: "Medical Republic reported in August 2026 that from 1 October 2026 patients pay a $2.45 platform fee on transactions completed through HotDoc's payments product. A HotDoc spokesperson said it applies when the practice enables online payment for the appointment type the patient chooses, and that the 1.75% plus $0.30 processing fee would no longer apply. It does not apply to a booking with no online payment."
  - q: "Can our own booking app put appointments straight into Best Practice?"
    a: "Only through Best Practice's approved route. Best Practice lists appointment booking among the integrations that need Bp Partner Network membership, and says integrators that do not join will stop working in a future version. Joining means an application and approval process, and the practice then approves each partner in Bp Premier's third party integrations screen. Most clinics build on top of an already approved product instead."
  - q: "Do we own our patient data if we use HotDoc or HealthEngine?"
    a: "Your clinical record stays in your practice management system, but the booking platform also holds patient names, contact details and booking history. Read the data, export and exit terms before you sign. The ACCC case against HealthEngine, which led to a $2.9 million penalty in 2020, involved patient details passed to insurance brokers between 2014 and 2018."
  - q: "Is there a booking option between HotDoc and a full custom build?"
    a: "Yes. You can keep a booking product as the engine and build a branded front end or patient app on its API, if it offers one, or build recall and reporting tools that feed bookings into it. That keeps the vendor's Best Practice or MedicalDirector integration and its included SMS, and costs a fraction of replacing it."
sources:
  - title: "HotDoc for general practice"
    url: "https://practices.hotdoc.com.au/general-practice/"
    publisher: "HotDoc"
  - title: "Will I be charged the minimum monthly fee for all practices if we share a database?"
    url: "https://support.hotdoc.com.au/hc/en-gb/articles/10667243847065-Will-I-be-charged-the-minimum-monthly-fee-for-all-practices-if-we-share-a-database"
    publisher: "HotDoc Support"
  - title: "Will I be charged the minimum monthly fee for all practices if we are using separate databases?"
    url: "https://support.hotdoc.com.au/hc/en-gb/articles/10667789980313-Will-I-be-charged-the-minimum-monthly-fee-for-all-practices-if-we-are-using-separate-databases"
    publisher: "HotDoc Support"
  - title: "Does HotDoc charge for every practitioner I have at my practice?"
    url: "https://support.hotdoc.com.au/hc/en-gb/articles/9990738605209-Does-HotDoc-charge-for-every-practitioner-I-have-at-my-practice"
    publisher: "HotDoc Support"
  - title: "HotDoc new platform fee creates fear of patient co-payment"
    url: "https://www.medicalrepublic.com.au/hotdoc-new-platform-fee-creates-fear-of-patient-co-payment/128583"
    publisher: "Medical Republic"
  - title: "The battle for the GP digital front door"
    url: "https://www.medicalrepublic.com.au/the-battle-for-the-gp-digital-front-door/128987"
    publisher: "Medical Republic"
  - title: "Healthengine for practices"
    url: "https://practices.healthengine.com.au/?p=15995"
    publisher: "Healthengine"
  - title: "HealthEngine to pay $2.9 million for misleading reviews and patient referrals"
    url: "https://accc.gov.au/media-release/healthengine-to-pay-29-million-for-misleading-reviews-and-patient-referrals"
    publisher: "Australian Competition and Consumer Commission"
  - title: "HealthEngine ordered to pay $2.9m for misleading conduct"
    url: "https://www1.racgp.org.au/newsgp/professional/federal-court-orders-healthengine-to-pay-2-9m-for"
    publisher: "RACGP newsGP"
  - title: "Best Practice Software Partner Network"
    url: "https://kb.bpsoftware.net/bppremier/orchid/Management/PartnerNetwork.htm"
    publisher: "Best Practice Software"
  - title: "Approve third party integrations"
    url: "https://kb.bpsoftware.net/bppremier/Orchid/Integrations/DatabaseIntegration/ApproveThirdPartyIntegration.htm"
    publisher: "Best Practice Software"
  - title: "Setup third party integrations"
    url: "https://kb.bpsoftware.net/bppremier/Spectra/Integrations/DatabaseIntegration/SetupThirdPartyIntegration.htm"
    publisher: "Best Practice Software"
  - title: "HotDoc: online booking and patient engagement for practices"
    url: "https://www.medicaldirector.com/marketplace/hotdoc"
    publisher: "MedicalDirector"
  - title: "MedicalDirector and HealthEngine launch official integration"
    url: "https://www.medicaldirector.com/press/medicaldirector-and-healthengine-launch-official-integration"
    publisher: "MedicalDirector"
  - title: "How to enable Best Practice Jade/Saffron integration with HotDoc"
    url: "https://support.hotdoc.com.au/hc/en-gb/articles/360030857192"
    publisher: "HotDoc Support"
  - title: "ClickSend pricing for Australia"
    url: "https://clicksend.com/au/pricing/AU"
    publisher: "ClickSend"
related:
  - title: "GP clinic software in Australia"
    href: "/solutions/gp-clinic-software"
  - title: "How much does a booking system cost in Australia?"
    href: "/guides/booking-system-cost"
  - title: "How do I add Medicare and health fund claiming to custom software?"
    href: "/guides/integrate-medicare-health-fund-claiming-custom-software"
  - title: "Should a medical practice build its own AI scribe?"
    href: "/guides/build-own-ai-scribe-medical-practice"
  - title: "Specialist medical practice software"
    href: "/solutions/specialist-medical-practice-software"
service:
  title: "Custom app development"
  href: "/services/custom-app-development"
---

## Should a GP clinic replace HotDoc or HealthEngine with its own system?

**For a single clinic, almost never: three years of subscription usually costs less than the build alone, before SMS and maintenance.** The real choice is usually between keeping the booking product as it is and building something narrow around it.

| Your situation | Usually the best choice |
|---|---|
| One clinic, booking product works, staff happy | Keep it. Review the active practitioner count each quarter |
| One clinic, unhappy with fees or features | Compare HotDoc, HealthEngine and the booking tools your practice management system offers before you think about building |
| A group that wants one branded patient app across clinics | Keep a booking product as the engine and build the app on top, if the product's integration allows it |
| Recalls and chronic care reviews fall through the cracks | Build a recall workflow that books into the same appointment book; see our [GP clinic software](/solutions/gp-clinic-software) page |
| You are a software company selling booking to many practices | A full build, with Bp Partner Network membership and MedicalDirector integration planned from day one |

Two numbers explain why the booking products are hard to beat. Medical Republic reported in September 2026 that HotDoc is used by around 4,500 GP practices, HealthEngine by about 1,500 and AutoMed by roughly 1,000, citing company figures. The same feature says Best Practice holds about 80% of the GP practice management market. A product connected to that many clinics has already paid for the integration work a single clinic would have to fund alone.

## What do HotDoc and HealthEngine actually charge?

**HotDoc charges a flat rate per practitioner with no new patient fees, but has stopped publishing the rate; HealthEngine publishes no prices.** What each vendor's own pages said when we read them on 16 December 2026, with HotDoc's later changes noted:

| Item | HotDoc | HealthEngine |
|---|---|---|
| Doctors | $81 per doctor a month, ex GST (last published rate; pricing page taken down by 20 December 2026) | Not published; book a demo |
| Allied health | $35 per practitioner a month | Not published |
| Nurses, treatment rooms, admin | Free | Not published |
| New patients | No new patient fees | Not published |
| Minimum | $192 per database in support articles updated September 2026; the old pricing page showed $162 | Not published |
| MedicalDirector Helix practices | $199 a month, unlimited practitioners | Not published |
| SMS | Unlimited for Reminders, Recalls and Forms; Broadcast at $0.04 per SMS | Not published |
| Contract | No lock in contract, cancel any time | No lock in contract |
| Practice systems | Best Practice, MedicalDirector and Zedmed, or standalone | Says it works with more than 30 practice management systems |

HotDoc only bills practitioners who are active on Online Bookings, Reminders or Recalls in the billing month, so a locum who takes no online bookings costs nothing. Where several clinics share one database, HotDoc's support article says the minimum is charged once; with separate databases it is charged per database.

One more fee belongs in the comparison. Medical Republic reported on 28 August 2026 that from 1 October 2026 patients pay a $2.45 platform fee on transactions completed through HotDoc's payments product. A HotDoc spokesperson said it applies only when the practice turns on online payment for the appointment type the patient picks, and that the 1.75% plus $0.30 processing fee would no longer apply. If you never take payment through HotDoc, it does not touch you; if you do, your patients pay it, not the practice.

## What would our own booking system cost instead?

**More than a subscription for any single clinic, and usually more for a group too, once you add SMS and maintenance.** Our [booking system cost guide](/guides/booking-system-cost) puts a custom front end on an existing platform at $10,000 to $30,000 and a multi location booking system with rosters, deposits and payments at $40,000 to $90,000 (AUD, ex GST), with maintenance at roughly 15 to 20% of the build a year. Those are indicative market ranges, not quotes.

SMS is the line clinics forget. HotDoc includes reminder and recall SMS. A system you own pays per message: ClickSend lists $0.072 per SMS to Australian numbers at its lowest tier and $0.057 at its top published tier, in AUD excluding GST.

### Worked example: one clinic with six GPs

**Hypothetical figures, to show the shape of the comparison.** Six GPs and two allied health practitioners, all active on bookings and reminders. Each GP sees 20 patients a day on 20 days a month.

HotDoc, at its last published rates:

- 6 × $81 = $486, plus 2 × $35 = $70, so $556 a month ex GST.
- $556 × 12 = $6,672 a year. Over three years, $6,672 × 3 = $20,016.
- If HotDoc now charges more, say a hypothetical $96 per doctor (half its $192 minimum), the month is 6 × $96 + 2 × $35 = $576 + $70 = $646, and three years is $646 × 36 = $23,256.

Your own system, at a hypothetical $40,000 build:

- Appointments: 6 × 20 × 20 = 2,400 a month. One reminder each at $0.072 = 2,400 × $0.072 = $172.80 a month, or $2,073.60 a year.
- Maintenance from year two at 15%: $40,000 × 0.15 = $6,000 a year.
- Three years: $40,000 + (2 × $6,000) + (3 × $2,073.60) = $40,000 + $12,000 + $6,220.80 = $58,220.80.

That is about two and a half to three times the subscription, depending on HotDoc's current rate, and it still assumes Best Practice will let your system write into the appointment book, which the next section explains is not a given.

### Worked example: a five clinic group with 40 GPs

**Hypothetical figures.** Same pattern of 20 patients a day on 20 days a month.

HotDoc, at its last published doctor rate:

- 40 × $81 = $3,240 a month, or $3,240 × 12 = $38,880 a year.
- Three years: $38,880 × 3 = $116,640.
- At a hypothetical $96 per doctor: 40 × $96 = $3,840 a month, and $3,840 × 36 = $138,240 over three years.

Your own system, at a hypothetical $90,000 build, the top of the multi location band:

- Appointments: 40 × 20 × 20 = 16,000 a month. One reminder each at $0.072 = $1,152 a month, or $13,824 a year. At ClickSend's top published tier of $0.057 it would be 16,000 × $0.057 = $912 a month.
- Maintenance from year two at 15%: $90,000 × 0.15 = $13,500 a year.
- Three years at $0.072: $90,000 + (2 × $13,500) + (3 × $13,824) = $90,000 + $27,000 + $41,472 = $158,472.

Even at group scale the subscription wins on cash over three years. What a group can justify is the narrower build: a branded app or a recall engine on top of the booking product, at the $10,000 to $30,000 front end band, while the vendor keeps carrying the integration and the SMS.

## Can our own system write appointments into Best Practice or MedicalDirector?

**Only through each vendor's approved integration route, and Best Practice reserves appointment booking for members of its partner program.** This is the point most comparisons of HotDoc and HealthEngine skip, and it decides whether a build is possible at all.

| Question | What the vendor pages say |
|---|---|
| Who can integrate with Bp Premier? | Members of the Bp Partner Network, admitted through an application and approval process, with developer portal access on approval |
| Is online booking covered? | Yes. Best Practice gives appointment booking as an example: appointments booked outside Bp Premier that appear in its appointment book |
| What about integrators who don't join? | Best Practice's Partner Network page, last updated in 2020, says their integration "will cease to work in a future version of Bp Premier" |
| How does a practice turn one on? | Setup, Configuration, Database, Setup third party integrations, then tick the approved provider |
| What changed recently? | Best Practice's Spectra guide says integrations would move to Halo Connect by 31 December 2025, and most now need a pairing code valid for 7 days |
| MedicalDirector and HotDoc | MedicalDirector's marketplace lists HotDoc for Pracsoft, Clinical and Helix, with two way sync with the appointment book |
| MedicalDirector and HealthEngine | An official integration across Helix, Clinical and Pracsoft, announced in March 2021, covering bookings, recalls and reminders |

So a clinic that builds its own booking engine has three options: apply to the Bp Partner Network as an integrator and go through its approval process; run a separate diary and retype bookings, which defeats the point; or build on top of a product that is already approved. The third is almost always the answer. HotDoc's own setup article shows the same gate from the vendor side: without the practice ticking HotDoc in Bp Premier's third party integrations screen, HotDoc cannot place appointments in the book.

## When does building something make sense?

**When the gap is in your workflow, not in online booking itself.** Builds that tend to earn their cost:

1. **Recalls tied to care plans.** A recall engine that reads review dates, works out who is overdue and sends a booking link into the same appointment book. Our [GP clinic software](/solutions/gp-clinic-software) page covers how this works with chronic condition plans.
2. **A group's own patient app.** One app across several clinics, with booking handed to the product the clinics already run.
3. **Reporting across clinics.** Booking volumes, gaps and no shows across sites in one view, rather than exports pasted together.
4. **Claiming and payments in your own flow.** If you are building a patient app anyway, our [Medicare and health fund claiming guide](/guides/integrate-medicare-health-fund-claiming-custom-software) covers what claiming involves.
5. **You sell software to practices.** Then you are a vendor, and partner membership, conformance and support are part of your product plan.

If none of these fits, the cheaper move is to negotiate, switch between booking products, or turn on features you already pay for.

## What should we check before we sign, switch or build?

**Price, integration, data and exit, in that order.** Use this before any change:

- [ ] Count practitioners active on bookings, reminders or recalls each month, since that is what HotDoc bills.
- [ ] Check whether your clinics share one database or use separate ones, because the minimum fee follows the database.
- [ ] Decide whether you will take payment online through the booking product, and what your patients will pay if you do.
- [ ] Get a written HealthEngine quote, since it publishes no prices.
- [ ] Confirm your Bp Premier or MedicalDirector version supports the product's current integration, including Halo Connect on Bp Premier.
- [ ] Read the data terms: what patient information the platform holds, what it may do with it, and how you export it when you leave.
- [ ] Remember the precedent. The ACCC says HealthEngine passed the details of over 135,000 patients to private health insurance brokers between 2014 and 2018 without adequate disclosure, and did not publish around 17,000 reviews; newsGP reported in August 2020 that the Federal Court ordered a $2.9 million penalty.
- [ ] Keep a phone path for patients who don't book online.
- [ ] If building, cost SMS per message and maintenance per year, not just the build.

## How we would approach it

We would start by checking whether your current booking product, a competitor or your practice management system already does the job, and we would say so if it does. If a build is justified, it is usually the recall, reporting or branded app layer, scoped in a paid Discovery Audit where we confirm the integration route with your booking vendor and Best Practice or MedicalDirector before anything is priced. We aren't a Bp Partner, and we would not plan a build that depends on becoming one. See our [custom app development](/services/custom-app-development) service, and our [booking system cost guide](/guides/booking-system-cost) for the wider ranges.
