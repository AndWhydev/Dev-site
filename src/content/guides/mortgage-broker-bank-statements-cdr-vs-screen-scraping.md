---
layout: answer
title: "Should mortgage brokers collect bank statements through open banking (CDR) or screen scraping?"
metaTitle: "Broker Bank Statements: Open Banking (CDR) or Screen Scraping?"
description: "Should Australian mortgage brokers use CDR open banking or screen scraping for client bank statements? The rules, lender acceptance, costs and the fallback."
eyebrow: "Comparison"
category: compare
published: 2026-12-17
updated: 2026-12-17
summary: "Use open banking under the Consumer Data Right wherever the client's bank supports it. Mortgage brokers are a named trusted adviser class, so an accredited provider can pass consented statements to you without the client sharing a banking password. Keep a fallback for banks, lenders and consents that fail, and record which route produced every statement."
method:
  - "Trusted adviser rules come from the OAIC's guidance on trusted advisers in the CDR system (published 15 January 2024, modified 22 August 2024) and the Data Standards Body's CX guidelines for trusted adviser disclosure consents, read on 17 December 2026."
  - "Passcode rules come from ASIC's ePayments Code page and the Code as published on 2 June 2022, clauses 11 and 12. Screen scraping policy comes from Treasury's consultation page, the OAIC's August 2024 submission to it, and reporting by Open Banking Expo (9 August 2024), FinTech Australia and The Adviser (August and October 2025), all read on 17 December 2026."
  - "Provider terms come from Experian's Trusted Adviser BankStatements terms (last updated August 2024), the BankStatements homepage, Experian's BrokerFlow page and Frollo's help article on open banking generated statements (updated 16 December 2026). Usage figures come from Frollo's reports as reported by The Adviser (21 August 2025) and MPA (6 November 2026); they are vendor figures."
  - "Basiq prices come from its pricing page, read on 17 December 2026; it does not state a currency or GST basis. Build ranges come from our API integration and customer portal guides: indicative Australian market ranges, AUD, ex GST, not quotes. The worked example is hypothetical."
faqs:
  - q: "Is screen scraping illegal for mortgage brokers in Australia?"
    a: "No. As at 17 December 2026 we found no law banning it. The Assistant Treasurer asked Treasury in August 2024 for advice on a full ban, the OAIC told Treasury it strongly supports prohibiting it, and the MFAA's chief executive said in August 2025 that a ban was a question of when, not if. Treat it as a fallback that may be closed, not a foundation."
  - q: "Does a mortgage broker need CDR accreditation to receive open banking data?"
    a: "No. The CDR Rules list mortgage brokers within the meaning of the National Consumer Credit Protection Act as a trusted adviser class under rule 1.10C. The client consents to an accredited data recipient disclosing their data to you. The recipient must take reasonable steps to confirm you are, and remain, a broker, for example by checking a register or asking for proof."
  - q: "Do lenders accept open banking bank statements?"
    a: "Some major lenders do, but not all, so check each lender. Frollo's help centre says CommBank accepts open banking generated statements while Bankwest, a CommBank division, does not accept them for assessment, and that some lenders reject applications with too many sub account statements. Keep a fallback route for the lenders that say no."
  - q: "How long does a client's open banking consent last?"
    a: "It depends on the consent the client gives. Frollo's broker service offers 3, 6 or 12 month consent periods, during which the broker can regenerate statements without asking the client to log in again. That matters for trail book reviews: a 12 month consent lets you refresh the picture before a rate or refinance conversation."
  - q: "What does open banking cost a broker?"
    a: "Often nothing directly, because the tools come through your aggregator or CRM. Experian's trusted adviser terms say its service is charged under its agreement with your aggregator, and Frollo launched its broker portal at no cost to MFAA and FBAA accredited brokers. Costs appear when you build your own intake on an API provider, which bills per user and per report."
  - q: "Is client data still protected by the CDR once it reaches the broker?"
    a: "No. The OAIC says trusted advisers are not CDR participants, so the CDR privacy safeguards stop applying once the data is disclosed to you. The Privacy Act applies if your business is an APP entity, along with your professional obligations. The consent screen must tell the client this before they agree."
sources:
  - title: "Trusted advisers in the Consumer Data Right system"
    url: "https://www.oaic.gov.au/consumer-data-right/consumer-data-right-guidance-for-business/privacy-obligations/trusted-advisers-in-the-consumer-data-right-system"
    publisher: "Office of the Australian Information Commissioner"
  - title: "Trusted adviser disclosure consents"
    url: "https://cx.dsb.gov.au/consent/disclosure-consents/trusted-adviser-disclosure-consents"
    publisher: "Data Standards Body"
  - title: "Screen scraping: policy and regulatory implications"
    url: "https://treasury.gov.au/consultation/c2023-436961"
    publisher: "The Treasury"
  - title: "Screen scraping policy and regulatory implications discussion paper: OAIC submission"
    url: "https://oaic.gov.au/engage-with-us/submissions/screen-scraping-policy-and-regulatory-implications-discussion-paper"
    publisher: "Office of the Australian Information Commissioner"
  - title: "ePayments Code"
    url: "https://asic.gov.au/regulatory-resources/financial-services/epayments-code/"
    publisher: "ASIC"
  - title: "ePayments Code (published 2 June 2022)"
    url: "https://download.asic.gov.au/media/lloeicwb/epayments-code-published-02-june-2022.pdf"
    publisher: "ASIC"
  - title: "Australian government announces CDR reset"
    url: "https://openbankingexpo.com/news/australian-government-announces-cdr-reset"
    publisher: "Open Banking Expo"
  - title: "Firm screen scraping deadline demanded, as fintechs call for certainty on CDR"
    url: "https://www.fintechaustralia.org.au/community-news/firm-screen-scraping-deadline-demanded-as-fintechs-call-for-certainty-on-cdr"
    publisher: "FinTech Australia"
  - title: "Ban screen scraping to accelerate open banking adoption, say industry leaders"
    url: "https://www.theadviser.com.au/tech/47482-ban-screen-scraping-to-accelerate-open-banking-adoption-say-industry-leaders"
    publisher: "The Adviser"
  - title: "Proposed open banking reforms spark industry backlash"
    url: "https://www.theadviser.com.au/compliance/47692-proposed-open-banking-reforms-spark-industry-backlash"
    publisher: "The Adviser"
  - title: "Broker use of open banking doubles, but CDR issues persist"
    url: "https://www.theadviser.com.au/tech/47481-broker-use-of-open-banking-doubles-but-cdr-issues-persist"
    publisher: "The Adviser"
  - title: "Open banking pitched as antidote to AI fuelled loan fraud"
    url: "https://www.theadviser.com.au/broker/48174-open-banking-pitched-as-antidote-to-ai-fuelled-loan-fraud"
    publisher: "The Adviser"
  - title: "Open banking at tipping point as usage surges"
    url: "https://www.mpamag.com/au/mortgage-industry/technology/open-banking-at-tipping-point-as-usage-surges/596401"
    publisher: "MPA"
  - title: "Trusted Adviser BankStatements Service: terms and conditions"
    url: "https://test.openbanking.bankstatements.com.au/about/signup-terms"
    publisher: "Experian"
  - title: "BankStatements"
    url: "https://bankstatements.com.au/"
    publisher: "Experian"
  - title: "BrokerFlow for lenders"
    url: "https://australia.experian.com/business/solutions/open-data-solutions/transaction-data-in-lending/brokerflow-for-lenders"
    publisher: "Experian"
  - title: "What are Open Banking generated account statements?"
    url: "https://help.frollo.com.au/hc/en-au/articles/13519441920911-What-are-Open-Banking-generated-account-statements"
    publisher: "Frollo"
  - title: "Frollo launches open banking portal for mortgage brokers"
    url: "https://www.finextra.com/pressarticle/106085/frollo-launches-open-banking-portal-for-mortgage-brokers"
    publisher: "Finextra"
  - title: "Basiq pricing"
    url: "https://basiq.io/pricing.html"
    publisher: "Basiq"
related:
  - title: "Mortgage broker software in Australia"
    href: "/solutions/mortgage-broker-software"
  - title: "Consumer Data Right in Australia: what software builders need to know"
    href: "/guides/consumer-data-right-software"
  - title: "Loan origination and servicing software for Australian lenders"
    href: "/solutions/lending-software"
  - title: "Does the Privacy Act apply to small business?"
    href: "/guides/privacy-act-small-business-software"
  - title: "Customer portal development: what it involves and what it costs"
    href: "/guides/customer-portal-development"
service:
  title: "API development"
  href: "/services/api-development"
---

## Which route should a broker use, and when?

**Open banking under the Consumer Data Right (CDR) should be the default, with a fallback kept for the cases it cannot handle.** Screen scraping still works and is still legal, but it asks clients to hand a banking password to a third party, it sits outside the CDR's rules, and the policy direction since 2024 has been against it.

| Situation | Usually the best route |
|---|---|
| Client banks with a bank that shares CDR data, and the lender accepts open banking statements | CDR, through your aggregator's or CRM's open banking tool |
| You want to refresh a client's position during the year for a trail book review | CDR with a 6 or 12 month consent, so statements can be regenerated without a new login |
| The client's consent fails at their bank's login step | Retry once, then use your provider's non CDR fallback or the client's own PDF statements |
| The lender does not accept open banking generated statements | Whatever the lender's policy asks for, usually statements from the bank itself |
| The client's bank does not share CDR data | A credential based fallback or PDFs, clearly labelled as such in the file |
| You are building a client intake portal for your brokerage | Build on an accredited provider's CDR service; do not build your own scraper |

The fallback matters. The Adviser reported in August 2025, from Frollo's State of Open Banking report, that nearly 30% of consent authorisations failed at the bank authentication step, and that 67% of Frollo users had an unsuccessful first attempt. Those are vendor figures, and they point to the same lesson: open banking works well once it connects, and the connection step is where clients drop out.

Use is growing regardless. MPA reported in November 2026, citing Frollo's 2026 report, that active CDR authorisations passed 1.3 million in June 2026, and that one in ten home loans lodged through NextGen's ApplyOnline now uses open banking data.

## What is the difference between the two routes?

**CDR moves data from the bank to an accredited recipient on the client's consent; screen scraping logs in as the client with their password and copies what it sees.** The practical differences for a brokerage:

| Question | Open banking (CDR) | Screen scraping |
|---|---|---|
| Does the client share their banking password? | No. The client authenticates with their own bank | Yes, with the scraping provider |
| Who is regulated? | The provider is an accredited data recipient bound by the CDR Rules and privacy safeguards | No CDR rules apply; Experian's terms say its non CDR Digital Data Capture service "is not governed by the CDR Laws" |
| Does the broker need accreditation? | No. Mortgage brokers are a trusted adviser class under CDR Rules rule 1.10C | No |
| What the client sees | A consent screen naming the data, the purpose, the recipients and the period | A login form |
| Repeat access | Within the consent period; Frollo offers 3, 6 or 12 months | A new login each time, unless the provider stores credentials |
| Data source | The bank's own API | Whatever the internet banking screens show |
| Coverage | Banks that share CDR data | Any bank with an internet banking login the provider can handle |
| Lender acceptance | Varies by lender | Varies by lender |

Experian's BankStatements service shows how one provider combines the two. Its trusted adviser terms describe a CDR service for mortgage brokers and a Digital Data Capture service used "where we are unable to obtain CDR Data", with retrieval logs kept for 24 hours and credentials "destroyed after use". Its lender product, BrokerFlow, lets lenders pull the statements the broker collected by API using a document ID, in PDF and JSON or XML, which Experian says come directly from the bank and are not editable.

## Is screen scraping banned in Australia?

**No, not as at 17 December 2026, but the Assistant Treasurer, the OAIC and the MFAA have all pointed towards restricting it since 2024.** We found no law or rule that bans it. What has happened:

| When | What happened |
|---|---|
| 2023 | Treasury released a discussion paper on screen scraping, including the CDR Statutory Review's recommendation that it be banned where the CDR is a viable alternative. It received 44 submissions, and the consultation page shows no published outcome |
| 9 August 2024 | Open Banking Expo reported that Assistant Treasurer Stephen Jones had asked Treasury for advice "over the next 12 months" on a full and formal ban, as part of a CDR reset |
| 13 August 2024 | The OAIC's submission said it "strongly supports specific regulation to prohibit screen scraping" and called the CDR a safer alternative |
| July 2025 | FinTech Australia's CDR Summit called on the government to set a firm date for phasing it out. The article is dated 25 July without a year; 2025 is our reading of its context |
| 25 August 2025 | The Adviser quoted MFAA chief executive Anja Pannek: "I don't think it'll be a question of if screen scraping is banned; it will be when it is banned" |
| 14 October 2025 | The Adviser reported a Treasury proposal that only ADIs with more than $5 billion in resident assets keep CDR data sharing obligations, about 22 of them. Stryd's chief executive said borrowers at exempted banks would be left with screen scraping and emailed PDFs |

That last item cuts both ways. If smaller banks stop sharing CDR data, a broker will still need a non CDR route for some clients. We could not confirm whether the threshold was adopted, so check with your provider which banks it reaches today.

There is also the client's own bank to consider. ASIC's ePayments Code, a voluntary code that banks subscribe to, says in clause 12.2(a) that a user must not "voluntarily disclose one or more passcodes to anyone". Clause 11.2 says a breach of that requirement is not by itself enough to make the customer liable for an unauthorised transaction, and clause 12.9 excuses a disclosure to a service the bank itself promotes or authorises. So handing a password to a scraper does not automatically cost a client their protection, but it could give their bank grounds to argue the client contributed to a loss. The OAIC's submission makes the same point more plainly: sharing login details "is also contrary to good privacy self-management practice and Government advice".

## What happens to client data once it reaches the broker?

**It leaves the CDR system, so your own privacy and record keeping obligations take over.** The OAIC's guidance says trusted advisers "are not CDR participants and are therefore not subject to the privacy safeguards" that apply in the CDR. The Privacy Act applies if your business is an APP entity, as do your professional obligations. If you are unsure whether you are covered, our [Privacy Act guide for small business software](/guides/privacy-act-small-business-software) explains the test.

What the rules require of the provider, and what that means for your systems:

- [ ] **Reasonable steps on you.** Rule 1.10C(3) requires the accredited provider to take reasonable steps to confirm you are, and remain, a mortgage broker. Expect to give your credit licence or credit representative details, and keep them current.
- [ ] **Brokers, not aggregators.** The OAIC says the class is mortgage brokers within the meaning of the National Consumer Credit Protection Act; mortgage aggregators and real estate agents are expressly excluded.
- [ ] **No forcing it.** Rule 1.10C(4) generally stops a provider making nomination of a trusted adviser a condition of its service, with a narrow exception where the only service is collecting data for a trusted adviser.
- [ ] **A clear consent screen.** The Data Standards Body's CX guidelines say the client must be told that data disclosed to a non accredited person "will not be regulated as part of the Consumer Data Right" and advised to review how that person will handle it.
- [ ] **Your side of the file.** Store which route produced each statement, the consent period, and when you last refreshed it. Delete what you no longer need under your own retention policy.

Our [mortgage broker software](/solutions/mortgage-broker-software) page covers the best interests records that sit alongside these statements, and the [CDR software guide](/guides/consumer-data-right-software) covers accreditation and the CDR representative model if you are building a product rather than running a brokerage.

## What does each route cost a brokerage?

**For most brokerages the direct cost is small or nil, because the tools come through the aggregator or CRM; the cost appears when you build your own intake.** What we found:

| Option | What the provider publishes |
|---|---|
| Experian BankStatements, CDR and fallback | No broker price. Its trusted adviser terms say use is "charged by us under our agreement with your Aggregator" |
| Frollo for Brokers | Its launch announcement said it was available to MFAA and FBAA accredited brokers "at no cost". It is integrated with ApplyOnline |
| Basiq, for your own build | $0.50 per user a month for customer data, $0.25 per user a month for data enrichment, affordability reports from $3.00 each, plus an unstated platform access fee and a 12 month minimum contract. No currency or GST basis is stated |

### Worked example: a brokerage builds its own client intake portal

**Hypothetical figures.** Three brokers take 30 new clients a month. The brokerage wants its own branded intake portal, with open banking from an API provider charged at Basiq's list prices, and keeps each client's consent for 12 months for trail reviews. We read "per user a month" as billed monthly while the user exists; confirm that with the provider.

Data costs:

- New clients: 30 a month, each with one affordability report: 30 × $3.00 = $90 a month.
- Month one users: 30 × $0.50 = $15. Total: $90 + $15 = $105.
- Month twelve users, with 12 months of clients retained: 30 × 12 = 360 users. 360 × $0.50 = $180, plus $90 in reports = $270 a month.
- First year: users billed are 30 + 60 + ... + 360 = 30 × (1 + 2 + ... + 12) = 30 × 78 = 2,340 user months. 2,340 × $0.50 = $1,170, plus 12 × $90 = $1,080 in reports, so $2,250 before the platform fee.

Build costs, from our guides' indicative ranges (AUD, ex GST):

- A simple custom [customer portal](/guides/customer-portal-development): $22,000 to $60,000.
- A reliable two way sync with your CRM, priced in our [API integration cost guide](/guides/api-integration-cost-australia): $16,000 to $60,000.
- Together: $22,000 + $16,000 = $38,000 at the low end, and $60,000 + $60,000 = $120,000 at the high end, before maintenance.

Against a tool that arrives through your aggregator at little or no direct cost, the data fees are not the issue; the build is. A portal earns its cost only if it does more than collect statements: onboarding, document requests, consent reminders and a retention program across the book. If statements are all you need, use what your aggregator already provides.

## What should a custom build add, if anything?

**Build around the open banking provider, never instead of it.** The useful pieces are the ones aggregator tools leave to you:

1. **One intake journey.** Identity, fact find, document requests and the open banking consent in a single branded flow, handing the client to the accredited provider's consent screen rather than copying it.
2. **Consent tracking.** A record of each client's consent period, with a reminder before it lapses, so trail reviews can refresh statements without chasing the client.
3. **Route labelling.** Every statement tagged as CDR, provider fallback or client PDF, so the lender and your compliance reviewer can see where it came from.
4. **Lender rules.** A table of which lenders accept open banking statements and which need bank issued ones, checked before submission.
5. **Fraud checks on PDFs.** Lenders are wary of edited statements: a NextGen survey reported by The Adviser in March 2026 found 73% of the 132 lending professionals surveyed called open banking essential for fraud detection and risk management, and the same article noted CBA was investigating up to $1 billion in suspected fraudulent home loans. Where a client supplies a PDF, compare it with any CDR data you hold.

Our [lending software](/solutions/lending-software) page covers the lender side of the same problem.

## How we would approach it

We would start by listing what your aggregator, CRM and lodgement platform already provide, because for most brokerages the answer is to switch on the open banking tool you already have and write a fallback procedure. If a portal or consent tracker is worth building, a paid Discovery Audit confirms which accredited provider you will use, how its trusted adviser service delivers data to you, and what your CRM's API allows, before you get a fixed price. We are not an accredited data recipient and hold no credit licence, so the consent flow stays with the provider and the regulatory decisions stay with you and your licensee. See our [API development](/services/api-development) service.
