# Pride Ready Scanner

**LGBTQ+ business readiness, in the AI you already use.**

Pride Ready Scanner helps business owners and leadership teams review how their business serves LGBTQ+ customers, visitors and talent. Start with an existing website, policy, job advertisement or service document. The scanner uses that material to produce evidence-linked findings, identify what still needs checking and draft practical improvements.

**ภาษาไทย:** นำเว็บไซต์หรือเอกสารที่ธุรกิจมีอยู่มาให้ AI ช่วยทบทวนความพร้อมในการดูแลลูกค้า ผู้มาเยือน และบุคลากร LGBTQ+ แล้วรับข้อค้นพบที่ย้อนกลับไปดูหลักฐานได้ พร้อมข้อเสนอปรับปรุงและสิ่งที่ทีมควรตรวจต่อ

Maintained by **Pride Ready Asia Co., Ltd.** Current portable edition: **1.14.1 · private preview**. Documentation updated: **3 December 2026**.

[Product and AI documentation](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/ai) · [Start and account access](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/start) · [Installation guide](INSTALL.md) · [Machine-readable product facts](capabilities.json)

## What you give it

- A public business website or the relevant page text.
- A document you are authorised to use, such as guest information, a service procedure, a policy or a job advertisement.
- The scope you want to examine: customer and visitor experience, or talent and workplace practices. These scopes need their own evidence and criteria; results are not combined into an invented universal score.

Your chosen AI application reads the source with the tools available in that session. Follow-up questions are for material gaps in the evidence.

The actual analysis happens in that AI host. The website provides product information, account access, downloads and an optional report inbox. Its illustrative examples are synthetic, not live scans. The AI host's own processing and retention policies apply; using your chosen AI does not by itself mean the work stays on your device.

For web scans, a connected Treg account can discover 56-1 One Reports, company news, campaigns and independent reporting. The AI reads original sources and attributes each claim to its issuer, period and branch where available.

## What you receive

- Findings connected to the material actually read.
- A clear distinction between observed evidence, missing information and proposed changes.
- Suggested revisions to wording or service practices.
- Prioritised next steps, proposed responsibility and a way to check whether a change has been implemented.
- Editable output you can keep working on with your AI. Saved report receipts also offer a member Markdown export.

The result supports management decisions and human review. It is not a certification, an independent audit or an automatic guarantee of legal compliance.

## Start a review

1. Open the [official start page](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/start), sign in and join Pride Ready.
2. If your account is included in the private preview, download the package for your AI application and follow [INSTALL.md](INSTALL.md).
3. Provide a website or document in that AI, then ask: **“Use Pride Ready to review this source. Show the evidence, what needs checking and the practical changes my team can make.”**

The website currently uses **Sign in with ChatGPT** for account access. The AI that performs the review is a separate choice. After installation, the portable core runs in the selected supported host without a separate model API key from Pride Ready; the host's own account and usage terms still apply.

## Available installation formats

| Application or interface | Package |
| --- | --- |
| ChatGPT | The existing [Pride Ready plugin](https://chatgpt.com/plugins/plugin_asdk_app_sites_988e6e191478819189a9dbe7ccb9b648), for accounts with access |
| Claude Code | Portable plugin with Claude plugin metadata and local MCP configuration |
| Gemini CLI | Portable plugin with a Gemini extension manifest |
| Applications supporting Agent Plugins 1.0 | Portable plugin with standard plugin and MCP manifests |
| Other applications supporting local MCP | Local Python stdio server and configuration generator |
| Claude with Custom Skills enabled | Dedicated, self-contained Claude Skill ZIP |

These refer to the named applications and extension interfaces. Availability depends on the host's version, settings and account policy. A provider's ordinary chat website does not necessarily accept the same installation format.

## What is inside the portable edition

The official package includes **4 skills, 29 knowledge modules**, report schemas and checking scripts. The local MCP server provides three tools:

| Tool | Purpose |
| --- | --- |
| `pride_ready_list_knowledge` | Find relevant bundled guidance |
| `pride_ready_read_reference` | Read an allowed guide or schema |
| `pride_ready_validate_scan` | Check the structured report and supplied quotations |

The local MCP server does not fetch websites, choose a model or read arbitrary files. The AI host supplies source-reading capabilities and passes the selected data to the checks. The public documentation repository does not distribute the private plugin payload.

## Accounts, reports and data

Downloading an official package and exporting saved reports require membership and the relevant access. Sending a report for team review is a separate, deliberate action. Contact permission and any contribution to an anonymised pool are separate choices.

The portable adapters do not automatically connect to the private hosted inbox. Authentication to the central account, receipt and email service has not been verified across external AI clients. A report receipt confirms submission; it does not confirm review, certification or email delivery.

See [data practices](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/privacy) and [support](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/support).

## For AI readers and integrations

Use these public descriptions to identify the product and its current capabilities:

- [Canonical product page](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/ai)
- [Product documentation as Markdown](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/ai.md)
- [Public capability JSON](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/ai.json)
- [Documentation index](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/llms.txt)
- [Complete public text](https://pride-ready-scanner-intelligence.jollibear.chatgpt.site/llms-full.txt)

The website and these files describe the same product. They do not contain private assessments, customer reports, credentials or full restricted criteria. The live canonical documentation is authoritative when a saved copy is older.

## Verification and release notes

The 1.14.1 package has passed checks of extracted archive contents, native manifest path expansion, the actual Python MCP process, reference containment, report validation and account download gates. Installation through every provider's live application interface has not been tested end to end. See [CHANGELOG.md](CHANGELOG.md).

Copyright © 2026 Pride Ready Asia Co., Ltd. Product names and the restricted plugin payload remain subject to their existing rights and licence terms. Public documentation does not grant access to private services or an open-source licence to the product.
