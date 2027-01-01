---
layout: answer
title: "Should our NDIS software claim through the NDIA API or the bulk upload?"
metaTitle: "NDIS Claiming: NDIA API or Bulk Upload for Your Software?"
description: "How custom NDIS software claims: the myplace bulk payment file, NDIA API approval and cyber clearance, the new 90 day rule, and what each route costs."
eyebrow: "Integration guide"
category: australia
published: 2026-12-30
updated: 2027-01-02
summary: "Most providers with their own system should have it produce the bulk payment request file for the myplace provider portal, which needs no NDIA approval. Direct API access means Digital Partnership Office approval, cyber clearance such as ISO 27001 and keeping data in Australia. Since 1 December 2026, claims on either route must go in within 90 days."
method:
  - "Claiming routes come from the NDIA's How to make a payment request page (last updated 9 December 2026). Payment times and the 90 day rule come from its Guide to getting paid (last updated 9 December 2026) and its news item on the new 90 day claiming timeframe (last updated 11 December 2026). All were read on 30 December 2026."
  - "File rules come from the December 2026 edition of the NDIA's myplace Bulk payment requests self help guide, read on 1 January 2027 from the link on its provider portals page. Compared with the December 2025 edition, the only rule that changed is error C39, which moved from 2 years to 90 days."
  - "API access steps come from the NDIA's Connecting to our application programming interfaces page (last updated 2 December 2026) and the API Developer Portal terms of use (last updated 8 November 2023). We did not read the questionnaire, cyber clearance or terms documents the page links to."
  - "Build ranges come from our API integration cost guide: typical effort at Australian agency day rates, AUD, ex GST. Certification and testing ranges come from our SOC 2 vs ISO 27001 and penetration testing guides. They are ranges, not quotes. The worked example is hypothetical."
  - "This page is general information about software integration, not legal, billing or compliance advice. Check the NDIA's current guidance and your own obligations."
faqs:
  - q: "Can a small NDIS provider claim without any NDIA integration?"
    a: "Yes. The NDIA says all claims are submitted in the myplace provider portal, either one at a time through the payment request tile or as a file through the bulk payment request upload tile. For participants with plans in the NDIA's new computer system, it has to be the bulk upload. Your own system can produce that file, and a staff member uploads it. No API approval is needed for that route."
  - q: "What happens to an NDIS claim lodged after 90 days?"
    a: "From 1 December 2026 the NDIA says claims submitted more than 90 days after the support was delivered won't be paid unless exceptional circumstances apply. You can lodge a claim and payment enquiry with evidence, but the NDIA says that doesn't guarantee payment, and service dates must not be changed to bring a claim inside the timeframe."
  - q: "Do we need ISO 27001 to get NDIA API access?"
    a: "The NDIA's connection page lists a suitable ICT certification and auditor report, for example ISO 27001:2022, among the cyber clearance standards, along with the Australian Government API Design Standards, appropriate cyber security maturity, and secure coding and penetration testing where appropriate. Ask the Digital Partnership Office what it will accept for your organisation before you start."
  - q: "Can offshore developers work on a system connected to the NDIA API?"
    a: "Only with care. The API Developer Portal terms say users must not access the portal, or transfer, store or access its data, outside Australia without the NDIA's prior written approval. Plan hosting, backups, support access and developer access to production data around that rule from the start."
  - q: "How quickly are NDIS claims paid?"
    a: "The NDIA says valid claims from providers recorded as my providers are usually paid within 2 to 3 business days. It can take about 10 business days if you are not recorded as a my provider, or if the NDIA needs to check the claim is accurate."
  - q: "Does one rejected line hold up a whole bulk upload?"
    a: "No. The NDIA says that if a claim in a bulk upload is reviewed, only that claim is held and the others are paid in line with its payment terms. The December 2026 self help guide says rejected claims can't be fixed in the portal: correct only the failed rows and upload them in a file with a new name."
sources:
  - title: "How to make a payment request"
    url: "https://ndis.gov.au/providers/pricing-and-payments/payments/how-make-payment-request"
    publisher: "National Disability Insurance Agency"
  - title: "Guide to getting paid"
    url: "https://ndis.gov.au/providers/pricing-and-payments/payments/guide-getting-paid"
    publisher: "National Disability Insurance Agency"
  - title: "New 90 day claiming timeframe starts 1 December 2026"
    url: "https://www.ndis.gov.au/news/11764-new-90-day-claiming-timeframe-starts-1-december-2026"
    publisher: "National Disability Insurance Agency"
  - title: "Stronger NDIS claim checks stop millions in suspicious claims"
    url: "https://ndis.gov.au/news/stronger-ndis-claim-checks-stop-millions-suspicious-claims"
    publisher: "National Disability Insurance Agency"
  - title: "What is a manual payment review"
    url: "https://ndis.gov.au/providers/pricing-and-payments/payments/what-manual-payment-review"
    publisher: "National Disability Insurance Agency"
  - title: "myplace provider portal: Bulk payment requests self help guide (December 2026)"
    url: "https://www.ndis.gov.au/sites/default/files/documents/2026-12/Bulk-payment-request-self-help-guide-for-providers.pdf"
    publisher: "National Disability Insurance Agency"
  - title: "Connecting to our application programming interfaces"
    url: "https://ndis.gov.au/providers/working-provider/working-ndis/how-connect-our-systems"
    publisher: "National Disability Insurance Agency"
  - title: "API Developer Portal terms of use"
    url: "https://apiportal.ndis.gov.au/tsandcs"
    publisher: "National Disability Insurance Agency"
related:
  - title: "NDIS provider software: build, buy or extend?"
    href: "/solutions/ndis-provider-software"
  - title: "NDIS plan management software"
    href: "/solutions/ndis-plan-management-software"
  - title: "How do I add Support at Home claiming to custom aged care software?"
    href: "/guides/support-at-home-claiming-custom-software"
  - title: "How do I add Medicare and health fund claiming to custom software?"
    href: "/guides/integrate-medicare-health-fund-claiming-custom-software"
  - title: "API integration cost in Australia"
    href: "/guides/api-integration-cost-australia"
service:
  title: "API development"
  href: "/services/api-development"
---

## Which route fits our organisation?

**Pick the bulk upload unless claiming volume or staff time clearly justifies an API, or you plan to sell your software to other providers.** The NDIA says all claims for payment are submitted in the myplace provider portal, one at a time or through the bulk payment request upload. Its APIs are a separate, approved channel for registered providers, plan managers and software developers it calls aggregators.

| Your situation | Usually the best route |
|---|---|
| A provider on an established NDIS platform that already claims | Leave claiming in the platform and build around it |
| A provider with its own rostering or client system, staff happy to upload a file | Your system produces the bulk payment request file; staff upload it in myplace |
| A custom system where staff should never touch the portal, but you won't go through cyber clearance | Indirect integration through an aggregator that is already an NDIA digital partner |
| A large provider or plan manager with its own system and security program | Direct integration, after Digital Partnership Office approval |
| Software you will sell to other providers | Direct integration as an aggregator, partnered with a registered provider |

The bulk file route is the one most vendor articles skip, because they explain their own product's export button. For a provider with its own system it is often the right first release: no approval process, no certification, and the same claim validation logic you would need for an API anyway. Our [NDIS provider software](/solutions/ndis-provider-software) page covers the other things a provider system has to evidence.

## What changed on 1 December 2026?

**Claims must now be submitted within 90 days of the date the support was delivered, or they won't be paid unless exceptional circumstances apply.** The NDIA's news item says the rule applies to providers and plan managers, that service dates mustn't be changed to bring a claim inside the timeframe, and that a late claim needs an individual claim and payment enquiry with evidence, which doesn't guarantee payment.

The rule followed months of tighter checks on old claims. What the NDIA has published:

| Date | What the NDIA says changed |
|---|---|
| June 2026 | Extra checks on claims submitted more than 12 months after the support |
| July 2026 | Extra checks extended to claims 6 months or more old |
| 15 October 2026 | Extra checks extended to claims more than 90 days old |
| 1 December 2026 | Claims more than 90 days after delivery not paid unless exceptional circumstances apply |

The NDIA also says that over the past 2 financial years more than 265,000 high risk claims worth more than $420 million were reviewed before payment, and more than 135,000 of them were rejected. For software, the 90 day rule turns claim timing from an accounts habit into a system requirement. Your system needs to know the age of every unclaimed support, and rejected lines need to come back fast enough to fix inside the window.

## What does the bulk payment request file need?

**One row per payment request, in the NDIA's template columns, saved as a comma delimited CSV with a short, unique file name.** The NDIA's payment request page says you must use the bulk payment request for supports delivered to participants with plans in its new computer system, and that for NDIA managed and plan managed participants on those plans you must be recorded as a my provider. A checklist drawn from the December 2026 edition of the self help guide:

- [ ] Columns in the template's order: RegistrationNumber, NDISNumber, SupportsDeliveredFrom, SupportsDeliveredTo, SupportNumber, ClaimReference, Quantity, Hours, UnitPrice, GSTCode, AuthorisedBy, Participant Approved, InKind Funding Program, ClaimType, CancellationReason, ABN of Support Provider. Don't delete any template columns.
- [ ] Up to 5,000 rows per file, within a 10MB limit.
- [ ] A file name of no more than 20 characters including the extension, with no special characters.
- [ ] Your registration number starting with 405, and the participant's 9 digit NDIS number starting with 43.
- [ ] A support item number such as 01_021_0120_1_1, with underscores.
- [ ] Either Quantity or Hours, never both. Hours are written as HHH:MM, not decimals.
- [ ] A GST code: P1 for tax claimable at 10%, P2 for GST free, P5 for out of scope.
- [ ] Claim types and cancellation reasons in capitals, from the NDIA's code lists.
- [ ] An ABN for plan managed claims.
- [ ] Dates as YYYY-MM-DD. The guide's field table also accepts DD-MM-YYYY, but its error messages ask for YYYY-MM-DD, and it warns that Excel reformats dates if anyone opens and edits the file.

After upload, the guide says processing may not be immediate. Each file ends as SUCCESSFUL or ERROR, and an error file comes back with the same rows plus a first column listing the errors. Your system should import that file, mark each failed line, and put it in front of the person who can fix it. The guide says a corrected file must have a new name and hold only the failed rows, and a rejected claim has to be recreated rather than edited. Build a check for error C39 too: the guide now lists it for claims more than 90 days after the support start date, so count the days from the start of the support, not the end. The NDIA's public notice counts from delivery, so for a support that runs over several days, work to the earlier date.

### Worked example: file size and timing under the 90 day rule

**Hypothetical figures, to show how the limits interact.** Say a provider has 180 participants, each with an average of 22 claim lines a month.

- Rows per month: 180 × 22 = 3,960, under the 5,000 row limit, so one monthly file works.
- At 250 participants: 250 × 22 = 5,500 rows. 5,500 ÷ 5,000 = 1.1, so the claim run must split into 2 files.
- Monthly claiming: a support delivered on 1 March 2027 and claimed on 7 April 2027 is 37 days old at lodgement, leaving about 90 − 37 = 53 days to fix and resubmit any rejected line.
- Quarterly claiming: a support delivered on 1 January 2027 and claimed on 7 April 2027 is 96 days old, past the 90 day limit before the file is even uploaded.

That last line is the design point. A system built for quarterly batches now needs at least monthly runs, and weekly runs give rejected lines far more room.

## What does direct API access involve?

**An application to the NDIA's Digital Partnership Office, cyber clearance against named standards, signed terms, and a technical pack only once you are approved.** The steps on the NDIA's connection page, last updated 2 December 2026:

1. Complete the digital providers questionnaire.
2. Buy a current ASIC company extract, dated within 4 weeks of sending your documents. The NDIA uses it to check who can sign.
3. Read and sign the NDIA API terms and conditions.
4. Provide evidence against the cyber clearance requirements, with a copy of your planned architecture.
5. Send everything to the Digital Partnership Office.
6. The NDIA assesses the application, may ask for more, and works with you to finish the architectural review and cyber clearance.
7. If approved, you receive a technical pack covering onboarding, development and NDIA testing standards.

The cyber clearance standards the page lists:

| Standard | What the page says |
|---|---|
| API design | Agree to the Australian Government API Design Standards |
| Certification | A suitable ICT certification and auditor report, for example ISO 27001:2022 |
| Maturity | An appropriate level of cyber security maturity |
| Secure coding | Where appropriate |
| Penetration testing | Where appropriate |

The page does not list fees or assessment timeframes, and it doesn't list which APIs exist: it describes access to specific NDIA data for approved applicants, with the detail in the technical pack. Confirm the claiming services you need with the Digital Partnership Office before you plan a project around them.

Software developers are treated differently. The NDIA says aggregators must partner with a registered provider and complete additional cyber security activities. A provider that doesn't want to go through clearance itself can use indirect integration: it connects through an aggregator that is already an NDIA digital partner, which applies on its behalf, and the NDIA runs a technical review.

## What do the API terms ask of our system?

**Keep the data in Australia, report breaches within 72 hours, and expect the NDIA to change or suspend access.** The API Developer Portal terms of use, last updated 8 November 2023, say:

- Users must not access the portal, or transfer, store or access its data, outside Australia without the NDIA's prior written approval.
- Suspected or actual data breaches must be notified to the NDIA within 72 hours.
- Unauthorised recording, use or disclosure of protected agency information is a criminal offence under the NDIS Act.
- The NDIA may change the portal at any time, though it will endeavour to give notice so users can test, and may suspend access at its sole discretion.
- The NDIA does not charge a fee for portal access.

Those terms shape the build as much as the API itself: Australian hosting and backups, access logs for anyone who touches participant data, and a support model that doesn't put offshore staff on production. Our [data residency guide](/guides/data-residency-vs-data-sovereignty) explains the difference between where data sits and who can reach it.

## What does each route cost?

**A bulk file export usually sits in our one way sync range of $5k to $18k (AUD, ex GST); a direct API integration costs more than our two way range of $16k to $60k, before certification and testing.** The build ranges come from our [API integration cost guide](/guides/api-integration-cost-australia).

| Cost item | What to expect |
|---|---|
| Bulk payment request file from your system | One way sync band, $5k to $18k, plus staff time to upload |
| Importing error files and a rejection worklist | Pushes the work toward the two way band, $16k to $60k |
| Indirect integration through a digital partner aggregator | Two way band, plus the aggregator's own fees, which the NDIA doesn't publish |
| Direct API integration | Above the two way band; error handling, reconciliation and NDIA testing drive the effort |
| ISO 27001, if you don't hold it | Our [SOC 2 vs ISO 27001 guide](/guides/soc-2-vs-iso-27001-australia) puts a small business first year at about A$27,500 to A$55,000, from published 2026 guides |
| Penetration test, where asked | Our [penetration testing cost guide](/guides/penetration-testing-cost-australia) puts an application with several user roles at about $16,000 to $30,000 |
| Maintenance | About 15 to 20% of the build a year; see our [software maintenance cost guide](/guides/software-maintenance-cost) |

The arithmetic usually favours the file first. If certification alone costs more than several years of staff time spent uploading, the API only pays off once claiming is a product you sell or the volume is very large. The same pattern shows up in aged care: our [Support at Home claiming guide](/guides/support-at-home-claiming-custom-software) compares a portal CSV, a claiming partner and a direct government integration.

## How we approach an NDIS claiming integration

We would start by measuring the provider's claim lines per month, how old they are when claimed and how many are rejected today, because the 90 day rule makes those three numbers the case for or against each route. Where custom work is justified, we scope the claim file or integration, the rejection loop and the reporting on unclaimed supports in a paid Discovery Audit, and confirm the route with the NDIA or the aggregator before building. See our [API development](/services/api-development) service and our [NDIS plan management software](/solutions/ndis-plan-management-software) page, where the same claim and reconciliation logic carries most of the workload. We are not an NDIA digital partner or a registered NDIS provider ourselves.
