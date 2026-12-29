# RateCraft 2027 — Freelance Rate, Tax & 3-Tier Proposal Calculator

**Stop undercharging by 34% in 2027.** An open-source, zero-dependency CLI & free web calculator that computes your real freelance hourly rate, day rate, quarterly tax reserve, and 3-tier fixed project quotes — factoring in realistic billable utilization, vacation weeks, software overhead, and cash-flow safety buffers.

👉 **Use the free interactive web app (no signup required):** [https://ratecraft-2027.cloud.run](https://ratecraft-2027.cloud.run)

---

## Why Employee Salary Math Breaks for Freelancers

Dividing your target salary by `2,000 hours` (`40 hrs × 50 weeks`) silently underprices solo professionals by **30–40%**:

| Component | Broken Employee Math | RateCraft 2027 Profit Math |
| :--- | :---: | :---: |
| Target Annual Net Take-Home | $85,000 | $85,000 |
| Annual Overhead ($650/mo) | Ignored ($0) | + $7,800 |
| Effective Tax Reserve (28%) | Ignored ($0) | + $36,089 |
| 15% Safety & Profit Buffer | Ignored ($0) | + $19,333 |
| Real Billable Hours / Year | 2,000 hrs (unrealistic) | **1,196 hrs** (46 wks × 40h × 65%) |
| **Required Hourly Rate** | **$42.50 / hr (Burnout)** | **$124 / hr (Sustainable)** |

---

## Quick Start (Zero-Dependency CLI)

Run directly with Node.js (no `npm install` needed):

```bash
git clone https://github.com/seti312/ratecraft-freelance-pricing-2027.git
cd ratecraft-freelance-pricing-2027

# Default ($85k net, 28% tax, 65% billable utilization)
node bin/ratecraft.js

# Custom EU / EUR consultant example
node bin/ratecraft.js --net 95000 --overhead 700 --tax 30 --utilization 60 --project-hours 50 --currency €

# Custom Serbia Pausal example
node bin/ratecraft.js --net 4200000 --overhead 45000 --tax 12 --currency RSD
```

---

## Free Specialized Web Calculators (Browser-Private, Zero Signup)

- [Freelance Web Developer Rate Calculator (2027)](https://ratecraft-2027.cloud.run/freelance-web-developer-rate-calculator)
- [Freelance Graphic & UI Designer Rate Calculator (2027)](https://ratecraft-2027.cloud.run/freelance-graphic-designer-rate-calculator)
- [Freelance Copywriter Pricing Calculator (2027)](https://ratecraft-2027.cloud.run/freelance-copywriter-rate-calculator)
- [Independent Consultant Day Rate Calculator (2027)](https://ratecraft-2027.cloud.run/freelance-consultant-rate-calculator)
- [Freelance Video Editor Rate Calculator (2027)](https://ratecraft-2027.cloud.run/freelance-video-editor-rate-calculator)
- [2027 Freelance Rate-Increase Email Generator](https://ratecraft-2027.cloud.run/freelance-rate-increase-email-template-2027)
- [3-Tier Freelance Proposal Pricing Calculator](https://ratecraft-2027.cloud.run/3-tier-freelance-proposal-calculator)
- [Kalkulator satnice za frilensere i paušalce (Srbija 2027)](https://ratecraft-2027.cloud.run/kalkulator-satnice-frilenseri-srbija-pausal)

---

## Free Copy-Paste 2027 Rate-Increase Email Script

```text
Subject: 2027 schedule & updated rates (effective February 1)

Hi [Client Name],

It has been great partnering on [Specific Project / Result] this year. As I finalize my 2027
client calendar, I am updating my standard rate to [New Rate] effective February 1, 2027 to
reflect expanded capabilities and dedicated turnaround windows.

Because you have been a valued partner, all work booked before February 1 stays at our 2026
rate — and if you'd like to reserve a monthly Q1 retainer, I can lock in a loyalty rate of
[Loyalty Rate] through March 31.

Let me know how Q1 looks on your side so I can reserve your slots.

Best,
[Your Name]
```

---

## Optional Offline Bundle: The 2027 Freelance Profit & Client Kit

The web calculator and this CLI are **100% free and MIT-licensed**. If you want a complete offline operating system for 2027, the optional downloadable kit includes:

- **3-Tab Financial OS (`.xlsx`)** — linked Rate Engine, 2027 Monthly Cashflow & Quarterly Tax Tracker with charts, and Weighted Client Pipeline (Excel & Google Sheets)
- **6-Chapter Rate-Raise & Scope-Guard Playbook (`.pdf`)**
- **Client Closing Templates Pack** — 3-Tier Proposal, Statement of Work, Discovery Scorecard, Editable Printable HTML Invoice, and 12 Word-for-Word Email Scripts

👉 [View the 2027 Freelance Profit & Client Kit ($19 Early-2027 Launch)](https://ratecraftco.gumroad.com/l/ratecraft-2027) · [Download Free 2-Page Sample PDF](https://ratecraft-2027.cloud.run/downloads/RateCraft_2027_Free_Sample.pdf)

---

## License

MIT — see [LICENSE](LICENSE).
