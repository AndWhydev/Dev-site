---
layout: answer
title: "How much does a Salesforce integration cost in Australia?"
metaTitle: "How Much Does a Salesforce Integration Cost in Australia?"
description: "Salesforce integration costs in Australia: build ranges in AUD, the API add on Pro Suite needs, daily API limits, paid add ons and a worked example."
eyebrow: "Cost guide"
category: cost
published: 2026-12-24
updated: 2026-12-24
summary: "A custom Salesforce integration typically costs $5k to $18k (AUD, ex GST) for a scheduled one way sync and $16k to $60k for a reliable two way sync. Check your edition first: Salesforce lists the Web Services API as a paid add on for Pro Suite, while Enterprise and Unlimited include it. High volume extras cost more."
method:
  - "Edition prices come from Salesforce's Australian Sales Cloud pricing page (modified 18 November 2026) and small business pricing page (modified 27 October 2026), checked on 24 December 2026. Salesforce's pages don't say whether the AUD prices include GST."
  - "Add on prices come from Salesforce's Platform Add Ons page (modified 27 July 2026), checked on 24 December 2026. That page states its prices in USD, billed annually. Salesforce's Australian add on price list is a 2023 document, so we use it only where noted."
  - "API allocations, supported editions and limit behaviour come from Salesforce's developer documentation and developer blog, and the free integration user licences from the Salesforce Admins blog (updated 23 October 2025), all checked on 24 December 2026."
  - "Build ranges are the bands from our API integration cost guide, worked out at an assumed blended agency rate of $1,100 to $1,500 a day (AUD, ex GST). They are typical market ranges, not quotes."
  - "The worked example is hypothetical. Its business, user count and volumes are invented to show the arithmetic."
faqs:
  - q: "Does Salesforce charge for API access?"
    a: "On some editions. Salesforce's Platform Add Ons page lists the Web Services API at US$25 a user a month, billed annually, for Pro Suite and Professional, and says it is included in Enterprise and Unlimited licences. Its developer documentation says API access is on by default in Enterprise, Performance, Unlimited and Developer Edition orgs, and that Professional Edition can add it."
  - q: "Can Salesforce Starter Suite connect to other systems?"
    a: "Not through the standard Web Services API, as far as Salesforce's own pricing shows. Its small business pricing page lists the Web Services API as an add on for Pro Suite and leaves the Starter Suite cell blank. If you are on Starter and need a real integration, ask Salesforce what your options are before paying a developer to plan one."
  - q: "Do we need MuleSoft to integrate Salesforce?"
    a: "No. Many small and mid sized integrations call Salesforce's REST or Bulk APIs directly, or use an iPaaS such as Zapier, Make or n8n. MuleSoft suits larger organisations connecting many systems. Its plans need an annual contract and Salesforce lists them as contact for pricing, measured by Mule Flow and Mule Message capacity."
  - q: "What happens if our integration goes over the daily API limit?"
    a: "Salesforce describes the daily limit as a soft limit, so calls can continue past it for a while. If usage keeps climbing, a system protection limit blocks further calls with a REQUEST_LIMIT_EXCEEDED error until the 24 hour count drops. Set API usage notifications in Setup so you hear about it before the integration stops."
  - q: "How long does a Salesforce integration take to build?"
    a: "Using the effort bands on this page, a scheduled one way sync is typically 5 to 12 days of engineering and a reliable two way sync 15 to 40 days. Elapsed time is usually longer, because you need a sandbox, an integration user, API access confirmed on your edition and decisions about which system owns each field."
  - q: "Is there a ready made connector instead of a custom build?"
    a: "Often, for common pairs such as Salesforce and an accounting or marketing system. Check AppExchange and the other system's own integrations page first. A connector is usually cheaper to start. Custom work makes sense when the connector can't handle your fields, rules or volumes, or when you would pay for several connectors to cover one process."
sources:
  - title: "Sales Cloud pricing (Australia)"
    url: "https://www.salesforce.com/au/sales/pricing/"
    publisher: "Salesforce"
  - title: "Small Business CRM pricing (Australia)"
    url: "https://www.salesforce.com/au/small-business/pricing/"
    publisher: "Salesforce"
  - title: "Platform Add Ons"
    url: "https://www.salesforce.com/au/platform/pricing-add-ons/"
    publisher: "Salesforce"
  - title: "API Request Limits and Allocations"
    url: "https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html"
    publisher: "Salesforce Developers"
  - title: "Supported Editions and Required Permissions (REST API)"
    url: "https://developer.salesforce.com/docs/platform/api-rest/guide/intro-rest-compatible-editions.html"
    publisher: "Salesforce Developers"
  - title: "API Access in Group and Professional Editions"
    url: "https://developer.salesforce.com/docs/platform/isvforce/guide/dev-packages-api-access.html"
    publisher: "Salesforce Developers"
  - title: "API Limits and Monitoring Your API Usage"
    url: "https://developer.salesforce.com/blogs/2024/11/api-limits-and-monitoring-your-api-usage"
    publisher: "Salesforce Developers Blog"
  - title: "Best Practices for Configuring Your Integration User"
    url: "https://admin.salesforce.com/blog/2023/best-practices-for-configuring-your-integration-user"
    publisher: "Salesforce Admins"
  - title: "MuleSoft Integration and API Management pricing"
    url: "https://www.salesforce.com/au/mulesoft/anypoint-platform/pricing/"
    publisher: "Salesforce"
  - title: "Salesforce simplifies editions"
    url: "https://www.salesforce.com/au/news/stories/salesforce-simplifies-editions-2026/"
    publisher: "Salesforce"
related:
  - title: "How much does API integration cost in Australia?"
    href: "/guides/api-integration-cost-australia"
  - title: "HubSpot vs Salesforce for Australian businesses"
    href: "/guides/hubspot-vs-salesforce-australia"
  - title: "n8n vs Make vs Zapier (and when to go custom)"
    href: "/guides/n8n-vs-make-vs-zapier"
  - title: "How much does a custom CRM cost in Australia?"
    href: "/guides/custom-crm-development-cost-australia"
  - title: "Software maintenance cost"
    href: "/guides/software-maintenance-cost"
service:
  title: "CRM integration"
  href: "/services/crm-integration"
---

## How much does a Salesforce integration cost to build?

**Most Salesforce integrations land between $5k and $60k (AUD, ex GST) to build, depending on direction, volume and how clean the data is.** Salesforce's API is well documented, so the platform itself is rarely what makes a job expensive. The other system, the data mapping and the failure handling usually are.

These are the bands from our [API integration cost guide](/guides/api-integration-cost-australia), with Salesforce examples.

| Integration type | Salesforce example | Typical effort | Build cost range (AUD, ex GST) |
|---|---|---|---|
| One way webhook or push | A website form creates a lead in Salesforce | 2 to 5 days | $2k to $8k |
| Scheduled one way sync with mapping | Closed won opportunities create invoices in your accounting system each hour | 5 to 12 days | $5k to $18k |
| Two way sync | Accounts, contacts and invoice status kept in step between Salesforce and an ERP or accounting system | 15 to 40 days | $16k to $60k |
| Multi system orchestration | Quote to cash across Salesforce, inventory, accounting and a customer portal, with queues and audit logs | 40 to 100+ days | $45k to $150k+ |

The ranges assume a blended agency rate of $1,100 to $1,500 a day, so a 15 day two way sync is 15 × $1,100 = $16,500 at the low end and a 40 day one is 40 × $1,500 = $60,000 at the high end. They are typical market ranges, not quotes. Our [developer rates guide](/guides/software-developer-rates-australia) explains where the day rates come from.

## Does my Salesforce edition include API access?

**Check this before anything else, because some editions can't integrate through the standard API without paying more.** Salesforce's developer documentation says API access is enabled by default in Enterprise, Performance, Unlimited and Developer Edition orgs, and that Professional Edition orgs can add it as an add on. Calls to an org without API access fail with an API_DISABLED_FOR_ORG error.

| Edition (Australian list price, checked 24 December 2026) | Web Services API |
|---|---|
| Starter Suite, AU$35 a user a month | Not listed on Salesforce's small business pricing page |
| Pro Suite, AU$140 a user a month, billed annually | Add on available: US$25 a user a month, billed annually, on the Platform Add Ons page |
| Professional | Add on, per the same page and the developer documentation |
| Enterprise and Unlimited (legacy) | Included, per the Platform Add Ons page |
| Core AU$273, Advanced AU$553, Max AU$770 a user a month, billed annually | Salesforce's pricing FAQ says Core includes APIs, but its feature table leaves the Web Services API row blank for all three, so get it confirmed in writing |

Salesforce announced Core, Advanced and Max in September 2026 and compares Core and Advanced with the legacy Enterprise and Unlimited editions, but the announcement doesn't say whether API access is included in each. The pricing pages we checked don't say whether the AUD prices include GST.

There is one exception worth knowing. Salesforce's documentation says API access isn't normally supported in Group and Professional Edition orgs, but an AppExchange app that has passed Salesforce's security review can use some APIs there, such as the standard REST and SOAP data APIs. Bulk API 2.0 and Data Loader are not available through that route. So a reviewed AppExchange connector may work on Professional where your own custom code would need the add on.

## What other Salesforce fees can an integration add?

**The build is usually the biggest cost, but a design that needs real time events, external objects or higher volumes can add a recurring Salesforce fee.** These are list prices from Salesforce's Platform Add Ons page, which shows them in USD, billed annually.

| Add on | List price (USD) | When an integration needs it |
|---|---|---|
| Web Services API | $25 a user a month | Pro Suite or Professional orgs that need REST, SOAP, Bulk or Streaming APIs |
| Additional API Calls | $25 a month for 10,000 daily calls | When the daily allocation is too small for your volumes |
| Platform Events | $500 a month for 100,000 daily events | Event driven designs that need more daily events (listed for Enterprise and Unlimited) |
| Change Data Capture | $5,000 an org a month | Streaming changes from more than five objects, or above the default daily event allocation |
| Salesforce Connect | $4,000 a connection a month | Showing another system's data inside Salesforce without copying it (listed for Enterprise and Unlimited) |
| MuleSoft Integration Starter or Advanced | Contact for pricing, annual contract | Large integration programs across many systems |

Salesforce's Australian add on price list, a 2023 document, showed the Web Services API at AU$35 a user a month and Additional API Calls at AU$35 a month for 10,000 daily calls. Ask for a current AUD quote before you budget.

A good developer will tell you which of these your design actually needs. Many small integrations need none of the last four: a scheduled sync that asks Salesforce for records changed since its last run is slower than streaming, but as long as it stays within your daily API allocation it adds nothing to your Salesforce fees.

## How many API calls do we get, and is it enough?

**Enterprise orgs, and Professional orgs with API access, get 100,000 API requests per 24 hours plus 1,000 for each Salesforce or Salesforce Platform licence.** Unlimited and Performance orgs get 5,000 per Salesforce or Salesforce Platform licence instead. Salesforce's own example: an Enterprise org with 15 Salesforce licences has a limit of 100,000 + (15 × 1,000) = 115,000 requests.

For most business integrations that is plenty. A sync that checks 6 objects for changes every 5 minutes makes 6 × 288 = 1,728 calls a day, because a day has 1,440 ÷ 5 = 288 five minute intervals. Limits start to matter when Salesforce sits behind something busy, such as a customer portal where every page view calls the API. In that case the design, not a bigger allocation, is usually the cheaper fix: cache what doesn't change, and use the Bulk API for large loads.

Salesforce's developer blog describes the daily limit as a soft limit that your org can exceed. If usage keeps climbing, a system protection limit blocks further calls with a REQUEST_LIMIT_EXCEEDED error until the 24 hour count falls. Separately, production orgs can run 25 long running calls (20 seconds or longer) at once. Your developer can monitor usage through the Sforce-Limit-Info response header, the REST limits resource and API usage notifications in Setup.

## Worked example: a two way sync for a 12 user Pro Suite team

This example is hypothetical. A business has 12 users on Pro Suite and wants accounts, contacts and invoice status kept in step between Salesforce and its accounting system, edited on both sides.

| Cost line | Working | Amount |
|---|---|---|
| Web Services API add on, first year | US$25 × 12 users × 12 months | US$3,600 |
| Daily API allocation after the add on | 100,000 + (12 × 1,000) | 112,000 requests |
| Build, low end | 15 days × $1,100 | $16,500 AUD ex GST |
| Build, high end | 40 days × $1,500 | $60,000 AUD ex GST |
| Maintenance a year, low end | $16,500 × 15% | $2,475 AUD ex GST |
| Maintenance a year, high end | $60,000 × 20% | $12,000 AUD ex GST |

We assume the add on is charged for all 12 users because it is priced per user, and that Pro Suite gets the daily allocation Salesforce publishes for Professional. Confirm both with Salesforce. Maintenance uses the 15 to 20% of build a year from our [software maintenance cost guide](/guides/software-maintenance-cost), plus hosting for the integration service and any fees the accounting system charges for API access.

Two things would move this business to the low end: a clear rule for which system owns each field, and clean, matching customer records before the build starts. A messy customer list that must be deduplicated first moves it towards the high end.

## Can we keep the Salesforce side of the cost down?

**Yes. Most savings come from licences you already have and from choosing the simplest design that meets the need.** Use this checklist before you approve a build.

- [ ] Confirm your edition and whether API access is enabled. Ask Salesforce to put it in writing if you are on Pro Suite or one of the 2026 editions.
- [ ] Use a Salesforce Integration user licence for the connection. The Salesforce Admins blog says Enterprise, Unlimited and Performance orgs get five at no extra cost, and they are API only, so you don't pay a full user licence for a system account. Salesforce notes that not every integration works with this licence.
- [ ] Check AppExchange and the other system's integrations page for an existing connector before you pay for custom code.
- [ ] Prefer a scheduled sync of changed records unless the business genuinely needs real time, so you avoid paying for extra Change Data Capture or Platform Events.
- [ ] Ask your developer to estimate daily API calls in writing, with the working, so you know whether you will ever need Additional API Calls.
- [ ] Clean and match customer and product records before the build, not during it.
- [ ] Build and test in a sandbox or test org, and agree how a failed sync alerts someone.

For a few simple, low volume flows, an iPaaS can be cheaper than custom code. Our [n8n vs Make vs Zapier guide](/guides/n8n-vs-make-vs-zapier) compares their pricing models. If you are still choosing a CRM, the integration costs above are one reason to read our [HubSpot vs Salesforce comparison](/guides/hubspot-vs-salesforce-australia) before you sign.

## How AWLabs approaches Salesforce integrations

We are not a Salesforce partner and do not resell it, so our advice on editions and add ons isn't tied to a sale. Work starts with a 15 minute Development Consult, then a paid Discovery Audit that maps your Salesforce org, the other systems, the data and the API limits, with the fee credited in full against the build if you go ahead. You then get a fixed price Schedule of Work with three options: The Minimum, The Recommended and The Complete. Senior engineers lead every build. If an existing connector does the job, we will say so. See our [CRM integration](/services/crm-integration) service, and our [Xero and MYOB integration](/services/xero-myob-integration) page if accounting is the other side.
