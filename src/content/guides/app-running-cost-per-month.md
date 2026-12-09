---
layout: answer
title: "How much does an app cost per month to run?"
metaTitle: "How Much Does an App Cost per Month to Run? (Australia)"
description: "What an app costs to run each month in Australia: hosting, store fees, push, SMS, maps and email at published prices, worked examples and maintenance."
eyebrow: "Cost guide"
category: cost
published: 2026-12-08
updated: 2026-12-08
summary: "A small business app's hosting and service bills are usually modest: about A$100 to A$410 a month in our worked examples, built from vendors' published prices. The larger monthly cost is usually maintenance, commonly 15 to 20% of the build a year, or about $1,875 to $2,500 a month on a $150,000 build."
method:
  - "Vendor prices come from each vendor's own published pricing page, checked in December 2026, in US dollars before tax. Prices change, so check the linked pages before you budget."
  - "US dollar figures are converted at the Reserve Bank of Australia rate of 0.6604 US dollars per Australian dollar for 4 December 2026 (US$1 is about A$1.51). Card and bank conversion fees are not included."
  - "Both worked examples are hypothetical apps with assumed usage, not quotes and not measurements of a real app."
  - "The maintenance range is the 15 to 20% of build cost a year planning figure explained in our software maintenance cost guide."
faqs:
  - q: "How much does it cost to host an app in Australia?"
    a: "For a small business app, the hosting itself is often tens of dollars a month. At the time of writing Supabase Pro starts at US$25 a month and Vercel Pro at US$20 per developer seat a month. Costs grow with users, stored files, data transfer and database size, so a busy consumer app costs much more than an internal tool."
  - q: "Do I pay Apple and Google every month?"
    a: "No. Apple charges US$99 per membership year, in local currency where available, and Google Play charges a one off US$25 registration fee at the time of writing. If you sell digital goods or subscriptions in the app, the stores also take a commission on each sale, which is a cost of revenue rather than a running cost."
  - q: "Can I run a business app on free tiers?"
    a: "For testing, yes. For a live business app, be careful: Supabase says free projects pause after 1 week of inactivity, and free tiers usually come with lower limits and less support. Paying for the entry plan of your database and hosting is usually a small cost next to the risk of an outage."
  - q: "How much do push notifications cost?"
    a: "Firebase Cloud Messaging is listed as no cost. OneSignal is free for organisations with up to 1,000 monthly active users, and its Growth plan starts at US$19 a month with mobile push billed at US$0.012 per monthly active user, at the time of writing."
  - q: "How much does SMS verification cost in an app?"
    a: "Twilio lists outbound SMS to Australia at US$0.0515 per segment at the time of writing, and a long message can use more than one segment. 2,000 messages a month is about US$103, or about A$156. Email codes or passkeys cost far less if they suit your users."
  - q: "Does keeping data in Australia cost more?"
    a: "Sometimes. Firebase's pricing page says the free Cloud Storage quotas for new buckets apply only to three US regions, so a bucket in Sydney doesn't get those free quotas. The amounts are small for most apps, but check regional pricing for every service that holds personal information."
sources:
  - title: "Purchases and activation (program fees)"
    url: "https://developer.apple.com/support/purchase-activation"
    publisher: "Apple Developer"
  - title: "Play Console Help: developer registration fee"
    url: "https://support.google.com/googleplay/android-developer/answer/6112435?hl=en"
    publisher: "Google Play Console Help"
  - title: "Firebase pricing"
    url: "https://firebase.google.com/pricing"
    publisher: "Google Firebase"
  - title: "Google Maps Platform core services pricing list"
    url: "https://developers.google.com/maps/billing-and-pricing/pricing"
    publisher: "Google for Developers"
  - title: "SMS pricing in Australia"
    url: "https://www.twilio.com/en-us/sms/pricing/au"
    publisher: "Twilio"
  - title: "Supabase pricing"
    url: "https://supabase.com/pricing"
    publisher: "Supabase"
  - title: "Vercel pricing"
    url: "https://vercel.com/pricing"
    publisher: "Vercel"
  - title: "Postmark pricing"
    url: "https://postmarkapp.com/pricing"
    publisher: "Postmark"
  - title: "Sentry pricing"
    url: "https://sentry.io/pricing/"
    publisher: "Sentry"
  - title: "OneSignal pricing"
    url: "https://onesignal.com/pricing"
    publisher: "OneSignal"
  - title: "Exchange rates"
    url: "https://www.rba.gov.au/statistics/frequency/exchange-rates.html"
    publisher: "Reserve Bank of Australia"
related:
  - title: "How much does app development cost in Australia?"
    href: "/guides/app-development-cost-australia"
  - title: "How much does software maintenance cost per year?"
    href: "/guides/software-maintenance-cost"
  - title: "What does it cost to run an LLM in production?"
    href: "/guides/llm-running-costs"
  - title: "Vercel vs AWS for hosting Next.js apps in Australia"
    href: "/guides/vercel-vs-aws-hosting"
  - title: "How to build a subscription app in Australia"
    href: "/guides/subscription-app-development"
service:
  title: "Software maintenance and support"
  href: "/services/software-maintenance-support"
---

## What does an app cost to run each month?

**An app's monthly cost has two parts: the bills from the services it runs on, and the people who keep it working.** For most small business apps the service bills are the smaller part. The people part, maintenance and support, is usually the bigger number.

| Cost type | What it covers | How it is charged | Size in our worked examples and guides |
|---|---|---|---|
| Hosting and database | Servers or serverless functions, the database, file storage, data transfer | Monthly plan plus usage | Tens of dollars a month for a small app |
| Store and developer accounts | Apple Developer Program, Google Play registration | Yearly and one off | Under A$15 a month averaged |
| Per use services | Push notifications, SMS, email, maps, error tracking | Free tier, then per message, per request or per user | Zero to a few hundred dollars a month, set by usage |
| AI features | Model API tokens | Per token | Tens to thousands of dollars a month, see our [LLM running costs guide](/guides/llm-running-costs) |
| Maintenance and support | Security patches, platform updates, bug fixes, small changes | Retainer or hourly | Commonly 15 to 20% of the build a year |

Build cost is covered in our [app development cost guide](/guides/app-development-cost-australia). This page is about what happens after launch.

## What do the individual services cost?

**Most services an app depends on publish their prices, and many have a free tier that covers a small app.** These are the published prices at the time of writing (December 2026), in US dollars before tax:

| Service | What it does | Published price |
|---|---|---|
| Apple Developer Program | Publishing to the App Store | US$99 per membership year, in local currency where available |
| Google Play Console | Publishing to Google Play | US$25 one off registration fee |
| Supabase Pro | Database, logins, file storage | From US$25 a month, including 100,000 monthly active users, 8 GB database disk and 250 GB egress |
| Vercel Pro | Web app and API hosting | US$20 per developer seat a month, with a US$20 usage credit |
| Firebase Cloud Messaging | Push notifications | No cost |
| OneSignal | Push and messaging platform | Free up to 1,000 monthly active users; Growth from US$19 a month plus US$0.012 per monthly active user for mobile push |
| Twilio SMS to Australia | Verification codes, alerts | US$0.0515 per segment; a leased mobile number is US$8.25 a month |
| Postmark | Transactional email | Basic US$15 a month for 10,000 emails, then US$1.80 per 1,000 |
| Google Maps Platform | Maps, address lookup, routes | Mobile Maps SDK unlimited at no cost; Dynamic Maps, Geocoding and Autocomplete free to 10,000 a month each, then US$7.00, US$5.00 and US$2.83 per 1,000 |
| Sentry | Error tracking | Developer plan free; Team US$29 a month for 50,000 errors |

These are examples, not recommendations. AWS, Azure and Google Cloud price the same jobs differently, and our [Vercel vs AWS guide](/guides/vercel-vs-aws-hosting) compares two common hosting paths for Australian apps.

## What does a typical month look like?

**In two hypothetical examples, the service bills come to about A$103 and A$408 a month.** Both use the published prices above and convert at US$1 = A$1.51 (the RBA rate of 0.6604 for 4 December 2026).

**Hypothetical example 1: an internal app for 50 staff.** Supabase Pro, one Vercel Pro seat, Postmark Basic, Firebase push, Sentry's free plan and an Apple membership averaged monthly.

| Line item | US$ a month |
|---|---|
| Supabase Pro | 25.00 |
| Vercel Pro, 1 seat | 20.00 |
| Postmark Basic | 15.00 |
| Apple Developer Program (99 ÷ 12) | 8.25 |
| Firebase Cloud Messaging and Sentry Developer | 0.00 |
| **Total** | **68.25** |

68.25 ÷ 0.6604 = about **A$103 a month**. The Google Play fee is a one off US$25, so it is left out of the monthly figure.

**Hypothetical example 2: a consumer app with 20,000 monthly active users.** The same base, plus Sentry Team, Postmark's Pro tier, 2,000 SMS codes, 15,000 address lookups and 25,000 autocomplete requests a month. Maps in the mobile app use the Maps SDK, which is listed as unlimited at no cost.

| Line item | Arithmetic | US$ a month |
|---|---|---|
| Supabase Pro | 20,000 users is inside the 100,000 included | 25.00 |
| Vercel Pro, 1 seat | | 20.00 |
| Sentry Team | | 29.00 |
| Postmark Pro | 10,000 emails | 16.50 |
| Twilio SMS | 2,000 × 0.0515 | 103.00 |
| Geocoding | (15,000 minus 10,000 free) × 5.00 ÷ 1,000 | 25.00 |
| Places Autocomplete | (25,000 minus 10,000 free) × 2.83 ÷ 1,000 | 42.45 |
| Apple Developer Program | 99 ÷ 12 | 8.25 |
| **Total** | | **269.20** |

269.20 ÷ 0.6604 = about **A$408 a month**. SMS is the largest single line, which is common in apps that log people in with text message codes.

## Which costs grow as your users grow?

**Fixed fees barely move, but anything charged per user, per message or per request grows with every new customer.** This is why two apps with the same build cost can have very different monthly bills.

- **Push by monthly active user.** In example 2, OneSignal's Growth plan would be 19 + (20,000 × 0.012) = US$259 a month, about A$392, against no cost for Firebase Cloud Messaging. The paid platform adds features such as campaigns and analytics; decide whether you need them.
- **SMS.** Every code and alert is a separate charge, and long messages use more segments. Australian sender rules also apply, which our [business SMS rules guide](/guides/business-sms-rules-australia) explains.
- **Maps on the web.** The mobile Maps SDK is listed as unlimited, but a web map counts Dynamic Maps loads, which cost US$7.00 per 1,000 after the first 10,000 a month.
- **Users above an included allowance.** Supabase Pro includes 100,000 monthly active users, then charges US$0.00325 per user.
- **AI features.** Token costs scale with every question asked. Model choice, caching and limits matter more here than anywhere else.
- **Store commissions.** If you sell subscriptions or digital goods inside the app, Apple and Google take a share of each sale. Our [subscription app guide](/guides/subscription-app-development) covers the rates and rules.

## How much does maintenance add each month?

**Maintenance is usually the largest monthly cost, commonly 15 to 20% of the build cost a year.** It pays for security patches, iOS and Android updates, dependency upgrades, bug fixes and small changes. Hypothetical arithmetic for a $150,000 build (AUD, ex GST):

- Low end: 150,000 × 15% = $22,500 a year, or $1,875 a month
- High end: 150,000 × 20% = $30,000 a year, or $2,500 a month

Mobile apps often sit at the higher end because Apple and Google change their platforms every year. Our [software maintenance cost guide](/guides/software-maintenance-cost) explains retainers, response times and what a support plan should include.

## How do you keep running costs down?

**Pick services with a free tier that fits your size, and design the expensive features carefully.** A checklist to run before launch:

- [ ] List every paid service the app calls, with its pricing page and the account it bills to.
- [ ] Estimate monthly active users, messages, map requests and AI calls at launch and at 10 times launch.
- [ ] Set budget alerts and spending limits on every cloud and API account.
- [ ] Use email codes, magic links or passkeys where SMS codes aren't needed.
- [ ] Use the mobile Maps SDK in native apps and cache address lookups where the terms allow.
- [ ] Check the region your data is stored in, and the price in that region, for anything holding personal information.
- [ ] Pay for entry plans on production services instead of relying on free tiers that pause or throttle.
- [ ] Review the bills monthly for the first three months and remove anything unused.

## Who should hold the accounts and pay the bills?

**Your business should own every account the app runs on, with your developer added as a user.** That way the bills come to you at cost, nothing stops if you change developers, and you can see exactly what each service charges. If a developer bundles hosting into a managed fee, ask for the itemised services underneath it.

## How AWLabs approaches running costs

It starts with a 15 minute Development Consult. A paid Discovery Audit then maps the services your app will rely on and estimates their monthly cost from each vendor's published prices, with the fee credited in full against the build. You then receive a fixed price Schedule of Work with three options: The Minimum, The Recommended and The Complete. After the 30 day warranty, a Care Plan covers maintenance and support; see our [software maintenance and support](/services/software-maintenance-support) service.
