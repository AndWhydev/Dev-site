---
layout: answer
title: "Can VEVO checks be automated, and how should our software do it?"
metaTitle: "Can VEVO Checks Be Automated? Routes, Rules and Costs"
description: "How Australian employers, recruiters and labour hire firms automate VEVO work rights checks: HR platforms, gateway providers, rechecks and build costs."
eyebrow: "Integration guide"
category: australia
published: 2026-12-21
updated: 2026-12-21
summary: "Yes. Home Affairs' free VEVO lets registered organisations check the work conditions of visa holders who give permission, and gateway providers connect software to it through the VEVO Business Service for batch, API and scheduled checks. Most employers should use the check built into their HR platform or a provider; build only the workflow around it."
method:
  - "VEVO access, permission and cost come from the Home Affairs pages Check visa conditions online (last updated 18 November 2026) and Information for employers and labour hire intermediaries (last updated 6 November 2026), read on 21 December 2026. The VEVO for organisations page did not show its step by step instructions when read, so this page does not describe them."
  - "Penalties and prohibited employer periods come from the same Home Affairs employer page and the Australian Border Force employer prohibition page (last updated 1 October 2026), read on 21 December 2026."
  - "The student work limit comes from the Department of Education's international student working hour cap factsheet (2023), read on 21 December 2026. Check current conditions in VEVO for each worker, because conditions differ by visa."
  - "Platform features come from Deputy's and Employment Hero's help centre articles and Microkeeper's VEVO page; provider features come from CheckWorkRights' VEVO and API pages and IDV Pacific's visa checks page, all read on 21 December 2026. Only Microkeeper shows a price, so this page quotes no other."
  - "Build ranges come from our API integration cost guide: typical effort at Australian agency day rates, AUD, ex GST. They are ranges, not quotes. Both worked examples are hypothetical."
faqs:
  - q: "Is a VEVO check free for employers?"
    a: "Yes. The Home Affairs page for employers and labour hire intermediaries calls VEVO a free online system and tells employers to check a potential employee's visa work conditions through it. Providers and HR platforms that run checks for you may charge for their service, but the check itself is free."
  - q: "Do I need the worker's permission to run a VEVO check?"
    a: "Yes. Home Affairs says you must get the visa holder's permission, and that registered organisations can see the visa conditions of visa holders who have given them permission. Your onboarding flow should record that permission, with the date, before the check runs."
  - q: "Does VEVO have an API?"
    a: "Not one that Home Affairs describes on its public VEVO pages. Software connects through providers that hold access to the VEVO Business Service: IDV Pacific calls itself a gateway provider for it, and CheckWorkRights says it holds approved organisation access to it. Those providers then offer their own APIs, batch uploads and scheduled rechecks."
  - q: "How often should we recheck a worker's VEVO status?"
    a: "Home Affairs does not set a recheck interval on the pages we read. A sensible pattern is a check before the first shift, a recheck before the visa expiry date VEVO shows, and a recheck whenever the worker tells you their visa has changed. Providers such as CheckWorkRights and IDV Pacific offer scheduled rechecks and alerts."
  - q: "Can our roster stop a student working more than 48 hours a fortnight?"
    a: "It can flag or block shifts that would take the worker past 48 hours with you in a fortnight during study periods. It can't see hours worked for other employers, so the worker still has to tell you about other jobs. The Department of Education's factsheet says students may work unlimited hours during holiday breaks."
sources:
  - title: "Check visa conditions online (VEVO)"
    url: "https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/check-conditions-online"
    publisher: "Department of Home Affairs"
  - title: "Information for employers and labour hire intermediaries"
    url: "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone/migrant-worker-protections/information-for-employers-and-labour-hire-intermediaries"
    publisher: "Department of Home Affairs"
  - title: "Facts for employers about new migrant worker exploitation laws"
    url: "https://immi.homeaffairs.gov.au/employer-subsite/files/facts-for-employers-about-new-migrant-worker-exploitation-laws.pdf"
    publisher: "Department of Home Affairs"
  - title: "Employer prohibition overview"
    url: "https://www.abf.gov.au/about-us/what-we-do/prohibited"
    publisher: "Australian Border Force"
  - title: "International student working hour cap factsheet"
    url: "https://education.gov.au/download/15017/international-student-working-hour-cap-factsheet/31489/document/pdf"
    publisher: "Department of Education"
  - title: "Running VEVO checks for new hires and existing employees (AU)"
    url: "https://help.deputy.com/hc/en-au/articles/13988957604239-Running-VEVO-checks-during-onboarding-AU"
    publisher: "Deputy"
  - title: "How to check an employee's work eligibility"
    url: "https://help.employmenthero.com/hc/en-au/articles/17426657854735-How-to-check-an-employees-work-eligibility"
    publisher: "Employment Hero"
  - title: "VEVO checks"
    url: "https://info.microkeeper.com.au/products/hr-software/vevo-checks"
    publisher: "Microkeeper"
  - title: "Automated VEVO checks for businesses"
    url: "https://checkworkrights.com.au/vevo-checks/"
    publisher: "CheckWorkRights"
  - title: "CheckWorkRights API"
    url: "https://checkworkrights.com.au/solutions/integrations/api/"
    publisher: "CheckWorkRights"
  - title: "Australian visa checks"
    url: "https://idvpacific.com.au/australian-visa-checks/"
    publisher: "IDV Pacific"
related:
  - title: "Recruitment agency software in Australia"
    href: "/solutions/recruitment-agency-software"
  - title: "Labour hire software in Australia"
    href: "/solutions/labour-hire-software"
  - title: "Identity verification in Australia"
    href: "/guides/identity-verification-australia"
  - title: "How much does API integration cost in Australia?"
    href: "/guides/api-integration-cost-australia"
  - title: "How much does a rostering and workforce management system cost?"
    href: "/guides/workforce-management-system-cost"
service:
  title: "API development and integrations"
  href: "/services/api-development"
---

## Can VEVO checks be automated?

**Yes, through an HR platform with a built in VEVO check or a provider connected to the VEVO Business Service, but not by scripting the Home Affairs website.** Visa Entitlement Verification Online (VEVO) is the Department of Home Affairs system that shows a visa holder's current visa and conditions. Home Affairs says registered organisations can check someone's visa details after registering for an ImmiAccount, and can see the conditions of visa holders who have given them permission.

The public Home Affairs pages describe that manual route. They do not describe an API. Automated checks come from providers that hold system access: IDV Pacific describes itself as "a gateway provider for VEVO Business Services for the Australian Department of Home Affairs", and CheckWorkRights says it "holds approved organisation access to the Department of Home Affairs VEVO Business Service". HR and payroll platforms such as Deputy, Employment Hero and Microkeeper offer VEVO checks inside their own products.

So the real question for a recruiter, labour hire firm or employer with many visa holders is which route to use, and what your own systems must do around the check.

## Which route should our business use?

**Use your existing HR or payroll platform if it has a VEVO check, a provider if you need volume, rechecks or an API, and the manual ImmiAccount route only for a handful of hires.** Custom software rarely needs to talk to Home Affairs directly; it needs to talk to whichever of these you choose.

| Route | Best for | What you get | Watch for |
|---|---|---|---|
| Manual check through your organisation's ImmiAccount | A few visa holders a year | The free Home Affairs check, done by a person | Staff time, no automatic rechecks, evidence saved by hand |
| VEVO check inside your HR or payroll platform | Employers already on Deputy, Employment Hero, Microkeeper or similar | A check button at onboarding, results stored on the employee file | Plan limits, bulk checks and history may sit on higher tiers |
| A VEVO provider's web app or batch upload | Recruiters and labour hire firms with high volume | Bulk checks, scheduled rechecks, expiry alerts, audit reports | Per check or subscription fees; prices often not published |
| A provider's API connected to your own software | Firms with their own ATS, onboarding portal or rostering system | Checks triggered from your workflow, results written back, webhooks on changes | Integration build and maintenance, data mapping, error handling |

## What do the HR platforms and providers offer?

**The platforms cover the onboarding check well; the specialist providers add ongoing monitoring and APIs.** This table summarises each vendor's own help or product page, read on 21 December 2026. Features and plans change, so confirm with the vendor.

| Product | VEVO features described | Plan or price stated |
|---|---|---|
| Deputy | Run a check at onboarding or request details from existing employees, bulk requests; sends legal name, date of birth, passport number and country of passport | Requires an active Deputy HR subscription, Australia only; no price on the help page |
| Employment Hero | Automated check from the Work Eligibility tab, visa expiry reminder emails, bulk checks through the Work Eligibility report | Admins and owners only; history and bulk checks on Premium or Platinum (HR Classic); no price on the help page |
| Microkeeper | Checks for new and existing staff, alerts on upcoming visa expiry or changes in work rights | Page description lists $2 per run, with no GST basis stated |
| CheckWorkRights | Scheduled, visa specific rechecks, alerts by dashboard and email, bulk upload, REST API and webhooks, connectors for platforms including Workday, Dayforce, PageUp and SmartRecruiters | No price published; individuals can't buy checks |
| IDV Pacific | Online, batch (CSV, up to 5,000 checks a day) or API, scheduled reverification, expiry alerts, consent captured per check | No price published |

If you already pay for one of these platforms, start there. A separate provider earns its fee when you place many visa holders across many hosts, need rechecks you don't have to remember, or want your own system to react the moment a visa changes.

## Why does an automated record matter more since July 2024?

**The penalties for employing people in breach of their visa are now high enough that a missed check is a business risk, not an admin slip.** The Home Affairs employer page says it is against the law to hire someone who is not a citizen and does not hold a valid visa, or to hire them to do work that goes against their visa conditions. It lists penalties for serious, deliberate or repeated breaches of up to 5 years' jail and fines of up to $131,040 (360 penalty units).

The Migration Amendment (Strengthening Employer Compliance) Act 2024 also brought in prohibition declarations, which started on 1 July 2024. A prohibited employer can't employ new temporary visa holders. Home Affairs says a prohibition can last up to 10 years after a criminal offence, up to 5 years for other migrant worker sanctions, and has no maximum for human trafficking and modern slavery offences. A prohibited employer's business name is published on the Australian Border Force website, and the Border Force's prohibition page tells employers to check workers' visa conditions in VEVO.

For labour hire, the Home Affairs page suggests host businesses put a clause in their contracts requiring the labour hire firm to use VEVO to check potential workers' visa conditions. A firm that can show a dated check for every placement is in a much better position to answer that clause.

## What should our software record, and when should it recheck?

**Treat the work rights check as a step no one can skip, store its evidence against the worker, and schedule the next check from the result.** Whichever route you pick, these are the parts your own onboarding, ATS or rostering system usually owns.

1. **Permission first.** Record that the worker gave permission for the check, how and when, before the check runs.
2. **The identifiers the check needs.** Deputy's integration sends legal name, date of birth, passport number and country of passport; capture these once and validate them so checks don't fail on typos.
3. **The result as evidence.** Store the visa class and subclass, grant and expiry dates, the conditions shown, the date and time of the check and the provider's reference or report.
4. **Block or flag on the result.** No visa, an expired visa, or a no work condition should stop the placement or first shift until a person reviews it.
5. **Recheck triggers.** Schedule a recheck before the visa expiry date, after the worker reports a new visa, and on a regular cycle if you place temporary visa holders at scale. Home Affairs does not set an interval on the pages we read, so agree one with your adviser.
6. **Work limits in the roster.** Where a visa limits hours, check planned shifts against the limit before they are published (see below).
7. **Access and retention.** Passport details and visa status are personal information. Limit who can see them, log access, and keep them only as long as your privacy policy and record keeping obligations require. Our [identity verification guide](/guides/identity-verification-australia) covers the wider identity side.

## How should a roster handle the student work limit?

**Check each published roster against 48 hours per fortnight during study periods, and remember your system only sees the hours you give the worker.** The Department of Education's 2023 factsheet says the cap was reinstated on 1 July 2023 at 48 hours per fortnight, that international students may work unlimited hours during their holiday breaks, and that doctorate and masters by research students remain exempt. VEVO shows each worker's actual conditions, so drive the rule from the check result, not from an assumption about the visa type.

### Worked example: a fortnight for one student (hypothetical)

A labour hire firm places a student visa holder at two host sites during semester.

| | Site A | Site B | Total |
|---|---|---|---|
| Week 1, worked | 22 hours | 6 hours | 28 hours |
| Week 2, rostered | 15 hours | 6 hours | 21 hours |
| Fortnight | | | 28 + 21 = 49 hours |

The fortnight comes to 49 hours, 1 hour over the 48 hour limit, so the roster should flag the last shift before it is published and offer a shorter one. If the student also works for another employer, those hours count too, which is why the onboarding form should ask about other work and the worker should confirm their total each fortnight.

## Is automating the checks worth it?

**For a business placing hundreds of visa holders, yes; for a few hires a year, the free manual check is fine.** Here is the arithmetic for a hypothetical labour hire firm with 300 workers on temporary visas, rechecking each one monthly.

| Line | Working | Result |
|---|---|---|
| Checks a year | 300 workers × 12 months | 3,600 checks |
| Manual time, assuming 4 minutes a check | 3,600 × 4 minutes = 14,400 minutes; 14,400 ÷ 60 | 240 hours |
| Manual cost, assuming $40 an hour for admin time | 240 × $40 | $9,600 a year |
| Provider cost, using $2 a check only as an illustration | 3,600 × $2 | $7,200 a year |

The 4 minutes, $40 an hour and $2 a check are assumptions for the example, not quotes; get real prices from the providers you shortlist. The bigger difference is not the dollars. Scheduled rechecks and expiry alerts don't depend on someone remembering, and every check leaves the same evidence.

## What does it cost to build the workflow around VEVO?

**Connecting your own system to a provider's API is usually a one way integration in the $5k to $18k band; adding roster rules, rechecks and an evidence trail across systems moves it into the two way band of $16k to $60k.** These are typical Australian ranges from our [API integration cost guide](/guides/api-integration-cost-australia) (AUD, ex GST), not quotes.

| Scope | Typical band |
|---|---|
| Turn on the check in your existing HR platform and adjust the onboarding flow | Mostly configuration; often no build |
| Trigger provider checks from your ATS or onboarding portal and store the result | One way band, $5k to $18k |
| Webhooks for visa changes, recheck scheduling, blocks on placements and shifts, hours limit checks in the roster | Two way band, $16k to $60k |
| Provider fees | Per check or subscription, from the provider; most don't publish prices |
| Maintenance | About 15 to 20% of the build a year; see our [software maintenance cost guide](/guides/software-maintenance-cost) |

Most of the effort is not the API call. It is matching each result to the right worker and placement, handling checks that fail on bad passport details, and deciding who gets alerted when a visa is about to expire.

## How we would approach a VEVO integration

We would start by listing where visa holders enter your business (job boards, the ATS, onboarding forms, payroll), counting checks per month, and checking whether your current HR or payroll platform already does what you need, because that is often the cheapest answer. If a provider API makes sense, we would scope the permission capture, evidence storage, recheck rules and roster checks in a paid Discovery Audit, then build against the provider's test environment. Your migration adviser or lawyer owns the interpretation of visa conditions; we build what they sign off. See our [API development](/services/api-development) service, our [labour hire software](/solutions/labour-hire-software) page for licensing and Same Job Same Pay, and our [recruitment agency software](/solutions/recruitment-agency-software) page for the wider candidate workflow.
