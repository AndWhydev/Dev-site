---
layout: answer
title: "How do I add Medicare and health fund claiming to custom software?"
metaTitle: "Add Medicare and Health Fund Claiming to Custom Software"
description: "How custom practice software claims Medicare, DVA and health funds in Australia: through Tyro or HICAPS, or a direct Services Australia integration."
eyebrow: "Integration guide"
category: australia
published: 2026-12-10
updated: 2026-12-21
summary: "Usually through a claiming partner, not Services Australia directly. Tyro Health and HICAPS already handle Medicare and private health fund claims, so custom software can pass claims to them. Connecting straight to Medicare's web services means registering as a developer, building to its specifications and passing integration testing for a Notice of Integration."
method:
  - "Services Australia steps come from its software developer, HI Service, web services, online claiming and Medicare Easyclaim pages, read on 10 December 2026. Where an older Services Australia page conflicts with a newer one, this page follows the newer one and says so."
  - "Tyro details come from Tyro's Integrated EFTPOS developer documentation and its iClient Health certification criteria, read on 10 December 2026. Tyro Health account and API key details come from the Cliniko and splose help pages that describe their Tyro Health integrations."
  - "HICAPS details come from its practice management system interface page, read on 10 December 2026. We could not open HICAPS's software partner page, so this page makes no claim about its developer tools."
  - "Build ranges come from our API integration cost guide: typical effort at Australian agency day rates, AUD, ex GST. They are ranges, not quotes, and exclude any fees the claiming provider or your practice software vendor charges."
  - "This page is general information about software integration, not billing, legal or compliance advice."
faqs:
  - q: "Can a clinic connect its own app straight to Medicare?"
    a: "Only by becoming a registered software developer with Services Australia. An authorised officer, such as a director, registers the organisation in the Health Systems Developer Portal, accepts the Interface Agreement, builds to the web services specifications and passes integration testing. Claims can only be sent after Services Australia issues a Notice of Integration. Most single clinics are better served by a claiming partner or their existing practice software."
  - q: "Does HICAPS charge to integrate with practice software?"
    a: "HICAPS says it does not charge for practice management system integration, but some software vendors may charge to turn it on or maintain it. Private health insurance claims and EFTPOS through HICAPS need a HICAPS terminal; HICAPS Digital handles online government scheme claims without one."
  - q: "Can DVA claims go through Medicare Easyclaim?"
    a: "No. Tyro's Medicare Easyclaim integration guide says DVA and ACIR claims cannot be claimed through Easyclaim and must go through Medicare Online. Tyro Health's online claiming, as described by Cliniko and splose, does support DVA claims."
  - q: "Do we still need a PKI site certificate for Medicare Online?"
    a: "Not for current software. Services Australia's web services page, updated 15 June 2024, says adaptor technology could no longer be used for Medicare Online, DVA, AIR, ECLIPSE and PBS Online from 31 March 2023, and that web services use PRODA instead of PKI. Some older Services Australia pages still mention PKI, so follow the newer page."
  - q: "How long does a Medicare integration take?"
    a: "Services Australia says there is no set development timeframe. Your software must pass every integration test, which you book through the developer portal, before you receive a Notice of Integration. A claiming partner integration is usually faster because the partner already holds the government and fund connections."
  - q: "What do practitioners need before our software can claim?"
    a: "Each practitioner needs a Medicare provider number, and those numbers must match exactly in your software and the claiming provider, or claims fail. For direct Medicare Online claiming, every health professional also signs the online claiming provider agreement form (HW027), and the practice links its PRODA organisation to the Medicare Online, ECLIPSE, DVA and AIR service."
sources:
  - title: "Get started as a software developer"
    url: "https://www.servicesaustralia.gov.au/get-started-software-developer"
    publisher: "Services Australia"
  - title: "Healthcare Identifier (HI) Service for software developers"
    url: "https://www.servicesaustralia.gov.au/healthcare-identifier-hi-service-for-software-developers"
    publisher: "Services Australia"
  - title: "Web services for digital health channels"
    url: "https://www.servicesaustralia.gov.au/what-are-web-services?context=20"
    publisher: "Services Australia"
  - title: "Connect to online claiming systems"
    url: "https://www.servicesaustralia.gov.au/connect-to-online-claiming-systems"
    publisher: "Services Australia"
  - title: "Medicare Easyclaim"
    url: "https://www.servicesaustralia.gov.au/medicare-easyclaim"
    publisher: "Services Australia"
  - title: "Software vendors for Medicare Easyclaim"
    url: "https://www.servicesaustralia.gov.au/software-vendors-for-medicare-easyclaim"
    publisher: "Services Australia"
  - title: "Integrated Private Health Fund claiming"
    url: "https://docs.integrated-eftpos.tyro.com/integrated-eftpos/iclient/implementation-guide/healthpoint-claiming/integratedprivatehealthfundclaiming"
    publisher: "Tyro"
  - title: "HealthPoint reports and reconciliation"
    url: "https://docs.integrated-eftpos.tyro.com/integrated-eftpos/iclient/implementation-guide/healthpoint-claiming/reportsandreconciliation"
    publisher: "Tyro"
  - title: "Integrated Medicare Easyclaim"
    url: "https://docs.integrated-eftpos.tyro.com/integrated-eftpos/iclient/implementation-guide/medicare-easyclaim"
    publisher: "Tyro"
  - title: "Medicare Easyclaim Integration"
    url: "https://docs.integrated-eftpos.tyro.com/integrated-eftpos/iclient/implementation-guide/medicare-easyclaim/medicare-easyclaim-integration"
    publisher: "Tyro"
  - title: "Integrated Medicare Easyclaim (links Tyro's iClient Health certification criteria)"
    url: "https://docs.integrated-eftpos.tyro.com/integrated-eftpos/iclient/implementation-guide/medicare-easyclaim"
    publisher: "Tyro"
  - title: "Integrate with Practice Management Software"
    url: "https://www.hicaps.com.au/products/practice-management-system-interface"
    publisher: "HICAPS"
  - title: "Integrate Cliniko with Tyro Health"
    url: "https://help.cliniko.com/en/articles/3401070-integrate-cliniko-with-medipass"
    publisher: "Cliniko"
  - title: "Connect and configure Tyro Health with splose"
    url: "https://support.splose.com/en/articles/4736360-connect-medipass-with-splose"
    publisher: "splose"
related:
  - title: "Physiotherapy clinic software"
    href: "/solutions/physiotherapy-clinic-software"
  - title: "Dental practice software"
    href: "/solutions/dental-practice-software"
  - title: "Psychology practice management software"
    href: "/solutions/psychology-practice-software"
  - title: "API integration cost in Australia"
    href: "/guides/api-integration-cost-australia"
  - title: "AI in healthcare: privacy, TGA rules and My Health Record"
    href: "/solutions/ai-in-healthcare"
service:
  title: "API development"
  href: "/services/api-development"
---

## Which claiming route should custom software use?

**Start with the route that keeps the government and health fund connections with someone who already holds them.** Building straight to Services Australia only makes sense when claiming is part of a product you plan to sell to other practices.

| Your situation | Usually the best route |
|---|---|
| A clinic on Cliniko, splose, Best Practice or similar, wanting a custom booking app or patient portal | Leave claiming in the practice software and build around it |
| A custom practice system for one clinic or group, card payments and claims online | A claiming partner that practice software already connects to, such as Tyro Health |
| A custom system where patients claim from their health fund at the counter | Terminal integration through Tyro or HICAPS |
| Practice software you will sell to other clinics, with Medicare, DVA or ECLIPSE built in | Direct Services Australia web services integration, often alongside a terminal partner |

Most of the cost and risk sits in claim rules, reconciliation and failed claims, not in sending the first request. A partner absorbs much of that. Our [physiotherapy clinic software](/solutions/physiotherapy-clinic-software) page shows how many funders one allied health patient can involve, which is why claiming is rarely worth owning outright.

## What does each claiming route cover?

**Coverage differs by channel, so map every claim type your practice makes before choosing.** What each source says, checked on 10 December 2026:

| Route | What the source says it covers | What your software does |
|---|---|---|
| Tyro Health online | Medicare, DVA and private health insurance claims, plus card payments, from an invoice (Cliniko and splose help pages) | Holds the Tyro Health API key and sends claims with matching provider numbers |
| Tyro terminal: HealthPoint | Private health fund claims, with the patient's fund card on the terminal | Builds the claim items and calls Tyro's iClient; the terminal sends the claim to the fund |
| Tyro terminal: Medicare Easyclaim | Bulk billed, fully paid and part paid Medicare claims | Sends the claim through iClient; reconciles bulk bill claims separately |
| HICAPS terminal | Private health insurance claims and EFTPOS | Sends claims from the practice software; results come back to it |
| HICAPS Digital | Online government scheme claims without a terminal | Integrates with HICAPS Digital as well as the terminal |
| Services Australia web services | Bulk bill, private patient and in patient claims, DVA, private health insurer claims, patient verification and claim status (Services Australia's online claiming page) | Implements each web service itself and passes integration testing |

Easyclaim has gaps. Tyro's integration guide says DVA and ACIR claims can't be made through Easyclaim and must go through Medicare Online, and in hospital items, claims with non standard referrals and claims needing non standard text aren't eligible. Services Australia's Easyclaim software list names Tyro, Commonwealth Bank and NAB through HICAPS as the institutions behind the practice software it lists.

## What does a direct Medicare integration involve?

**Registration as a software developer, a legal agreement, a build to Services Australia's web services, and passing integration testing before a single live claim.** Services Australia's steps for developers:

1. An authorised officer of your organisation, such as a director, creates an individual PRODA account.
2. They register the organisation in the Health Systems Developer Portal. Services Australia reviews the request and makes contact.
3. Sign in and accept the Interface Agreement, which Services Australia describes as a legal contract between your organisation and the agency. Technical resources follow by email.
4. Invite your developers to the portal.
5. Build for web services. Services Australia says there is no set development timeframe, and its Online Technical Support team helps during development.
6. Run your own preliminary testing.
7. Book integration testing through the portal. The software must pass every test.
8. Receive a Notice of Integration. Only then can the product transmit claims.
9. Each practice using the product registers for the claiming channel, for example with the online claiming provider agreement form.

If the software also reads or stores Individual Healthcare Identifiers, the HI Service has its own two tests: a notice of connection run by Services Australia, and conformance testing run by the Australian Digital Health Agency, which Services Australia says has no associated cost. Services Australia recommends finishing the notice of connection first.

Older guides talk about adaptors and PKI site certificates. Services Australia's web services page, updated 15 June 2024, says adaptor technology could no longer be used for Medicare Online, DVA, AIR, ECLIPSE or PBS Online from 31 March 2023, and that web services authenticate through PRODA instead of PKI.

## What do claiming partners expect from your software?

**Even through a partner, your software owns the claim data, the item numbers and the reconciliation, and terminal integrations must meet the partner's certification criteria.** Points from Tyro's integration documentation:

- **Claim limits:** a HealthPoint claim takes at most 16 items, each with a service date, item code, amount in cents and patient ID.
- **Item numbers come from you:** Tyro says item numbers must come from the practice software, change over time and differ by fund.
- **Cancellations are same day only,** and need the same payload as the original claim.
- **Settlement runs through HealthPoint:** approved claims are paid in HealthPoint's settlement and appear in its payments reconciliation report, except HCF, which HealthPoint treats as non consolidated and settles separately.
- **Approved doesn't always mean paid:** for a fully paid Easyclaim, Tyro says an approved response only means the claim was submitted, so your software must read Medicare's acceptance type.
- **Bulk bill claims aren't assessed in real time,** and must be reconciled. Bulk Bill Integrated Reporting needs Medicare certification, which Tyro says is separate from Tyro's.
- **Certification has compulsory features:** Tyro's iClient Health criteria list integrated purchases, refunds, claim cancellation, multi merchant support for several providers, a Tyro settings page and terminal pairing as compulsory.

For online claiming through Tyro Health, the Cliniko and splose help pages describe the same pattern from the practice side: generate an API key in Tyro Health, paste it into the software, and make provider numbers and types match Tyro's exactly or claims fail. splose also notes Tyro reviews each new account before claims go through, and that Medicare and DVA claims need referral details.

## What does the practice need to set up?

**Most of the setup is paperwork in the practitioners' names, and it can hold up go live as much as the code.** A checklist drawn from Services Australia, HICAPS and the Tyro Health help pages:

- [ ] A Medicare provider number for each practitioner, entered identically in your software and with the claiming provider.
- [ ] A PRODA individual or organisation account (or both), with the organisation linked to Medicare Online, ECLIPSE, DVA and AIR for direct claiming.
- [ ] The minor ID your software developer supplies, for direct Medicare Online claiming.
- [ ] The online claiming provider agreement form (HW027) signed by every health professional, with their consent if someone registers on their behalf.
- [ ] A merchant account and terminal with Tyro or HICAPS if patients claim from their fund at the counter.
- [ ] A Tyro Health account approved for each provider, if claiming online through Tyro Health.
- [ ] Bulk bill reporting set up, through HPOS or integrated reporting, so someone checks what was paid.

## What does it cost?

**The integration itself usually falls in our two way integration range of $16k to $60k (AUD, ex GST), because claiming means sending claims and reading results back.** That range comes from our [API integration cost guide](/guides/api-integration-cost-australia). Where a claim only needs to be pushed and the result shown, the lower bands can apply. A direct Services Australia integration costs more, because each web service is built to the agency's specifications and must pass testing before any claim is sent.

| Cost item | What the source says |
|---|---|
| HICAPS integration with practice software | HICAPS says it does not charge; some software vendors may charge to enable or maintain it |
| HI Service conformance testing | Services Australia says it has no associated cost |
| Services Australia developer registration | Its get started page lists no fees |
| Tyro Health claiming | Has its own fees, according to Cliniko; check Tyro Health's pricing before you compare |
| Maintenance | Plan for about 15 to 20% of the build a year, as with other integrations |

Claim rules, item numbers and fund support change, so the yearly cost is real. Tyro's documentation, for example, lists health funds its HealthPoint integration doesn't support.

## How we approach a claiming integration

We would start by listing every claim type the practice makes, then check whether its current software or a claiming partner already covers them, because that is cheaper than building claiming yourself. Where a custom system is the right call, we scope the claiming partner integration, reconciliation and failure handling in a paid Discovery Audit and confirm the route with the partner before building. See our [API development](/services/api-development) service, and our [dental practice software](/solutions/dental-practice-software) and [psychology practice software](/solutions/psychology-practice-software) pages for how claiming fits those practices.
