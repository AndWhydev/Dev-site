---
layout: answer
title: "Can our software check Ahpra registration automatically?"
metaTitle: "Can Software Check Ahpra Registration Automatically?"
description: "How Australian health services automate Ahpra registration checks: the PIE service, its API and email alerts, Ahpra fees, NSQHS credentialing and build costs."
eyebrow: "Integration guide"
category: explainer
published: 2026-12-25
updated: 2027-01-01
summary: "Yes, through Ahpra's Practitioner Information Exchange (PIE), a paid service for approved organisations. It offers a browser portal with daily alerts, and a web service your credentialing or HR system can query. Ahpra is moving API users from SOAP to REST between July 2027 and June 2028, so check timing first."
method:
  - "What PIE is, who can apply, its browser and API options, the 24 hour alert cycle and the fee table come from Ahpra's Practitioner Information Exchange page (marked page reviewed 22 December 2026), read on 25 December 2026 and again on 1 January 2027, and its PIE FAQ. The move from SOAP to REST comes from the same page. The fees are as Ahpra lists them; confirm current fees and GST treatment with Ahpra before you budget."
  - "The other employer checking routes, the status of Multiple Registration Checks and the National Register copy and extract fees come from Ahpra's employer services, check your employee's registration, external data exchange and National Register copy or extract pages, read on 25 December 2026."
  - "Renewal dates and the one month late period come from Ahpra's registration renewal page, read on 25 December 2026."
  - "What health services should verify, the advice to use PIE and the three to five year recredentialing interval come from the Australian Commission on Safety and Quality in Health Care's May 2026 credentialing guidance for health services and its NSQHS Clinical Governance Standard page (Action 1.24). The guidance was read on 25 December 2026 and the standard page link was checked on 1 January 2027."
  - "Build ranges come from our API integration cost guide and our private hospital software page: typical Australian agency effort, AUD, ex GST. They are ranges, not quotes. Both worked examples are hypothetical."
faqs:
  - q: "Does Ahpra have an API?"
    a: "Yes, as part of the Practitioner Information Exchange. Ahpra describes an API web service that returns structured XML through a SOAP web service, for approved organisations that integrate it with HR, credentialing or recruitment systems. Ahpra is replacing that service with a REST API, and organisations on the SOAP service must move between 1 July 2027 and 30 June 2028. You apply, sign a commercial contract, test in a test environment, then move to production."
  - q: "How much does Ahpra PIE cost?"
    a: "Ahpra's PIE page lists browser access at an $800 installation fee and a $200 annual support fee, and API access at $4,000 installation and $1,000 annual support. Each unique practitioner registration number queried is $1 a year. Extra browser users are $500 each. Confirm current fees with Ahpra before you budget."
  - q: "Can PIE alert us when a practitioner gets conditions on their registration?"
    a: "Ahpra says PIE Alerts are generated every 24 hours and sent by email when a practitioner's details or registration status change. On Ahpra's fee table, Alert is available through browser access but not through the API, so a system built on the API checks for changes on a schedule instead."
  - q: "Is checking the public register enough for credentialing?"
    a: "For a handful of practitioners at intake, it records the right facts, and the Commission's guidance says to check the Register. For ongoing monitoring the same guidance says health services should use PIE, which can alert employers to changes in restrictions on a clinician's registration. A once a year manual check leaves long gaps."
  - q: "Can we scrape the Ahpra public register instead?"
    a: "We don't recommend building on it. Ahpra offers PIE as the route for organisations that need to check practitioners in volume, under a contract that sets how the data can be used. A script that reads public web pages breaks when the page changes and gives you no agreed terms to rely on."
  - q: "Who can apply for PIE?"
    a: "Ahpra lists organisations that directly employ health practitioners, such as hospitals, aged care and medical and allied health services, organisations that provide services to or receive services from those employers, organisations serving the health care industry, and organisations with a legal or compliance duty to deal only with registered practitioners."
sources:
  - title: "Practitioner information exchange"
    url: "https://www.ahpra.gov.au/Registration/Employer-Services/Practitioner-information-exchange.aspx"
    publisher: "Australian Health Practitioner Regulation Agency"
  - title: "External data exchange services"
    url: "https://ahpra.gov.au/Registration/Employer-Services/External-data-exchange-services.aspx"
    publisher: "Australian Health Practitioner Regulation Agency"
  - title: "Check your employee's registration"
    url: "https://www.ahpra.gov.au/Registration/Employer-Services/Check-your-employees-registration.aspx"
    publisher: "Australian Health Practitioner Regulation Agency"
  - title: "National Register extract or copy"
    url: "https://www.ahpra.gov.au/Registration/Employer-Services/External-data-exchange-services/National-Register-Copy-or-Extract.aspx"
    publisher: "Australian Health Practitioner Regulation Agency"
  - title: "Register of practitioners"
    url: "https://www.ahpra.gov.au/registration/registers-of-practitioners.aspx"
    publisher: "Australian Health Practitioner Regulation Agency"
  - title: "Registration renewal"
    url: "https://www.ahpra.gov.au/Registration/Renewal"
    publisher: "Australian Health Practitioner Regulation Agency"
  - title: "Credentialing and defining scope of practice: guidance for health services"
    url: "https://www.safetyandquality.gov.au/sites/default/files/2026-05/Credentialing-and-defining-scope-of-practice-guidance-for-health-services_0.pdf"
    publisher: "Australian Commission on Safety and Quality in Health Care"
  - title: "Clinical Governance Standard, Action 1.24: credentialing"
    url: "https://www.safetyandquality.gov.au/national-standards/nsqhs-standards/clinical-governance-standard"
    publisher: "Australian Commission on Safety and Quality in Health Care"
related:
  - title: "Private hospital and day surgery software"
    href: "/solutions/private-hospital-software"
  - title: "API integration cost in Australia"
    href: "/guides/api-integration-cost-australia"
  - title: "Can VEVO checks be automated?"
    href: "/guides/automate-vevo-visa-checks"
  - title: "Workforce management system cost"
    href: "/guides/workforce-management-system-cost"
  - title: "The Privacy Act and small business software"
    href: "/guides/privacy-act-small-business-software"
service:
  title: "API development and integrations"
  href: "/services/api-development"
---

## What are the ways to check Ahpra registration?

**There are three routes in practice: the free public register, Ahpra's paid Practitioner Information Exchange (PIE), and a one off copy or extract of the register.** Only PIE is built for an organisation that needs to keep checking the same practitioners over time.

| Route | What it does | Who it suits | Cost (as listed by Ahpra) |
|---|---|---|---|
| Public register search | Shows one practitioner's registration details, status, conditions and expiry | A clinic checking a few people at intake | Free |
| PIE browser access | Look up practitioners in Ahpra's employer portal and receive email alerts on changes | An organisation that wants alerts without building anything | $800 to set up, $200 a year, $1 per practitioner a year |
| PIE API | Your own system queries Ahpra and gets structured XML back | A hospital, staffing agency or platform with its own credentialing or HR system | $4,000 to set up, $1,000 a year, $1 per practitioner a year |
| National Register extract or copy | A spreadsheet of register data for one board at a point in time | Organisations Ahpra approves under a data agreement; a full copy needs a public interest case | $2,000 per board per point in time |

Ahpra also lists Multiple Registration Checks, an older bulk service. Its check your employee's registration page says it is under review and Ahpra is not taking new customers except in exceptional circumstances, so don't plan a new build around it.

## What does the PIE API actually give your software?

**It gives an approved organisation a web service that returns a practitioner's registration details as structured XML, keyed on their Ahpra registration number.** Ahpra describes the API as the option with "the most automation and functionality", aimed at integration with HR and credentialing systems, recruitment systems and websites.

The details that shape a build:

- **Format, and it is changing.** Today's service returns structured XML through a SOAP web service. Ahpra says it is replacing it with a new REST API, that anyone who integrates with SOAP now must move to REST between 1 July 2027 and 30 June 2028, and that the move may add cost. Ask Ahpra when REST opens before you build. If you can't wait, keep the connection in one small, separate piece of code so it can be swapped.
- **Lookup key.** You must hold each practitioner's Ahpra registration number. Collect it at onboarding and validate it before anything else depends on it.
- **No alerts through the API.** Ahpra's fee table shows Alert as available for browser access and not available for the API. Your system has to run its own scheduled checks and compare each result with the last one.
- **Data refresh.** Ahpra says PIE is updated every 24 hours, so a nightly check suits it. The public Register is refreshed more often, so check it directly when timing matters.
- **Onboarding.** You apply, Ahpra reviews the application (it says this can take up to two weeks), you sign a standard commercial contract, then you get a test environment before production access.

Before you scope a build, get these answers from Ahpra in writing:

- [ ] Which fields the API returns, including conditions, undertakings, notations and registration type
- [ ] How authentication works and who in your organisation can hold credentials
- [ ] Whether repeat queries on the same registration number within a year are free for your account, as the PIE page describes
- [ ] Any limits on how many queries you can run a day
- [ ] What the services agreement allows you to do with the data, and for how long you can keep it
- [ ] When the new REST API opens, what it returns, and what moving from SOAP will cost you

## What does credentialing guidance expect you to check?

**The Commission's May 2026 guidance says health services should check the Register, and should use PIE to be alerted to changes in restrictions on a clinician's registration.** It adds that a change Ahpra makes to those restrictions should trigger a review of the clinician's performance and scope of practice.

NSQHS Action 1.24 requires processes to credential clinicians and to monitor and improve how well credentialing works. The guidance sets out what the credentialing record has to hold. This is the checklist a credentialing system needs to cover, and which items Ahpra can answer:

| Item to verify | Can Ahpra data answer it? |
|---|---|
| Practising registration and presence on the Register | Yes |
| Conditions or other restrictions on registration | Yes, and PIE alerts on changes |
| Registration expiry | Yes |
| Qualifications and formal training | No, collect documents |
| Annual professional indemnity insurance | No, collect proof each year |
| Identity, declarations, criminal history and working with children checks | No, separate checks |
| Clinical references and recent experience | No, collected by your medical administration |
| Scope of clinical practice | No, approved by your credentialing committee |

The same guidance says recredentialing should happen at intervals of three to five years, as set by the jurisdiction. That is why ongoing monitoring matters: a restriction imposed in year one would otherwise wait years for the next formal review.

## When do registrations lapse?

**Most registrations renew once a year on a fixed date for each profession, with a one month late period before Ahpra treats the registration as lapsed.** A credentialing system should know these dates and check every practitioner after each one.

| Profession group | Renewal date each year |
|---|---|
| Nurses and midwives | 31 May |
| Medical practitioners | 30 September |
| Most other registered professions, including psychologists, physiotherapists, pharmacists, dental practitioners and paramedics | 30 November |
| Provisional or limited registration, any profession | Anniversary of when registration was first granted |

Ahpra's renewal page gives practitioners a one month late period after expiry, and registration stays in force while a renewal application is being decided. If no application is made in the late period, the registration lapses and the practitioner comes off the register. A sensible rule for software: flag at the expiry date, escalate at the end of the late period, and block rostering or theatre booking only when the register shows the practitioner is no longer registered.

## What does automating it cost?

**The Ahpra fees are small next to the build. Most of the cost is the integration and the credentialing workflow around it.**

**Worked example 1 (hypothetical): a day surgery with 120 credentialed practitioners using PIE browser access.**

- First year: $800 installation + $200 support + (120 × $1) data usage = $1,120
- Each later year: $200 support + (120 × $1) = $320
- Build: nothing, if staff act on the email alerts and update the credentialing register by hand

**Worked example 2 (hypothetical): a medical staffing agency with 2,000 practitioners on the PIE API, checked nightly by its own system.**

- First year Ahpra fees: $4,000 installation + $1,000 support + (2,000 × $1) data usage = $7,000
- Each later year: $1,000 + $2,000 = $3,000
- Build: a scheduled one way sync with mapping is $5,000 to $18,000 in our [API integration cost guide](/guides/api-integration-cost-australia); the SOAP format and change detection push it toward the top of that range
- First year total: $7,000 + $5,000 = $12,000, up to $7,000 + $18,000 = $25,000, ex any GST

Both examples assume the PIE page's $1 per unique registration number a year applies each year. A full credentialing and scope register linked to theatre booking is a larger build; our [private hospital software page](/solutions/private-hospital-software) puts that at $40,000 to $110,000. Budget for upkeep as well: a nightly job that fails quietly is worse than a manual check, because everyone assumes it is running.

## Should you build anything at all?

**Use PIE browser access and your existing systems until the volume, or the need to act on changes automatically, justifies an integration.**

| Your situation | Start with |
|---|---|
| A small clinic checking a few new starters a year | The public register, with the check recorded in your HR file |
| A practice or day surgery with dozens of practitioners | PIE browser access and its email alerts |
| A hospital whose credentialing lives in spreadsheets | PIE browser access now, then a credentialing register that stores the evidence and dates |
| A staffing agency or telehealth platform onboarding practitioners every week | The PIE API, called at onboarding and on a nightly schedule |
| A product sold to many health services | Talk to Ahpra about eligibility and the services agreement before you design anything |

Your credentialing committee still makes every decision on scope. Software can tell you a registration changed overnight; it can't decide what that means for Thursday's theatre list. The data you hold about practitioners is personal information, so our guide to [the Privacy Act for small business software](/guides/privacy-act-small-business-software) is worth reading before you design storage and retention. Recruitment businesses checking work rights face a similar problem, covered in our guide to [automating VEVO checks](/guides/automate-vevo-visa-checks).

## How AWLabs approaches an Ahpra integration

We start by checking whether PIE browser access and your current systems already do the job, because the cheapest integration is the one you don't need. If custom work is needed, it starts with our Discovery Audit, a paid step credited in full against the build, then a fixed price Schedule of Work with three options: The Minimum, The Recommended and The Complete. Senior engineers lead every build, updates come every Tuesday and Friday in Sydney business hours, and the code is assigned to you as it is paid for. We haven't yet delivered an Ahpra PIE integration, and your organisation, not us, applies for and holds the PIE contract. See our [API development and integrations](/services/api-development) service.
