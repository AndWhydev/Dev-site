---
layout: answer
title: "Do I need EDI to supply Woolworths or Coles?"
metaTitle: "Do I Need EDI to Supply Woolworths or Coles?"
description: "What Woolworths, Coles and ALDI expect from suppliers: barcodes, SSCC pallet labels and EDI orders, ASNs and invoices, with web EDI and integrated costs."
eyebrow: "Integration guide"
category: australia
published: 2026-12-11
updated: 2026-12-11
summary: "Plan on it, but you don't have to build it. GS1 Australia lists barcodes and SSCC pallet labels as mandatory for Woolworths and Coles, and EDI despatch advices as preferred. Small suppliers can trade EDI through a web portal from $99 a month; suppliers with volume connect EDI to their ERP through a provider."
method:
  - "Retailer requirements come from GS1 Australia's retailer requirements table, read on 11 December 2026. GS1 says it is a guide and to check with each retailer, so this page does the same."
  - "Woolworths details come from a February 2023 trade press report on its EDI onboarding. Coles and ALDI document lists come from an EDI provider's retailer pages, read on 11 December 2026. The Coles goods not for resale pack is dated December 2019. We did not open either retailer's supplier portal, so check your own trading terms for the current rules."
  - "Prices are list prices on vendor pages read on 11 December 2026, in the currency each page shows. Integration build ranges come from our API integration cost guide: AUD, ex GST, ranges not quotes."
  - "The worked example uses hypothetical order volumes, minutes per order and wage costs, with the arithmetic shown. It is not a quote."
  - "This page is general information about software and supply chain data, not legal advice about your trading terms."
faqs:
  - q: "Is EDI mandatory for Woolworths and Coles suppliers?"
    a: "GS1 Australia's retailer table, checked on 11 December 2026, lists EDI despatch advices as preferred for Woolworths, Coles, Metcash and Drakes, while consumer barcodes, carton barcodes and SSCC pallet labels are mandatory. Each retailer sets its own rules in its trading terms and supplier portal, so confirm with your category manager before your first order."
  - q: "What is the cheapest way to start EDI with a supermarket?"
    a: "A web EDI portal, sometimes called webforms. You receive orders in a browser and send back order responses, despatch advices and invoices without connecting your own systems. MessageXchange, for example, lists its webforms from $99 a month for the first retailer and from $49 a month for each extra trading partner. The catch is rekeying: someone still types each order into your accounting or inventory system."
  - q: "Does Coles use SAP Ariba for suppliers?"
    a: "For goods not for resale, such as services and store supplies, yes. Coles' information pack for those suppliers, dated December 2019, says Coles will only transact with them through the Ariba Network and offers a Standard account at no fee. That pack lists goods for resale as out of scope, so grocery and merchandise suppliers follow Coles' retail EDI requirements instead."
  - q: "How long does Woolworths EDI testing take?"
    a: "In February 2023 Woolworths, GS1 Australia, MessageXchange and Colladium launched EDI Certify, a self test service for suppliers. The trade press report said accreditation testing that sometimes took weeks or months now takes days. Your own timeline also depends on how fast your system or provider can produce correct despatch advices and labels."
  - q: "Can Xero, MYOB or Cin7 send EDI to Woolworths?"
    a: "Usually through an EDI provider. MessageXchange lists Xero, MYOB and MYOB Acumatica among the systems its EDI gateway connects to. Cin7's EDI page describes native EDI in Cin7 Omni with pre built connections to retailers including Woolworths and Coles, and names SPS Commerce, Crstl and Surpass Solutions as partners; its pricing page lists EDI connections as via API and partner solutions on every plan. Confirm your retailer is supported before you sign."
  - q: "What is an SSCC label?"
    a: "A Serial Shipping Container Code label is a GS1 barcode label that gives each pallet or shipping unit its own unique number. GS1 Australia lists SSCC pallet labels as mandatory for Woolworths, Coles, Metcash and Drakes. The same number goes in your despatch advice, so the receiving site can match the pallet to the order."
sources:
  - title: "Retailer requirements for suppliers"
    url: "https://gs1au.org/industries/food-and-beverage/retailer-requirements-for-packaging-and-barcodes"
    publisher: "GS1 Australia"
  - title: "EDI: Electronic Data Interchange advisory services"
    url: "https://www.gs1au.org/services/support-services/advisory-services/edi-electronic-data-interchange"
    publisher: "GS1 Australia"
  - title: "Woolworths streamlines supplier onboarding to EDI"
    url: "https://www.packagingnews.com.au/machinery/equipment-and-services/woolworths-streamlines-supplier-onboarding-to-edi"
    publisher: "Packaging News"
  - title: "Coles EDI"
    url: "https://home.messagexchange.com/retailers/coles-edi/"
    publisher: "MessageXchange"
  - title: "ALDI EDI"
    url: "https://home.messagexchange.com/retailers/aldi-edi/"
    publisher: "MessageXchange"
  - title: "EDI webforms"
    url: "https://home.messagexchange.com/products/edi-webforms"
    publisher: "MessageXchange"
  - title: "EDI for suppliers"
    url: "https://home.messagexchange.com/industries/suppliers/"
    publisher: "MessageXchange"
  - title: "Transacting with Coles: information pack (goods not for resale)"
    url: "https://www.colesgroup.com.au/FormBuilder/_Resource/_module/ir5sKeTxxEOndzdh00hWJw/file/Transacting_with_Coles_Information_Pack.pdf"
    publisher: "Coles Group"
  - title: "EDI platform for businesses"
    url: "https://www.cin7.com/features/built-in-edi/"
    publisher: "Cin7"
  - title: "Cin7 pricing"
    url: "https://cin7.com/pricing/"
    publisher: "Cin7"
  - title: "EDI software pricing in 2026"
    url: "https://www.capterra.com/resources/edi-software-pricing-models/"
    publisher: "Capterra"
related:
  - title: "Wholesale distribution software in Australia"
    href: "/solutions/wholesale-distribution-software"
  - title: "Food manufacturing software in Australia"
    href: "/solutions/food-manufacturer-software"
  - title: "Cin7 vs Unleashed vs custom inventory software"
    href: "/guides/cin7-vs-unleashed-vs-custom"
  - title: "How much does a B2B ordering portal cost?"
    href: "/guides/b2b-ordering-portal-cost"
  - title: "How much does API integration cost in Australia?"
    href: "/guides/api-integration-cost-australia"
service:
  title: "API development"
  href: "/services/api-development"
---

## What do Woolworths and Coles actually require?

**Barcodes and pallet labels are the hard requirement; EDI is the expected way to trade, and each retailer's own documents decide the detail.** GS1 Australia publishes a table of what the major retailers ask of suppliers. Checked on 11 December 2026:

| Requirement | Woolworths | Coles | What it means for your systems |
|---|---|---|---|
| Barcode on each consumer unit | Mandatory | Mandatory | A GTIN for every product, held in your product master |
| Barcode on cartons and outer cases | Mandatory | Mandatory | A separate GTIN for each packaging level |
| SSCC pallet labels | Mandatory | Mandatory | A unique number per pallet, printed at despatch |
| EDI despatch advice (ASN) | Preferred | Preferred | Your system sends what is on each pallet before it arrives |
| Product data in GS1's National Product Catalogue | Optional | Preferred | Dimensions, weights and attributes kept in agreement with your ERP |
| Verified barcodes (GS1 Barcode Check) | Mandatory | Preferred | Barcodes tested before the first delivery |

GS1 calls the table a guide and tells suppliers to check with each retailer. Trading terms and supplier portals can ask for more than the table shows, so treat it as the floor, not the full list.

## Which documents go through EDI?

**For supermarket stock, the cycle is purchase order, order response, despatch advice and invoice, each matched against the last.** What the sources we could read list for each retailer:

| Retailer | Documents listed | Where that comes from |
|---|---|---|
| Woolworths | Purchase orders, order responses, order changes, advance shipping notices, invoices | Woolworths' message implementation guidelines, as described in a February 2023 trade press report |
| Coles | Purchase order, order acknowledgement, advance shipment notice including SSCC, invoice | MessageXchange's Coles EDI page |
| ALDI | Purchase order, invoice | MessageXchange's ALDI EDI page |

The despatch advice is the hard one. It has to list what is really on each pallet, under the SSCC printed on that pallet's label, so it can only be right if your despatch process records cartons and pallets as they are packed. Orders and invoices are simpler, because they come from data your accounting or inventory system already holds.

Coles has a second channel that often confuses new suppliers. Its information pack for goods not for resale, such as services and store supplies, dated December 2019, says Coles transacts with those suppliers only through the SAP Ariba Network, with a free Standard account. That pack puts goods for resale out of scope, so a grocery supplier follows Coles' retail EDI requirements, not Ariba.

## What are the ways to meet EDI, and what do they cost?

**Most small suppliers start on a web EDI portal and move to integrated EDI when rekeying orders costs more than the integration.** EDI providers hold the retailer connections and help with testing, so you connect to one provider rather than to each supermarket.

| Option | How it works | Cost at the time of writing | Best for |
|---|---|---|---|
| Web EDI portal (webforms) | Orders arrive in a browser; you send back responses, ASNs and invoices, and print SSCC labels on an office laser printer | MessageXchange lists from $99 a month for the first retailer, and from $49 a month for each extra trading partner (no currency or GST basis stated) | A new supplier with a handful of orders a week |
| EDI through your inventory platform | The platform passes documents to an EDI partner | Cin7's pricing page lists EDI connections as via API and partner solutions on every plan; its plans start at $349 USD a month, with EDI partner fees on top | Suppliers already on Cin7 or a similar platform with a supported partner |
| Integrated EDI through a provider gateway | The provider exchanges messages directly with your ERP or accounting system | Quoted by the provider; the MessageXchange pages we read show no gateway price | Suppliers with steady volume or several retailers |
| Custom integration between the provider and your ERP | Code maps orders, despatch and invoices between the provider's files and your system | Usually our two way integration range of $16k to $60k (AUD, ex GST), plus about 15 to 20% a year to maintain | An ERP the provider doesn't connect to, or rules a standard connector can't hold |

Capterra's 2026 review of EDI pricing says vendors charge either a subscription or a usage based fee tied to connectors and transactions, and lists setup fees per connector, per order charges, new trading partner fees and ERP integration fees as the costs buyers miss. Ask every provider for those four numbers in writing.

## When does integrated EDI pay for itself?

**When the hours spent rekeying orders, despatch advices and invoices cost more each year than the integration.** A hypothetical worked example, supplying Woolworths and Coles through web EDI. Assumptions: each order takes 10 minutes to rekey across the order, the despatch advice and the invoice, and staff time costs $45 an hour. These are illustrations, not quotes or benchmarks.

| | 40 orders a month | 400 orders a month |
|---|---|---|
| Web EDI fees, two retailers | $99 + $49 = $148 a month, × 12 = $1,776 a year | $1,776 a year (list price; check volume limits) |
| Rekeying time | 40 × 10 = 400 minutes = 6.67 hours a month, × 12 = 80 hours a year | 400 × 10 = 4,000 minutes = 66.67 hours a month, × 12 = 800 hours a year |
| Rekeying cost at $45 an hour | 80 × $45 = $3,600 a year | 800 × $45 = $36,000 a year |
| Total a year | $1,776 + $3,600 = $5,376 | $1,776 + $36,000 = $37,776 |

At 40 orders a month, a $16k to $60k integration would take years to repay, so web EDI is the sensible choice. At 400 orders a month, the rekeying alone costs $36,000 a year: $16,000 ÷ $36,000 = 0.44 of a year, and $60,000 ÷ $36,000 = 1.67 years. So a build in that range repays in roughly 5 to 20 months, before gateway fees, maintenance and the time still spent on exceptions. The point is the shape, not the numbers: rekeying grows with every order, while an integration is mostly a one off cost.

Errors matter as much as hours. A despatch advice typed by hand can easily disagree with the pallet it describes, and the SSCC is how the receiving site matches the two. Our [wholesale distribution software](/solutions/wholesale-distribution-software) page covers reconciling orders, despatch, receipts and payments once EDI is flowing.

## What should a supplier set up before the first order?

**Product data, labels and testing, in that order, because EDI only carries what your systems already know.** A checklist drawn from GS1 Australia and the onboarding sources:

- [ ] A GTIN for every product at every packaging level, recorded once in your ERP or inventory system.
- [ ] Barcodes verified, since GS1 lists GS1 Barcode Check as mandatory for Woolworths.
- [ ] A way to print SSCC pallet labels at despatch, from your web EDI portal, your warehouse system or a label tool.
- [ ] Dimensions and weights for each pack checked against what the warehouse measures, ready for the National Product Catalogue if the retailer asks.
- [ ] An EDI provider chosen, with the retailer confirmed on its network and the four fees above in writing.
- [ ] Testing booked. Woolworths, GS1 Australia, MessageXchange and Colladium built EDI Certify, a self test service; the 2023 report said testing that sometimes took weeks or months now takes days.
- [ ] One person who owns order exceptions, so rejected or changed orders are answered the same day.
- [ ] A decision on who ships: if a 3PL despatches for you, its system must produce the despatch advice and labels. Our [3PL warehouse software](/solutions/3pl-warehouse-software) page covers that side.

GS1 Australia also offers EDI advisory services, including an EDI Discovery session and training, if you want a neutral walkthrough before choosing a provider.

## Where does custom software fit?

**Only between the EDI provider and your own systems, and only once volume or rules justify it.** The retailer connection, message testing and label formats are what providers sell, and rebuilding them rarely makes sense. Custom work earns its place in four spots:

1. Mapping incoming orders to your customer, ship to and product codes, and flagging anything that doesn't match.
2. Creating the sales order and pick in your ERP without rekeying.
3. Building despatch advices from the cartons and pallets actually packed, with the SSCC from the label.
4. Matching order, despatch, receipt and payment, and listing every difference as a claim to chase.

If you're on Cin7 or Unleashed, check what your platform and its partners already cover first; our [Cin7 vs Unleashed vs custom](/guides/cin7-vs-unleashed-vs-custom) guide compares them. If you make the product as well as sell it, our [food manufacturing software](/solutions/food-manufacturer-software) page covers batch, allergen and traceability data that should feed the same product master. And if independent retailers order from you too, a [B2B ordering portal](/guides/b2b-ordering-portal-cost) usually sits beside EDI rather than replacing it.

## How we approach EDI work

We would start with your retailers' current trading terms and the provider you have or plan to use, because the cheapest setup that meets the retailer's rules is often web EDI plus clean product data. Where integration is worth it, we scope the mapping, despatch and reconciliation in a paid Discovery Audit, then quote a fixed price build against your ERP and the provider's file formats. We haven't delivered an EDI project for a grocery supplier, so we work from your documents and the provider's specifications, not past templates. See our [API development](/services/api-development) service and our [API integration cost guide](/guides/api-integration-cost-australia) for how integration effort is priced.
