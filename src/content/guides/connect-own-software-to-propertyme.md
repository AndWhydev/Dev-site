---
layout: answer
title: "Can we connect our own software to PropertyMe?"
metaTitle: "Can You Connect Your Own Software to PropertyMe?"
description: "How Australian agencies connect their own software or AI to PropertyMe: the Advanced plan's read API, AiMe Connect, marketplace apps, NSW rules and costs."
eyebrow: "Integration guide"
category: explainer
published: 2026-12-23
updated: 2026-12-23
summary: "Yes, in three ways. PropertyMe's Advanced plan includes read access to its API, so your own dashboards, reports or portals can read your rent roll. AiMe Connect, on the same plan, lets Claude or ChatGPT read your portfolio. A product serving many agencies applies to join PropertyMe's marketplace. Neither agency route writes data back at the time of writing."
method:
  - "Plan names, prices and the features each plan adds come from PropertyMe's Australian pricing page (modified 25 November 2026) and its plan comparison page (modified 16 September 2026), both read on 23 December 2026. Prices are AUD, ex GST, per 100 properties a month."
  - "The integrations listed and the marketplace application link come from PropertyMe's integrations page (modified 16 December 2026), read on 23 December 2026. We could not open the marketplace application page itself, so this page quotes no marketplace fee or eligibility test."
  - "What AiMe Connect does, which plan it needs and its read only status come from launch reports in PropTech Connect (9 October 2026) and Elite Agent (7 October 2026), and Elite Agent's 10 November 2026 interview with PropertyMe's chief growth officer."
  - "The renter rules come from NSW Fair Trading's third party apps page (last updated 19 May 2025), the Fair Trading Commissioner's guidance on personal information, the NSW Government's 25 September 2026 media release and the OAIC's tenancy page, all read on 23 December 2026."
  - "Build ranges come from our dashboard and property management pages: typical Australian agency effort, AUD, ex GST. They are ranges, not quotes. Both worked examples are hypothetical."
faqs:
  - q: "Does PropertyMe have an API?"
    a: "Yes. PropertyMe's pricing page lists a Read Access API as part of the Manage PM Advanced plan, and its integrations page invites software companies to apply to join its marketplace. The pricing page does not publish rate limits or say which records the read API covers, so ask PropertyMe for its documentation before you scope a build."
  - q: "Which PropertyMe plan includes API access?"
    a: "The Advanced plan, which PropertyMe describes as including API read access. At the time of writing it costs $205 per 100 properties a month, ex GST, against $180 for Standard, with a minimum of 200 properties. Premier sits above it on a contact us basis."
  - q: "Can Claude or ChatGPT read our PropertyMe data?"
    a: "Yes, through AiMe Connect, which PropertyMe made available from 8 October 2026 to agencies on the Advanced plan or above. Launch reports say it works with Claude and ChatGPT, uses Model Context Protocol, follows existing PropertyMe permissions and is read only in its first release."
  - q: "Can our software write data back into PropertyMe?"
    a: "Not through the routes open to an agency at the time of writing. The Advanced plan's API is described as read access, and AiMe Connect is read only, although PropertyMe's chief growth officer said in November 2026 that writing is coming. If you need to create jobs or records, ask whether an existing marketplace integration already does it."
  - q: "Can we make tenants use our own app?"
    a: "Not in NSW. NSW Fair Trading says tenants cannot be required to use a third party app to pay rent or to meet other obligations, such as reporting repairs, and landlords and agents must offer rent payment methods with no extra fees. Your app can be an option, never the only way."
  - q: "Do we need to worry about privacy if we connect AI to the rent roll?"
    a: "Yes. The Privacy Act covers agencies with annual turnover over $3 million and any tenancy database operator, and NSW agents must not use or disclose confidential client information without authorisation. NSW passed renter privacy laws in September 2026, expected to start in early 2027. Check what your AI tool does with data."
sources:
  - title: "Transparent pricing for every agency"
    url: "https://www.propertyme.com.au/pricing"
    publisher: "PropertyMe"
  - title: "Upgrade to PropertyMe's Standard Plan"
    url: "https://www.propertyme.com.au/upgrade"
    publisher: "PropertyMe"
  - title: "PropertyMe integrations"
    url: "https://www.propertyme.com.au/integrations"
    publisher: "PropertyMe"
  - title: "PropertyMe links Claude and ChatGPT to live agency data with AiMe Connect"
    url: "https://proptechconnect.com/propertyme-aime-connect-claude-chatgpt/"
    publisher: "PropTech Connect"
  - title: "PropertyMe AiMe Connect links AI to live property data"
    url: "https://eliteagent.com/propertyme-aime-connect-links-ai-to-live-property-data/"
    publisher: "Elite Agent"
  - title: "Ask your rent roll anything: PropertyMe plugs straight into Claude"
    url: "https://eliteagent.com/ask-your-rent-roll-anything-propertyme-plugs-straight-into-claude/"
    publisher: "Elite Agent"
  - title: "Use of third party apps for tenancy transactions"
    url: "https://www.nsw.gov.au/housing-and-construction/rules/use-of-third-party-apps-for-tenancy-transactions"
    publisher: "NSW Fair Trading"
  - title: "General obligations relating to personal information for agents and associated organisations"
    url: "https://www.nsw.gov.au/housing-and-construction/rental-forms-surveys-and-data/resources/fair-trading-commissioners-guidance/general-obligations"
    publisher: "NSW Fair Trading"
  - title: "Renters get landmark protections against privacy breaches and misleading rental ads"
    url: "https://www.nsw.gov.au/ministerial-releases/renters-get-landmark-protections-against-privacy-breaches-and-misleading-rental-ads"
    publisher: "NSW Government"
  - title: "Tenancy"
    url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/tenancy"
    publisher: "Office of the Australian Information Commissioner"
related:
  - title: "Property management software"
    href: "/solutions/property-management-software"
  - title: "Can ChatGPT or Claude read your Xero data?"
    href: "/guides/can-chatgpt-or-claude-read-xero-data"
  - title: "What is MCP?"
    href: "/guides/what-is-mcp"
  - title: "Dashboard development cost"
    href: "/guides/dashboard-development-cost"
  - title: "API integration cost in Australia"
    href: "/guides/api-integration-cost-australia"
service:
  title: "API development and integrations"
  href: "/services/api-development"
---

## What are the ways to connect your own software to PropertyMe?

**There are three routes, and which one fits depends on whether you want to read your data, ask questions of it, or sell a product to other agencies.** For most agencies the first question is simpler: does one of PropertyMe's existing integrations already do the job?

| Route | Who it suits | What it does | Plan needed |
|---|---|---|---|
| Existing integration | Any agency | Connects PropertyMe to tools such as Xero, simPRO, Snug, Inspection Express, or Power BI via SyncEzy | Depends on the integration |
| Read Access API | An agency building its own reports, dashboards or portals | Lets your software read your PropertyMe data | Advanced or above |
| AiMe Connect | An agency that wants Claude or ChatGPT to answer questions about its portfolio | Read only AI access, following PropertyMe permissions | Advanced or above |
| Marketplace application | A software company serving many agencies | An approved integration listed on PropertyMe's integrations page | Set by PropertyMe on application |

PropertyMe's integrations page lists about 60 integrations at the time of writing, grouped into safety, maintenance, documents, utilities, marketing, payments and inspections. Check it before you brief a developer. A reporting need may already be met by Power BI via SyncEzy, and a maintenance need by simPRO, ServiceM8 via SyncEzy or Tapi.

## What does the Advanced plan's API give you?

**It gives your software read access to your agency's PropertyMe data, on the Advanced plan or above.** PropertyMe's comparison page lists "API Read Access" among the features Advanced adds over Standard, alongside Bills AI. PropertyMe's upgrade page also lists Reply with AiMe and AiMe Comply under Advanced, while its pricing page lists them under Standard, so confirm which plan includes them.

Read access is enough for a lot of useful work: a portfolio dashboard, an owner reporting portal, arrears and lease renewal alerts in your own tools, or joining rent roll data with your CRM or accounts. It is not enough for anything that changes PropertyMe, such as creating maintenance jobs, updating tenancies or posting bills. Those still happen in PropertyMe or through an integration that has write access.

The pricing pages do not publish the API's details. Before you scope a build, get these answers from PropertyMe in writing:

- [ ] Which records the read API covers: properties, tenancies, owners, contacts, inspections, maintenance jobs, trust transactions
- [ ] How your software authenticates, and who in the agency can issue and revoke access
- [ ] Rate limits, and how far back history can be pulled
- [ ] Whether PropertyMe sends change notifications, or your software has to check for changes on a schedule
- [ ] Whether access continues if you drop back to Standard, and what happens to your build if it does
- [ ] Where the API documentation lives and how much notice PropertyMe gives of breaking changes

## Can Claude or ChatGPT read your PropertyMe data?

**Yes. AiMe Connect, available since 8 October 2026, links an agency's own Claude or ChatGPT account to its live PropertyMe data, and it needs the Advanced plan or above.** PropertyMe's pricing page lists AiMe Connect among the Advanced plan's features.

Launch reports in PropTech Connect and Elite Agent describe how it works:

- **Which AI tools.** Claude and ChatGPT, on desktop, web and mobile.
- **How it connects.** Model Context Protocol, which the launch report calls an emerging standard for connecting AI assistants to business software. Our guide to [what MCP is](/guides/what-is-mcp) explains it.
- **What it reads.** Portfolios, properties, tenancies, inspections, maintenance jobs, tasks, lease renewals, team members and contacts, including owners, tenants and suppliers.
- **What it can change.** Nothing, in the first release. It is read only, and it follows existing PropertyMe permissions, with the agency controlling who has access.

In Elite Agent's November 2026 interview, PropertyMe's chief growth officer said writing into PropertyMe is coming. Until it arrives, AiMe Connect answers questions and a person makes the change in PropertyMe. That is the same pattern Xero chose for its AI connectors, covered in our guide to [whether ChatGPT or Claude can read your Xero data](/guides/can-chatgpt-or-claude-read-xero-data).

Before you switch it on, check the data settings of the AI plan your staff use. In the same interview, PropertyMe's chief growth officer said free AI plans may train on data, while paid plans let you set how data is used.

## What does connecting cost?

**The ongoing cost is the step up to the Advanced plan, $25 per 100 properties a month ex GST at the time of writing, plus whatever you build.** AiMe Connect and the read API come with the plan; neither report nor pricing page lists a separate fee for them.

| Plan | Price per 100 properties a month (AUD, ex GST) | Relevant features |
|---|---|---|
| Basic | $145 | Trust accounting with payments |
| Standard | $180 | Xero integration, bank feeds, insights dashboard and reporting |
| Advanced | $205 | Adds API read access, AiMe Connect and Bills AI |
| Premier | Contact PropertyMe | Adds group reporting and a dedicated email domain |

Manage PM plans have a minimum of 200 properties. PropertyMe also lists a start up package for up to 100 properties at $190 a month ex GST.

**Worked example 1 (hypothetical): a 400 property rent roll moving from Standard to Advanced.**

- Standard: 4 × $180 = $720 a month
- Advanced: 4 × $205 = $820 a month
- Step up: $820 minus $720 = $100 a month, or $100 × 12 = $1,200 a year ex GST ($1,320 with GST)

**Worked example 2 (hypothetical): the same agency adds a KPI dashboard that joins PropertyMe with its CRM and Xero.**

- Build: $8,800 to $27,000, the range in our [dashboard cost guide](/guides/dashboard-development-cost) for a KPI dashboard with two or three sources
- Plan step up: $1,200
- First year: $8,800 + $1,200 = $10,000, up to $27,000 + $1,200 = $28,200 ex GST

Larger builds over the platform, such as an owner portal or maintenance triage, sit higher. Our [property management software page](/solutions/property-management-software) gives indicative ranges for those. Budget for upkeep too: APIs change, and a connection that nobody watches breaks quietly.

## What if you are building a product for many agencies?

**Apply to PropertyMe's marketplace, and treat approval as a business decision PropertyMe makes, not a technical step.** The integrations page links software companies to an application to join the marketplace. We could not open that page when we checked, so this page does not quote its fee or eligibility test; read it before you commit to a product plan.

The Advanced plan's read API is an agency's own access to its own data. A product sold to many agencies is a different relationship, so plan for these questions early:

1. Does PropertyMe already list a competitor doing the same job?
2. What does PropertyMe charge integrators, and does that change your pricing?
3. Will each agency need the Advanced plan for your product to work?
4. Can your product write back, or only read?
5. What happens to your customers if PropertyMe changes its terms?

Our [API integration cost guide](/guides/api-integration-cost-australia) covers how platform fees and rate limits change the cost of an integration.

## What do NSW rental and privacy rules mean for your build?

**A connection to the rent roll moves renter and owner personal information into new systems, so the rules on that information travel with it.** These are the points that change how software is built, for agencies operating in NSW:

| Rule | Source | What it means for software |
|---|---|---|
| Tenants cannot be required to use a third party app to pay rent or meet other obligations, such as reporting repairs | NSW Fair Trading, Residential Tenancies Act 2010 s 35 and Residential Tenancies Regulation 2019 cl 5 | A tenant app is an option. Keep the other channels working |
| Agents must offer ways to pay rent with no extra fees beyond normal bank charges | NSW Fair Trading | Don't make a fee bearing payment flow the default |
| An agent must not use or disclose confidential information, including personal information, unless the client authorises it or the law requires it | Property and Stock Agents Regulation 2022, Schedule 1 | Check authority before sending client data to an AI tool or another vendor |
| Most organisations with turnover over $3 million must comply with the Privacy Act, and any tenancy database operator is covered regardless of turnover | NSW Fair Trading and the OAIC | Collect only what is needed, secure it, and destroy it when it is no longer needed |
| New NSW renter privacy laws passed in September 2026, with rules on storing and destroying personal data and penalties up to $49,500 for corporations | NSW Government media release | Expected to start in early 2027; design retention and deletion in now |

The Fair Trading Commissioner's guidance also recommends written procedures for collecting, using, storing and disposing of personal information, and says providers of third party rental apps should consider the guidance too. If your agency sits under the $3 million threshold, our guide to [the Privacy Act for small business software](/guides/privacy-act-small-business-software) explains when the Act still applies. Your licensee and legal adviser own the compliance calls; this page is general information.

## Should you build anything at all?

**Build only when an existing integration, AiMe Connect or PropertyMe's own reports can't do the job.** A simple way to decide:

| What you want | Start with |
|---|---|
| Plain language answers about arrears, renewals or a single property | AiMe Connect on the Advanced plan |
| Standard reporting in Power BI | The Power BI via SyncEzy integration listed by PropertyMe |
| Trade jobs flowing to a field service tool | The simPRO, ServiceM8 or Tapi integrations listed by PropertyMe |
| A dashboard joining PropertyMe with your CRM and accounts | A small custom build on the read API |
| An owner portal with your branding and your own reports | A custom build on the read API |
| A product you sell to other agencies | A marketplace application, before any code |

If you run Console Cloud or PropertyTree instead, ask your vendor the same questions: what the API reads and writes, which plan includes it, and what it costs.

## How AWLabs approaches a PropertyMe integration

We start by checking what PropertyMe's integrations and AiMe Connect already do for you, because the cheapest build is the one you don't need. If custom work is needed, it starts with our Discovery Audit, a paid step credited in full against the build, then a fixed price Schedule of Work with three options: The Minimum, The Recommended and The Complete. Senior engineers lead every build, updates come every Tuesday and Friday in Sydney business hours, and the code is assigned to you as it is paid for. We haven't yet delivered a PropertyMe integration and we aren't a PropertyMe partner; we build to the access PropertyMe grants you. See our [API development and integrations](/services/api-development) service.
