---
title: "AI for accounting and advisory firms in Australia"
metaTitle: "AI for Accounting Firms in Australia: Uses and Costs"
description: "AI for accounting firms in Australia: real examples, accounting automation with Xero and MYOB, TPB confidentiality rules and what a custom build costs."
eyebrow: "Industry solution"
published: 2026-09-28
updated: 2026-09-28
summary: "AI for accounting firms in Australia works best on the paperwork around compliance jobs: collecting and sorting client records, extracting figures into workpapers, drafting queries and answering staff questions from the firm's own procedures. The main constraint is Code item 6 of the Tax Practitioners Board's Code of Professional Conduct: an AI provider is a third party, so client permission, disclosure in engagement letters and tight data handling come first. Market ranges put a custom build for a midsize firm at roughly $30k to $180k (AUD, ex GST)."
takeaways:
  - "The TPB says third parties include offsite and cloud storage providers; treat an AI model provider the same way and cover it in your engagement letter."
  - "Xero's revised developer terms (effective from 4 December 2025 for new developers and 2 March 2026 for existing ones) prohibit using data obtained from its APIs to train AI or machine learning models."
  - "The best first projects sit before and after the accountant's judgement: document intake, reconciliation prep and first drafts, not the tax position itself."
  - "The AI built into Xero, MYOB and practice management tools is often enough; custom work pays off when you need to join systems or apply procedures specific to your firm."
  - "Every AI output that reaches the ATO or a client should pass a registered agent's review, consistent with the Code's competence and reasonable care obligations."
faqs:
  - q: "Do we need client consent to use AI on their files?"
    a: "Code item 6 prohibits disclosing information about a client's affairs to a third party without the client's permission, unless you have a legal duty to disclose. The TPB's guidance treats cloud storage and outsourcing providers as third parties and expects you to tell clients what will be disclosed, to whom and where. Most firms handle this in the engagement letter. Whether a specific tool involves a disclosure is a question for your own professional judgement and advisers."
  - q: "Can we use ChatGPT or Claude directly with client documents?"
    a: "Consumer plans are a poor fit because of data retention and training defaults. Business and enterprise plans, or models accessed through your own cloud account, give contractual commitments on training and retention, and in some cases Australian data residency. Check the current terms for the exact product, and record your assessment."
  - q: "Can AI prepare and lodge tax returns?"
    a: "AI can assemble data and draft schedules, but lodgment and the positions taken should stay with a registered agent. The Code requires tax agent services provided on your behalf to be provided competently and requires reasonable care in applying the tax law. A human review step is how you meet that when AI is involved."
  - q: "Will this work with Xero Practice Manager?"
    a: "Usually, but check access first. At the time of writing, Xero lists the XPM API as a premium feature requiring a security assessment and use case approval, available on its higher partner tiers. That approval can take longer than the build, so it belongs in the Discovery Audit."
  - q: "We're a 10-person firm. Is custom AI worth it?"
    a: "Often not yet. Start with the AI features in the software you already pay for and a business AI assistant that is set up well. Custom work makes sense when a recurring workflow crosses several systems, or when you have procedures of your own that generic tools can't follow."
  - q: "Will AI replace accountants?"
    a: "Not the parts of the job that carry professional responsibility. The Code ties tax positions, reasonable care and lodgment to a registered agent, so AI in accounting mostly removes the document handling and first drafts around that work. Firms that adopt it tend to shift staff time from data entry towards review and advisory work rather than removing the accountant."
  - q: "What is the difference between accounting automation and AI?"
    a: "Accounting automation usually means fixed rules: bank feed rules, recurring journals, a workflow that moves a file when a status changes. AI adds steps that need something like judgement that rules can't handle, such as reading an unfamiliar PDF, classifying a document or drafting a reply. Most useful builds combine both, with rules doing the predictable steps and a model handling the messy inputs."
  - q: "What happens to tax file numbers?"
    a: "TFNs are covered by the Privacy (Tax File Number) Rule 2015 as well as the Privacy Act. Our default is to detect and mask TFNs before any text reaches a model, and to keep them only in the systems that already hold them."
sources:
  - title: "Code of Professional Conduct"
    url: "https://www.tpb.gov.au/code-professional-conduct"
    publisher: "Tax Practitioners Board"
  - title: "Confidentiality of client information"
    url: "https://www.tpb.gov.au/confidentiality-client-information"
    publisher: "Tax Practitioners Board"
  - title: "Supervision, competency and quality management"
    url: "https://www.tpb.gov.au/supervision-competency-and-quality-management"
    publisher: "Tax Practitioners Board"
  - title: "Xero Developer pricing and policies"
    url: "https://developer.xero.com/pricing"
    publisher: "Xero"
  - title: "MYOB API overview"
    url: "https://developer.myob.com/api/myob-business-api/api-overview/"
    publisher: "MYOB"
  - title: "Privacy (Tax File Number) Rule 2015"
    url: "https://www.legislation.gov.au/F2015L00249/latest/text"
    publisher: "Federal Register of Legislation"
related:
  - title: "Can ChatGPT or Claude read your Xero data?"
    href: "/guides/can-chatgpt-or-claude-read-xero-data"
  - title: "AI knowledge bases for professional services firms"
    href: "/solutions/professional-services-knowledge-base"
  - title: "Using personal information in AI systems under the Privacy Act"
    href: "/guides/privacy-act-and-ai"
  - title: "n8n vs Make vs Zapier (and when to go custom)"
    href: "/guides/n8n-vs-make-vs-zapier"
  - title: "AI development for APRA-regulated financial services"
    href: "/solutions/ai-for-financial-services"
  - title: "How to automate client onboarding in Australia"
    href: "/guides/how-to-automate-customer-onboarding"
  - title: "How to automate accounts payable invoice processing in Australia"
    href: "/guides/how-to-automate-invoice-processing"
  - title: "Peppol electronic invoicing in Australia"
    href: "/guides/peppol-e-invoicing-australia"
  - title: "Software and automation for BAS agents and bookkeeping practices"
    href: "/solutions/bookkeeping-software-automation"
service:
  title: "AI document processing and data extraction"
  href: "/services/ai-document-processing"
industry:
  title: "Financial services"
  href: "/industries/finance-fintech"
disclaimer: legal
---

## How can accounting firms use AI? Examples by workflow

**The best way to use AI in accounting is on the collection, sorting and drafting work that surrounds each job, while the accountant keeps the judgement.** Tax, BAS and advisory work runs on documents: bank statements, invoices, trust distribution minutes, depreciation schedules, emails from clients who attach the wrong year's statement. That's the part a model handles well, and it's where most practical examples of AI in accounting sit today, whether you buy a feature or commission custom accounting software development.

| Workflow | What AI does | Who checks it |
|---|---|---|
| Year-end records collection | Reads what the client uploaded, labels each document, lists what's missing against the job checklist, drafts the request for what's missing | Job manager sends the request |
| Bookkeeping and bank reconciliation prep | Suggests coding for uncoded transactions using the client's history, flags unusual items | Accountant accepts or recodes in Xero or MYOB |
| Workpaper population | Extracts figures from statements and schedules into the firm's workpaper template, with a link to each source | Preparer ticks each figure; reviewer signs off |
| Client queries | Drafts replies to routine questions from the file and the firm's standard wording | Staff member edits and sends |
| Internal procedures assistant | Answers staff questions from the firm's manuals, checklists and past technical memos | Staff member reads the cited source |
| Advisory prep | Summarises management accounts and last year's notes before a client meeting | Partner uses it as a briefing, not advice |

Notice what's missing: forming the tax position, deciding deductibility, and lodging. Those are the tasks the Code ties most closely to a registered agent's competence and reasonable care.

## Does sending client data to an AI model breach confidentiality?

**Not automatically, but it is a disclosure to a third party, so it needs the same permission and controls as any cloud provider.** Code item 6 says that unless you have a legal duty to do so, you must not disclose any information relating to a client's affairs to a third party without the client's permission.

The TPB's confidentiality guidance is explicit that third parties include entities maintaining offsite data storage, including cloud storage, and outsourced service providers. It says the obligation hasn't changed because practices increasingly use these arrangements: you must keep client information confidential and appropriately disclose the arrangements to clients. It also expects you to tell clients what information is disclosed, to whom and where, typically through the engagement letter.

An AI model provider fits comfortably inside that description. The practical consequences for a build:

1. **Engagement letters** should name the category of AI provider, the purpose and where the data is processed.
2. **Provider terms** must rule out training on your data and set a short or zero retention period. Record which plan and terms apply.
3. **Location** matters for client expectations and your own privacy obligations; prefer Australian regions where the model you need is available.
4. **Minimisation:** mask TFNs, bank account numbers and identity document numbers before text reaches a model, unless the task genuinely needs them.
5. **Access control:** the AI should only see the jobs the user is allowed to open in the practice management system.

The 2024 Code Determination added further obligations, including quality management systems and ensuring those who provide services on your behalf have sufficient knowledge and skills. Those apply from 1 January 2025 for larger practices and 1 July 2025 for practices with 100 or fewer employees. An AI tool that drafts work is part of how services are delivered on your behalf, so it belongs in your quality management documentation. Members of the professional bodies also carry the confidentiality principle in the APES 110 Code of Ethics.

For the wider Privacy Act picture, our guide to [using personal information in AI systems](/guides/privacy-act-and-ai) covers collection, use and overseas disclosure.

## A checklist before any client data reaches a model

**Clear these ten items first; most are policy decisions, not engineering.**

- [ ] Engagement letter wording updated to cover AI processing, and existing clients informed
- [ ] Each AI provider's terms on training, retention and location recorded
- [ ] Business or enterprise plans only; no personal accounts used for client work
- [ ] TFN and identifier masking in place and tested
- [ ] Permissions inherited from the practice management system
- [ ] Every output linked back to its source document
- [ ] Human review step defined for each workflow, with the reviewer recorded
- [ ] Prompts, outputs and sources logged and kept under your records policy
- [ ] Staff guidance on what can and can't be pasted into general AI tools
- [ ] AI tools added to the firm's quality management documentation

## How does it work with Xero, MYOB and practice software?

**Most practices run a ledger platform, a practice management system and a document portal, and the AI layer has to respect all three.** Our [Xero and MYOB integration](/services/xero-myob-integration) page covers the integration side in more depth.

| System | What the AI layer reads or writes | Watch for |
|---|---|---|
| Xero | Transactions, contacts, reports, attachments; writes suggested coding back as drafts | Under Xero's revised developer terms, data from its APIs may not be used to train AI or ML models. Partner tiers based on connection counts and data egress replaced the old revenue share model from 2 March 2026 |
| Xero Practice Manager | Jobs, clients, tasks, time | XPM API access requires a security assessment and use case approval at the time of writing |
| MYOB (AccountRight, Business, Essentials) | Company file data through the MYOB Business API | MYOB Acumatica has a separate API and developer program |
| Practice and document tools (for example FYI, Karbon, SuiteFiles, SharePoint) | Client documents, emails, job status | Each has its own API limits and permission model |
| Client portals and email | Incoming records and questions | Treat attachments as untrusted input |
| ATO online services | Out of scope for automation in most builds | Lodgment stays with the registered agent |

Where the job is simply moving data between two of these tools on a trigger, a workflow platform may be cheaper than custom code. Our [n8n vs Make vs Zapier comparison](/guides/n8n-vs-make-vs-zapier) explains when that's true.

## Worked example: a year-end records pack

**Here is the flow we would design for a midsize practice's individual and small business returns.** It shows where the AI acts and where people stay in charge.

1. The client uploads documents to the portal. The system classifies each one (bank statement, rental statement, payment summary, receipt) and reads the financial year.
2. It compares what arrived with the job checklist and last year's file, and drafts an email listing missing items for the job manager to approve.
3. Figures are extracted from each document into the workpaper template, each with a confidence score and a link to the page it came from.
4. Where the client's ledger is in Xero or MYOB, the system reconciles extracted figures against it and lists differences.
5. The preparer reviews every figure, focusing on ones with low confidence and differences, and completes the return in the firm's tax software.
6. The reviewer signs off as usual. The AI's contribution, the sources and the reviewer are recorded against the job.

Nothing in that flow changes who is responsible for the return. What changes is the time spent opening PDFs and retyping numbers.

## What goes wrong when firms rush this?

**The common failures are ordinary ones: staff pasting client files into personal AI accounts, numbers extracted from the wrong period, and drafts sent without review.** None needs sophisticated engineering to prevent, but each needs a deliberate control.

- **Shadow AI.** If the firm doesn't provide an approved tool, staff will use their own. Providing a sanctioned assistant with the right terms usually reduces risk more than banning AI outright.
- **Figures from the wrong period.** A model reading a bank statement can pick up the opening balance of the wrong year. Checking the statement period against the job's financial year catches this before it reaches a workpaper.
- **Plausible but wrong explanations.** When asked why a figure changed, a model may invent a reason (see [why AI hallucinates and how to reduce it](/guides/ai-hallucinations)). Keep AI explanations out of material that clients see unless a person has confirmed them against the file.
- **Leakage between clients.** A shared knowledge base built from past files can surface one client's details in another client's answer. Build retrieval per client, or restrict shared content to the firm's own procedures and de-identified technical memos.

## Should you build or buy?

**Buy first if your ledger and practice tools already include the AI you need; build when the workflow crosses systems or depends on your firm's own procedures.** Xero, MYOB and the major practice management vendors are all adding AI features, and for many small firms those plus a business AI assistant will be enough.

Custom work tends to pay off for firms that have:

- A recurring workflow that touches three or more systems
- Checklists, templates and technical positions specific to your firm a generic tool doesn't know
- A need to keep processing in Australia with specific providers
- Volume high enough that small time savings per job add up

Our [build vs buy guide](/guides/build-vs-buy-software) goes through the total cost comparison.

## What does it cost for a midsize firm?

**Custom AI work for a midsize firm typically runs 4 to 16 weeks and $30,000 to $180,000 (AUD, ex GST).** These are typical Australian market ranges, not AWLabs prices and not a quote.

| Scope | Typical duration | Typical range (AUD, ex GST) |
|---|---|---|
| Internal procedures assistant over the firm's manuals | 4 to 6 weeks | $30,000 to $60,000 |
| Records intake and workpaper extraction for one job type | 6 to 10 weeks | $50,000 to $110,000 |
| Workflow across ledger, practice management and portal | 10 to 16 weeks | $90,000 to $180,000 |

Every build starts with our Discovery Audit, a fixed fee credited in full against the build. The build price is fixed after the audit and set out in your Schedule of Work.

Running costs are mainly model usage, which scales with pages processed, plus hosting and any Xero partner tier fee.

## How AWLabs works with accounting firms

Every build starts with our Discovery Audit, a fixed fee credited in full against the build. It maps your workflows, confirms API access with Xero, MYOB and your practice tools, and identifies the confidentiality questions for your partners to decide. After two strategy sessions you receive a fixed price for an agreed scope. We can host your data in Australian cloud regions. If your data must stay in Australia, tell us before you sign and we write it into your Schedule of Work. Every change goes through automated quality gates and a senior engineer's review. You own what we build for you once it is paid for: you can see and test the code while we build, and the full repository and logins are handed over after the final payment. See [AI document processing](/services/ai-document-processing), [workflow automation](/services/workflow-automation) and [AI knowledge bases for professional services firms](/solutions/professional-services-knowledge-base).
