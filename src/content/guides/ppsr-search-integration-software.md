---
layout: answer
title: "How do I connect my software to the PPSR, and what does it cost?"
metaTitle: "Connect Your Software to the PPSR: Routes and Costs"
description: "How Australian dealers, lenders, hire firms and wholesalers link software to the PPSR: B2G web services, a reseller or bulk upload, with fees and build costs."
eyebrow: "Integration guide"
category: australia
published: 2026-12-15
updated: 2026-12-15
summary: "Through the PPSR's business to government (B2G) channel, a SOAP web service for high volume users, or through a provider already connected. The PPSR lists no fee for B2G access; you pay the usual $2 online search and $6 to $115 registration fees. A typical build is a one way integration costing $5k to $18k."
method:
  - "B2G access steps, protocol, security and payment rules come from the PPSR's Accessing the B2G channel, B2G hub, B2G technical resources, B2G security, B2G support and B2G channel terms of use pages, and the B2G account application form page, read on 15 December 2026."
  - "Fees come from the PPSR fees page, read on 15 December 2026, which says the fees are set by the Personal Property Securities (Fees) Determination 2018 and are not subject to GST. Search types come from the PPSR's searching page, PPSR Car Check details from its Car Check page, and search volumes from AFSA's March quarter 2026 statistics release."
  - "Dealer search obligations come from the NSW Government's PPS Register page for motor dealers. Reseller features come from Equifax's PPSR products page and Dye & Durham's bulk searching page; neither publishes prices, so this page states none."
  - "Build ranges come from our API integration cost guide: typical effort at Australian agency day rates, AUD, ex GST. They are ranges, not quotes. Both worked examples are hypothetical."
  - "This page is general information about software integration, not legal advice about security interests. Ask your lawyer what to register and how to describe collateral."
faqs:
  - q: "Does the PPSR have an API?"
    a: "Yes. It is called the business to government (B2G) channel. It is a SOAP web service, not a REST API, and supports registrations, searches, secured party groups, reports and alert notifications. The PPSR describes it as a way for businesses with a high volume of transactions to build their own interface to the register."
  - q: "How much does a PPSR search cost?"
    a: "The PPSR's fees page lists $2.00 for an online search and $7.00 through the contact centre, with no GST. Search certificates, new or copies, cost nothing. The same fees apply whether you search in the web interface or through B2G. The fees page says they come from the Personal Property Securities (Fees) Determination 2018."
  - q: "Is there a fee to use the PPSR B2G channel?"
    a: "The PPSR's B2G pages list no access fee. You need a PPSR customer account, and transactions are charged per search or registration from a prepaid balance or a credit account. The PPSR says pay as you go isn't available to B2G clients, and its credit accounts have a minimum credit limit of $5,000 in monthly activity."
  - q: "Can I search the PPSR by number plate?"
    a: "No. NSW Government guidance for motor dealers says there is no provision for searching or registering an interest by plate or engine number. You search by VIN, or the chassis number if there is no VIN, and you only get protection if the number entered is correct."
  - q: "Does a PPSR search show if a car is stolen or written off?"
    a: "Usually. A serial number search also requests data from NEVDIS, the national vehicle database, which can show written off and stolen status, make, model and colour. The PPSR says that data isn't available for Tasmanian vehicles and that it gives no refunds when NEVDIS data is missing or out of date."
  - q: "Should we use a reseller or connect directly to the PPSR?"
    a: "Use a reseller or your platform's built in PPSR feature unless you run high volumes, need registrations tightly tied to your own workflow, or want to avoid a middleman's per transaction margin. A direct B2G connection means building and maintaining a SOAP integration, passing testing in the PPSR's Discovery environment and keeping a funded account."
sources:
  - title: "Accessing the B2G channel"
    url: "https://www.ppsr.gov.au/accessing-b2g-channel"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "B2G hub"
    url: "https://www.ppsr.gov.au/b2g-hub"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "B2G technical resources"
    url: "https://www.ppsr.gov.au/b2g-hub/b2g-technical-resources"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "B2G security"
    url: "https://www.ppsr.gov.au/b2g-hub/security"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "B2G channel terms of use"
    url: "https://ppsr.gov.au/b2g-channel-terms-use"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "PPSR fees"
    url: "https://www.ppsr.gov.au/fees"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "Searching the PPSR"
    url: "https://ppsr.gov.au/searching"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "PPSR Car Check"
    url: "https://www.ppsr.gov.au/carcheck"
    publisher: "Australian Financial Security Authority (PPSR)"
  - title: "AFSA reports steady growth in PPSR activity in March quarter 2026"
    url: "https://www.afsa.gov.au/news/afsa-reports-steady-growth-ppsr-activity-march-quarter-2026"
    publisher: "Australian Financial Security Authority"
  - title: "Personal properties security for motor dealers"
    url: "https://www.nsw.gov.au/business-and-economy/running-a-business/industry-specific-business-requirements/working-as-a-motor-dealer/pps-register"
    publisher: "NSW Government"
related:
  - title: "Car dealership software in Australia"
    href: "/solutions/car-dealership-software"
  - title: "Equipment hire software in Australia"
    href: "/solutions/equipment-hire-software"
  - title: "Wholesale distribution software in Australia"
    href: "/solutions/wholesale-distribution-software"
  - title: "How much does API integration cost in Australia?"
    href: "/guides/api-integration-cost-australia"
  - title: "Australian business data APIs"
    href: "/guides/australian-business-data-apis"
service:
  title: "API development and integrations"
  href: "/services/api-development"
---

## Which way should our software connect to the PPSR?

**Pick by volume and by how tightly the PPSR step has to sit inside your own workflow.** The Personal Property Securities Register (PPSR), run by the Australian Financial Security Authority (AFSA), offers people the web interface and offers software the business to government (B2G) channel. Between those sit providers that already hold a connection.

| Your situation | Usually the best route |
|---|---|
| A few searches or registrations a week | The PPSR web interface, with the certificate saved to your record by hand or by upload |
| Your dealer, lending or rental platform already offers PPSR searching | Use it, and build only what it lacks, such as reporting or alerts |
| Hundreds of transactions a month, but no need for live results inside your system | A reseller's bulk upload or portal, with a file export from your system |
| Every used car, loan or trade account must clear a PPSR step before it moves on | A direct B2G integration, or a reseller's API if it offers one |
| You sell software to dealers, lenders or hire firms | A direct B2G integration you own and maintain |

The PPSR is busy. AFSA reported more than 3.3 million searches in the March quarter of 2026, up 7.0% on a year earlier, and motor vehicle serial number searches were 57.9% of them. That volume is why dealer groups and lenders end up wanting the search inside their own systems rather than in a browser tab.

## What does the PPSR charge?

**Searches cost $2.00 online, registrations $6.00 to $115.00 depending on how long they last, and most changes and every discharge are free.** These are the fees on the PPSR's fees page, checked on 15 December 2026. The page says PPSR fees are not subject to GST and come from the Personal Property Securities (Fees) Determination 2018.

| Transaction | Online fee | Notes |
|---|---|---|
| Search (serial number, grantor, registration number and others) | $2.00 | $7.00 through the contact centre |
| Search certificate, new or a copy | No fee | Save one against every record |
| Registration, 7 years or less | $6.00 | Online only |
| Registration, more than 7 and up to 25 years | $25.00 | Online only |
| Registration, no set end date | $115.00 | Online only |
| Later end date or added grantor | $6.00, $25.00 or $115.00 | Same bands as a new registration |
| Minor changes, such as an earlier end date or removing a grantor | No fee | Online only |
| Ending a registration (discharge) | No fee | Online only |

The B2G channel pays the same transaction fees as the web interface. The PPSR's B2G pages list no separate fee for access, but they do require a PPSR customer account funded by prepayment or credit.

## What can software do through B2G?

**Search, register, amend and discharge, manage secured party groups, run reports and receive alerts, through a SOAP web service.** The PPSR's technical resources page lists four interface versions in use, 2022, 2016, 2015 and 2011, and what each supports.

| Capability | What the PPSR says |
|---|---|
| Protocol | SOAP 1.1, SOAP 1.2 and SOAP HTTP binding; messages must comply with the WSDL; MTOM for files |
| Authentication | A B2G username and password sent as a WS Security UserNameToken in the SOAP header; client certificates are not used for authentication |
| Transport | TLS 1.2 with the strong ciphers the PPSR lists; SSL is no longer used |
| Functions on 2016 and 2022 | Registrations, searches, secured party groups, reports, alert notifications, client billing references and extra notification addresses |
| Mandatory functions | Ping and change B2G password |
| Not available in B2G | Account management and user management, which stay in the web interface |
| Availability checks | Opt in checks for payment, registration, search and search certificate services, on the 2016 and 2022 versions only |
| Vehicle data | NEVDIS written off codes arrive unformatted in the XML; your software decodes them if it displays them |

That last row catches teams out. The PPSR formats written off codes for people in its certificates and web interface, but a B2G client receives a raw code string, with each 4 character element describing the kind and location of damage. If staff will read written off details on your screens, budget time to decode and present them properly.

## How do we get B2G access?

**Build and test against the PPSR's Discovery test environment first, then apply for Production with the interface already working.** The PPSR's access steps, in order:

1. Download the test data, accept the Discovery terms and create a Discovery account set to prepay, funded with a test credit card.
2. Whitelist the PPSR's notification addresses and send the Discovery B2G access form with your external IP addresses. The PPSR whitelists individual IP addresses.
3. Receive a B2G username and password, and change the password on first connection through the SOAP header.
4. Build and test in Discovery with fictional data only. It is a test environment with weekly maintenance and no high priority fault fixing.
5. Create a Production account with the prepay option and complete the B2G account application. The PPSR says that form is only for businesses that have already gained Discovery access and have developed and tested their interface.
6. The PPSR configures firewall rules and roles and sends your Production credentials. Connect to the Production namespace and change the password.
7. Optionally apply for a credit account. The PPSR says invoices are monthly, payment is net 30 days and the minimum credit limit is $5,000 in monthly activity.

The PPSR's pages give no timeframe for any step, so allow for back and forth on IP addresses and credentials. The PPSR says its service centre can help with technical assistance but "does not provide support for interface development". The terms of use also require that only your authorised internal users reach the PPSR through your system, that you authenticate them and that you keep audit records of each user's use.

## What should a PPSR integration check before it searches or registers?

**The identifier, the timing and the evidence, because a wrong VIN or a late registration can leave you unprotected.** NSW Government guidance for dealers says a clear search gives protection under the Personal Property Securities Act 2009 (Cth), but no protection if the VIN or chassis number entered is incorrect. Build these checks in:

- [ ] Validate the VIN format and match it to the stock or asset record before the search runs.
- [ ] Never search by plate or engine number; NSW guidance says the register has no provision for either.
- [ ] Save the search certificate against the vehicle, loan or customer record, with the search date and the user who ran it.
- [ ] Flag Tasmanian vehicles, because the PPSR says NEVDIS stolen and written off data isn't available for them.
- [ ] For grantor searches on individuals, collect name and date of birth only for a real purpose, and protect them as personal information under the Privacy Act.
- [ ] For hire companies, track how long each hire actually runs and raise a registration task before it becomes a PPS lease. Our [equipment hire software](/solutions/equipment-hire-software) page covers the two year rule.
- [ ] For wholesalers using retention of title, create the registration task when a trade account opens, before goods ship. Our [wholesale distribution software](/solutions/wholesale-distribution-software) page explains the timing.
- [ ] Keep a person approving each registration and its collateral description. Software prepares; your lawyer's rules decide.

One search covers every state and territory, so a dealer group does not need a separate check per state. Record the result once and reuse the certificate, rather than paying for repeat searches nobody needs.

### Worked example: a dealer group's search costs

**Hypothetical figures, to show where the money actually goes.** Say a dealer group takes in 150 used cars a month and searches each one at trade in.

- Search fees: 150 × $2.00 = $300 a month, or $300 × 12 = $3,600 a year. No GST applies.
- Certificates: no fee, so saving one for every car adds nothing to that.
- Staff time if done by hand: say 4 minutes per search, including saving the certificate to the stock record. 150 × 4 = 600 minutes, which is 10 hours a month.
- At a hypothetical loaded staff cost of $45 an hour, that is 10 × $45 = $450 a month, or $5,400 a year.

The PPSR fees stay the same whichever route you pick. What an integration saves is the staff time and the risk of a typed VIN being wrong. At this volume, a $5k to $18k one way integration takes roughly one to three years to pay back on staff time alone: $5,000 ÷ $5,400 is about 0.9 years and $18,000 ÷ $5,400 is about 3.3 years, before maintenance. A group searching 1,000 cars a month reaches payback far faster; a single yard searching 20 may never need one.

### Worked example: a hire company's registrations

**Hypothetical figures.** Say a hire company registers 30 long hires a month, each for 7 years or less.

- Registration fees: 30 × $6.00 = $180 a month.
- Discharges when hires end: no fee.
- If 5 of those hires were instead registered with no set end date: 5 × $115.00 = $575, plus 25 × $6.00 = $150, so $725 that month.

The fee bands make the end date choice a cost decision as well as a legal one, so the software should show the fee before a person approves the registration.

## Should we use a reseller instead?

**Often, yes: a provider that already connects to the PPSR saves you the B2G build, at the cost of its own fees and its product's limits.** What two providers' own pages say, checked on 15 December 2026:

| Provider | What its page describes | Prices published? |
|---|---|---|
| Equifax | PPSR searches alone or combined with a credit report, grantor, serial number and registration number searches, bulk registrations, amendments, renewals and discharges by single file upload, and a VIN validated serial number search | No, contact for pricing |
| Dye & Durham | Bulk ordering for up to 2,000 requests by CSV in its Unity Search platform, a manual bulk service, and a bulk PPSR registration amendment product | No, a quote is provided upfront |

Neither page describes a public API for connecting your own software, so ask each provider directly whether one exists and what it costs per transaction. Also check your existing platform first: if your dealer management, loan origination or rental system already offers PPSR searching, switching it on is usually cheaper than any build. The [car dealership software](/solutions/car-dealership-software) page covers how dealer systems fit together.

A direct B2G connection makes more sense when the PPSR step gates your own workflow, when you sell software to others in the industry, or when a provider's margin on each transaction adds up to more than the cost of owning the integration.

## What does the build cost?

**Most PPSR integrations are one way: send a VIN or grantor, store the result and certificate. That sits in the $5k to $18k band (AUD, ex GST) in our [API integration cost guide](/guides/api-integration-cost-australia).** Registrations with amendments, discharges and alert handling push toward the two way band.

| Item | What to expect |
|---|---|
| Serial number search with certificate saved to your records | One way band, $5k to $18k |
| Registrations, amendments, discharges and alerts tied to your workflow | Two way band, $16k to $60k |
| A reseller connection instead of direct B2G | Similar build effort if the reseller has an API, plus its transaction fees |
| PPSR transaction fees | $2.00 a search and $6.00 to $115.00 a registration, the same on every route |
| B2G access | No fee listed; a funded prepay or credit account is required |
| Maintenance | About 15 to 20% of the build a year; see our [software maintenance cost guide](/guides/software-maintenance-cost) |

SOAP is older technology than most teams build with today, and that adds some effort: generating clients from the WSDL, handling WS Security headers and testing every fault response. It is still well understood, and the PPSR publishes the WSDLs. Pick the 2022 interface version, the newest the PPSR lists, so you get availability checks and client billing references.

## How we would approach a PPSR integration

We would start by counting your PPSR transactions per month by type, timing how long staff spend on each, and checking whether your current platform or an existing provider already covers the job, because that is often the cheapest answer. If a build makes sense, we would scope the identifiers, certificate storage, approvals and error handling in a paid Discovery Audit, then build and test against the PPSR's Discovery environment before you apply for Production access. See our [API development](/services/api-development) service, and our [Australian business data APIs](/guides/australian-business-data-apis) guide for the ABN, ASIC and other government lookups that often sit beside a PPSR check.
