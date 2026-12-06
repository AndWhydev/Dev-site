---
layout: answer
title: "Can ChatGPT or Claude read your Xero data?"
metaTitle: "Can ChatGPT or Claude Read Your Xero Data? (2026)"
description: "Yes. Xero's official Claude connector and ChatGPT plugin read your live books, read only. What each sees, what they can't do, and when to build custom."
eyebrow: "Explainer"
category: explainer
published: 2026-12-06
updated: 2026-12-06
summary: "Yes. Xero's official Claude connector went live in May 2026 and its ChatGPT plugin in September 2026. Both read your live Xero data, such as profit, cash, invoices and customers, and both are read only: they can't create, approve, reconcile or pay anything. If you want AI to act in Xero, that is a custom integration."
method:
  - "What each tool can read and do comes from Xero's own product pages for the Claude connector and the ChatGPT plugin, checked in December 2026, and from Xero's May 2026 media release."
  - "The note on the early connector's limits comes from IT Brief's June 2026 report, which listed the tools exposed at the time."
  - "What the developer route can do comes from the published Xero MCP server package listing, which lists its create and update tools."
  - "The AI training restriction and the move to usage based developer pricing come from Xero's Developer Platform Terms, which bind existing developers from 2 March 2026, and from The Register's reporting on the fee change."
takeaways:
  - "Xero's official Claude connector and ChatGPT plugin both read live Xero data and answer in plain English."
  - "Both are read only. Nothing changes in Xero unless a person changes it."
  - "Both follow the Xero permissions of the person who connects, so they only see what that person can see."
  - "Xero's developer terms ban using API data to train AI models, which matters if a vendor offers to build a custom model on your books."
  - "To have AI create invoices, chase debtors or post journals, you need a custom integration with approval steps."
faqs:
  - q: "Can Claude read my Xero data?"
    a: "Yes. Xero built an official connector for Claude. You add it from Claude's connectors directory, sign in with your Xero login and choose the organisation. Xero's page says it works with a free or paid Claude account and needs an active Xero subscription, and that the connector itself is free."
  - q: "Can ChatGPT read my Xero data?"
    a: "Yes. Xero's plugin for ChatGPT went live in September 2026 and works in ChatGPT Chat, Work and Codex. Like the Claude connector, Xero describes it as a free, read only connection that follows your Xero permissions and needs an active Xero subscription. Which features you see can still depend on your ChatGPT plan, workspace and region."
  - q: "Can Claude or ChatGPT create invoices in Xero?"
    a: "Not through Xero's official connector or plugin. Xero says Claude can't create, edit, approve, reconcile or pay through the connector. Creating records needs a developer route, such as Xero's MCP server or a custom integration on the Xero API, ideally with a person approving each change."
  - q: "Is my Xero data used to train AI?"
    a: "Xero says data passed through its Claude connector isn't used to train AI models. Your own Claude or ChatGPT plan and settings decide how your conversations are handled, so check those settings, especially on free plans. Separately, Xero's developer terms ban app developers from using API data to train AI models."
  - q: "Is it safe to connect Xero to an AI tool?"
    a: "The official connections are read only and limited to the signed in person's Xero permissions, which keeps the risk low. The bigger questions are who in your team can connect, what they paste into chats afterwards, and whether your clients' data is involved. Set a short AI use policy before you switch it on for staff."
  - q: "What's the difference between the Xero connector and the Xero MCP server?"
    a: "The connector is Xero's ready made, read only way to ask questions in Claude. The Xero MCP server is a developer tool. It can create records such as invoices, contacts, quotes and payments, and update draft invoices, so it suits custom workflows and needs someone to set up access, permissions and approval steps properly."
sources:
  - title: "Get clear answers on your Xero finances from Claude"
    url: "https://www.xero.com/au/ai-in-accounting/claude/"
    publisher: "Xero"
  - title: "Xero Delivers Claude Integration to Advance AI-Powered Financial Intelligence"
    url: "https://www.xero.com/media-releases/xero-delivers-claude-integration-to-advance-ai-powered-financial-intelligence/"
    publisher: "Xero"
  - title: "Xero Wherever You Work: Real-Time Financial Intelligence in Claude for Small Business and ChatGPT"
    url: "https://blog.xero.com/product-updates/claude-for-small-business-chatgpt-ai-integrations-launch/"
    publisher: "Xero"
  - title: "Xero expands OpenAI integration, bringing month end close review to ChatGPT for Accounting"
    url: "https://blog.xero.com/us/news-events/openai-integration-chatgpt-for-accounting/"
    publisher: "Xero"
  - title: "Xero plugin in ChatGPT"
    url: "https://www.xero.com/campaign/chatgpt-xero-plugin/"
    publisher: "Xero"
  - title: "Xero's Claude integration gives only read-only summaries"
    url: "https://itbrief.co.nz/story/xero-s-claude-integration-gives-only-read-only-summaries"
    publisher: "IT Brief New Zealand"
  - title: "@xeroapi/xero-mcp-server package"
    url: "https://socket.dev/npm/package/@xeroapi/xero-mcp-server"
    publisher: "Socket (npm package listing)"
  - title: "Xero Developer Platform Terms and Conditions"
    url: "https://developer.xero.com/xero-developer-platform-terms-conditions"
    publisher: "Xero"
  - title: "Xero to start charging developers API usage fees, replacing revenue share deals"
    url: "https://www.theregister.com/2025/12/04/xero_api_fees_change/"
    publisher: "The Register"
related:
  - title: "What is MCP?"
    href: "/guides/what-is-mcp"
  - title: "How to automate invoice processing"
    href: "/guides/how-to-automate-invoice-processing"
  - title: "AI acceptable use policy"
    href: "/guides/ai-acceptable-use-policy"
  - title: "AI for accounting firms"
    href: "/solutions/ai-for-accounting-firms"
  - title: "Bookkeeping software automation"
    href: "/solutions/bookkeeping-software-automation"
service:
  title: "Xero and MYOB integration"
  href: "/services/xero-myob-integration"
---

## Can Claude read your Xero data?

**Yes. Xero built an official Claude connector that reads your live Xero data, and it has been live since 12 May 2026.** You add it from Claude's connectors directory, sign in with your normal Xero login and pick the organisation. There is no developer setup.

Xero's Australian page says the connector can read profit and loss, cash, financial position, invoices, customers, uncoded transactions and draft invoices for the connected organisation. Answers link back to the Xero report, invoice or contact they came from, so you can check before you act. It needs an active Xero subscription and a Claude account on a free or paid plan, and the connector itself is free.

The early version was narrower. In June 2026, IT Brief reported that the connector exposed only a handful of summary tools, such as cash position, profit and loss and top customers, and couldn't pull individual invoices. Xero has widened it since, which is a good reminder to check what the tool can see today rather than relying on an old review.

## Can ChatGPT read your Xero data?

**Yes. Xero's plugin for ChatGPT went live on 16 September 2026 and works across ChatGPT Chat, Work and Codex.** Xero describes it, like the Claude connector, as a secure, read only connection that follows your Xero permissions.

Xero has since added accountant workflows in ChatGPT for Accounting, such as month end close reviews, but its announcement says that version is currently available in the US. Whether you can install the plugin also depends on your ChatGPT plan, workspace and region.

| | Xero connector in Claude | Xero plugin in ChatGPT |
|---|---|---|
| Live since | 12 May 2026 | 16 September 2026 |
| Reads | Live data for the organisation you connect, within your Xero permissions | Live data for the organisation you connect, within your Xero permissions |
| Writes to Xero | No | No |
| Setup | Add from Claude's connectors directory, sign in to Xero | Add the plugin in ChatGPT, sign in to Xero |
| Cost to connect | Free, with an active Xero subscription | Free, with an active Xero subscription |
| Good for | Quick answers on profit, cash, overdue invoices, top customers | The same, plus ChatGPT's accounting skills where available |

## What can't they do?

**Neither tool can change anything in Xero.** Xero's page is explicit: Claude can't create, edit, approve, reconcile or pay through the connector. When you want to act on an answer, you follow the link back into Xero and make the change yourself.

That is a deliberate design choice, and for most small businesses it is the right one. A read only connection can tell you that a customer is 60 days overdue. It can't send the reminder, raise a credit note or post a journal by mistake.

Other limits worth knowing:

- **Permissions follow the person.** The AI sees what the person who connected it can see in Xero. Connect with an adviser login and it sees everything that login sees.
- **It is not advice.** Xero says the connector doesn't replace your accountant or bookkeeper and isn't tax, compliance or financial advice.
- **Conversations are governed by your AI plan.** Xero says connector data isn't used to train AI models, but your Claude or ChatGPT plan and settings decide how your chats and uploads are handled.

## When do you need a custom integration instead?

**You need a custom build when you want AI to act in Xero, not just answer questions about it.** Typical examples:

1. Turning approved quotes or job sheets into draft invoices.
2. Chasing overdue invoices with messages written for each customer, after a person approves them.
3. Matching supplier bills against purchase orders and flagging the ones that don't match.
4. Combining Xero data with your job, rostering or CRM system to answer questions neither system can answer alone.

The developer route here is the Xero API, or Xero's open source MCP server, which lets an AI assistant call Xero tools. Its published tool list includes creating invoices, contacts, payments, quotes and credit notes, and updating invoices while they are still drafts. That power is exactly why a custom build needs approval steps, audit logs and tight permissions. Our guide to [what MCP is](/guides/what-is-mcp) explains how these tool connections work.

## What do Xero's developer rules mean for AI projects?

**Since 2 March 2026, Xero's developer terms prohibit using data from its API to train AI or machine learning models, and developers now pay usage based fees.** Two practical effects for a business owner:

- **Be wary of any vendor offering to "train a model on your books" through the API.** Under Xero's terms, that isn't allowed. Using your data to answer questions in the moment, the way the connector does, is a different thing.
- **Integration costs have shifted.** Apps that pull a lot of transaction data now pay Xero for it, and some app vendors warned they may pass those costs on. Ask any integration vendor how Xero's fees are passed on.

## How should a business start?

**Start with the free read only connector, use it for a month, then decide whether you need a custom build.**

| Step | What to do | Why |
|---|---|---|
| 1 | Decide who may connect Xero to an AI tool | Permissions follow the person who connects |
| 2 | Write a one page AI use rule for staff | Covers what can be pasted into chats, especially client data |
| 3 | Connect the official Claude connector or ChatGPT plugin | Free or low cost, read only, no setup |
| 4 | Keep a list of questions it can't answer or tasks you still do by hand | This becomes the brief for any custom build |
| 5 | Scope a custom integration only for those tasks | Avoids paying to rebuild what the free tool already does |

Our [AI acceptable use policy guide](/guides/ai-acceptable-use-policy) covers step 2. If step 4 shows a pattern, such as invoices raised by hand from another system, see [how to automate invoice processing](/guides/how-to-automate-invoice-processing) or our [Xero and MYOB integration](/services/xero-myob-integration) service. Accounting practices working across many client files can start with [AI for accounting firms](/solutions/ai-for-accounting-firms).
