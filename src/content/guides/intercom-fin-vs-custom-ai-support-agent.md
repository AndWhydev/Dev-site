---
layout: answer
title: "Fin (formerly Intercom) or a custom AI support agent: which should you choose?"
metaTitle: "Intercom Fin vs a Custom AI Support Agent (2026)"
description: "Fin charges US$0.99 per outcome and is live in days. When a custom AI support agent is worth it instead, with worked break even numbers for Australian teams."
eyebrow: "Comparison"
category: compare
published: 2026-12-06
updated: 2026-12-06
summary: "Choose Fin if most questions can be answered from help articles and policies: it charges US$0.99 per outcome and can be live in days. Choose a custom AI support agent when answers live in your own systems, such as orders or bookings, when you handle thousands of resolutions a month, or when you need control over data."
method:
  - "Fin's pricing comes from fin.ai/pricing and Intercom's pricing page, checked in December 2026. Prices are in US dollars as listed."
  - "The ownership change comes from Salesforce's press release of 10 September 2026 announcing it had completed its acquisition of Fin, formerly Intercom."
  - "Custom build ranges are the market ranges in our AI chatbot and AI agent cost guides, which combine published Australian sources."
  - "The break even example is hypothetical: a A$50,000 build spread over three years, maintenance at 15% of the build a year, an assumed A$600 a month for model usage and hosting, and an assumed exchange rate of US$0.66 per Australian dollar. It is arithmetic, not a quote."
takeaways:
  - "Fin charges US$0.99 per outcome, only when it resolves the conversation or completes a configured outcome."
  - "On another helpdesk, Fin has a US$49 monthly minimum that includes 50 outcomes; with Intercom's helpdesk, seats start from US$19 a month."
  - "Fin is now owned by Salesforce, which completed the acquisition on 10 September 2026."
  - "A custom agent costs more up front but nothing per resolution, so it wins at high volume or when answers need your own systems."
  - "On this guide's hypothetical numbers, the two cost about the same at roughly 1,700 resolutions a month."
faqs:
  - q: "How much does Fin cost?"
    a: "At the time of writing, Fin's pricing page lists US$0.99 per outcome. Running Fin on your existing helpdesk, such as Salesforce or HubSpot, has a US$49 monthly minimum, which includes 50 outcomes. Using Fin with Intercom's own helpdesk adds helpdesk seats from US$19 a month each. Messaging channels such as SMS and phone are usage priced on top."
  - q: "What counts as an outcome in Fin?"
    a: "Intercom's pricing page says you're charged at most once per conversation, and not at all if Fin can't answer, fails to perform an action, or the customer asks for a human. Check Fin's current definitions before you budget, because they decide what you actually pay."
  - q: "Is Intercom the same company as Fin?"
    a: "Yes. Intercom renamed the company Fin on 12 May 2026, keeping Intercom as the name of its helpdesk, and Salesforce announced on 10 September 2026 that it had completed its acquisition of Fin, formerly Intercom. Fin is still sold to work with other helpdesks, but it is now a Salesforce product."
  - q: "How much does a custom AI support agent cost in Australia?"
    a: "Published Australian ranges put a chatbot connected to your knowledge base and systems at about $30,000 to $80,000 (AUD, ex GST), and an agent that takes actions across systems at $80,000 to $250,000 or more. Running costs for model usage, hosting and monitoring are separate and recur monthly."
  - q: "When is a custom AI support agent cheaper than Fin?"
    a: "When volume is high. Fin's cost rises with every resolution, while a custom agent's cost is mostly fixed. On this guide's hypothetical numbers, they cost about the same at around 1,700 resolutions a month, and the custom agent is cheaper above that. Your own break even depends on your build cost and volumes."
  - q: "Can Fin look up orders and bookings?"
    a: "Fin can connect to other systems and perform actions, and its pricing mentions actions. But someone still has to set up each connection, your systems need an API it can call, and complex rules, such as refunds that depend on stock, contracts or approvals, are often easier to control in your own code."
sources:
  - title: "Fin pricing"
    url: "https://www.fin.ai/pricing"
    publisher: "Fin"
  - title: "Pricing"
    url: "https://www.intercom.com/pricing"
    publisher: "Intercom"
  - title: "Fin for Zendesk and Salesforce explained"
    url: "https://intercom.com/help/en/articles/10118495-fin-for-zendesk-and-salesforce-explained"
    publisher: "Intercom Help Center"
  - title: "Salesforce Completes Acquisition of Fin"
    url: "https://www.salesforce.com/news/press-releases/2026/09/10/salesforce-completes-acquisition-of-fin/"
    publisher: "Salesforce"
  - title: "Today Intercom becomes Fin"
    url: "https://www.intercom.com/blog/today-intercom-becomes-fin/"
    publisher: "Intercom"
  - title: "AI Customer Service Pricing Models Compared"
    url: "https://fin.ai/learn/ai-customer-service-pricing-models"
    publisher: "Fin"
related:
  - title: "AI chatbot cost in Australia"
    href: "/guides/ai-chatbot-cost-australia"
  - title: "AI agent cost in Australia"
    href: "/guides/ai-agent-cost-australia"
  - title: "LLM running costs"
    href: "/guides/llm-running-costs"
  - title: "Copilot vs a custom AI assistant"
    href: "/guides/copilot-vs-custom-ai-assistant"
  - title: "AI agents vs chatbots vs automation"
    href: "/guides/ai-agents-vs-chatbots-vs-automation"
service:
  title: "AI chatbot development"
  href: "/services/ai-chatbot"
---

## Which should you choose?

**Choose Fin when your answers are already written down. Choose a custom agent when your answers live in your own systems or your volume is high.** Most support teams can tell which camp they're in by looking at their last 100 tickets.

| Your support looks like | Better fit | Why |
|---|---|---|
| "How do I reset my password?", "What's your returns policy?" | Fin | Answers come from help articles, so Fin is live in days |
| "Where's my order?", "Can I move my booking to Friday?" | Depends | Fin can call your systems if they have APIs; custom gives more control over the rules |
| "Why was I charged twice?", "Can I get a refund on this job?" | Custom agent | Answers depend on your data and business rules, with approvals |
| Under a few hundred resolutions a month | Fin | Low volume keeps per outcome costs small |
| Thousands of resolutions a month | Custom agent | Per outcome fees add up, a custom agent's cost is mostly fixed |
| Strict rules on where data is stored or how the AI behaves | Custom agent | You choose the model, region, logs and guardrails |

## What does Fin cost?

**At the time of writing, Fin charges US$0.99 per outcome.** Intercom's pricing page says you are charged at most once per conversation, and not at all if Fin can't answer, fails to perform an action or the customer asks for a human.

| How you run Fin | Price at the time of writing (December 2026) |
|---|---|
| On your existing helpdesk, such as Salesforce or HubSpot | US$0.99 per outcome, with a US$49 monthly minimum that includes 50 outcomes |
| With Intercom's helpdesk | US$0.99 per outcome, plus helpdesk seats from US$19 a month each on annual billing |
| Extra channels such as SMS and phone | Usage priced on top |

One more thing changed in 2026. On 12 May the company renamed itself Fin, keeping Intercom as the helpdesk's name, and on 10 September 2026 Salesforce announced it had completed its acquisition of Fin. Fin still works with other helpdesks, but if you run Zendesk or HubSpot, ask how the roadmap and pricing will treat non Salesforce customers over the life of your contract.

## What does a custom AI support agent cost?

**Published Australian ranges put a support agent connected to your knowledge base and systems at about $30,000 to $80,000 (AUD, ex GST), and one that takes actions across several systems at $80,000 to $250,000 or more.** Running costs are separate: model usage, hosting, monitoring and maintenance every month. Our [AI chatbot cost guide](/guides/ai-chatbot-cost-australia) and [AI agent cost guide](/guides/ai-agent-cost-australia) break these ranges down, and our [LLM running costs guide](/guides/llm-running-costs) explains the monthly model bill.

What you get for that: no per resolution fee, your choice of model and hosting region, your own rules for refunds and escalations, and full logs of every answer.

## Where do the costs cross over?

**On this guide's hypothetical numbers, Fin and a custom agent cost about the same at roughly 1,700 resolutions a month.**

| Custom agent, hypothetical | Amount (AUD, ex GST) |
|---|---|
| Build, connected to orders and bookings | $50,000 |
| Build spread over 3 years | $16,667 a year |
| Maintenance at 15% of the build | $7,500 a year |
| Model usage and hosting, assumed $600 a month | $7,200 a year |
| Total | $31,367 a year, about $2,614 a month |

At an assumed US$0.66 per Australian dollar, Fin's US$0.99 is about A$1.50 per outcome. $2,614 divided by $1.50 is about 1,743 outcomes a month. Below that, Fin is cheaper on these numbers; above it, the custom agent is.

| Resolutions a month | Fin at about A$1.50 each | Custom agent, about A$2,614 a month |
|---|---|---|
| 300 | about $450 | $2,614 |
| 1,000 | about $1,500 | $2,614 |
| 1,743 | about $2,614 | $2,614 |
| 3,000 | about $4,500 | $2,614 |
| 6,000 | about $9,000 | $2,614 |

These are not quotes. Change the build cost, maintenance rate or exchange rate and the crossover moves. If you use Intercom's helpdesk, its seats are a separate cost you'd also compare against whatever helpdesk sits behind a custom agent.

## When is Fin the better choice?

**Fin is better when speed matters more than control and your answers come from content you already have.** It suits:

- Software and online businesses with a good help centre and common how to questions.
- Teams that want results this month without a build project.
- Businesses with modest volume, where per outcome pricing stays cheap.
- Teams already on Intercom, Salesforce or HubSpot who want an agent inside their current helpdesk.

Be fair to Fin: it's a mature product with a large customer base, and for many businesses a custom build would just recreate it at higher cost.

## When is a custom agent the better choice?

**A custom agent is better when the answer depends on your data, your rules or your volume.** Signs you've outgrown an off the shelf agent:

1. Most tickets need a lookup in a system the off the shelf agent can't reach, or can reach only through a fragile connection.
2. Answers depend on rules that change by customer, contract or stock, such as refund eligibility or rebooking fees.
3. You need approvals before the AI acts, with an audit trail.
4. You handle thousands of resolutions a month and per outcome fees are a growing line item.
5. You need data kept in a particular region, or you want to choose and switch models yourself.

Many businesses end up with both: Fin or a similar tool for simple questions, and a custom agent or integration for the high value tasks. Our guide to [AI agents, chatbots and automation](/guides/ai-agents-vs-chatbots-vs-automation) explains which tool fits which job, and our [AI chatbot development](/services/ai-chatbot) service scopes the custom side.
