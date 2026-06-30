# SIA Opportunity Intelligence Engine — Scoring Rules

**Owner:** MSC SIA Practice (Global Lead: Nishant Kumar)
**Version:** 2.0 — calibrated against SIA Capability Statement + Innovation Funding Landscape (2023–2026)
**Last edited:** _set on edit_
**Purpose:** Governs how a funding opportunity is judged APPROVE / CONDITIONAL / DISAPPROVE.
**How to edit:** Change numbers, weights, or lists below. The website reads this file — edit here, re-upload, and the engine updates. Do not change the section headings (the site looks for them).

---

## PART A — HARD GATES (pass/fail)

> If an opportunity fails ANY gate, the verdict is **DISAPPROVE** immediately. No scoring is done. Show the user the failed gate as the reason.

### Gate 1 — FCRA
- **Rule:** MSC does NOT take projects requiring Indian FCRA (Foreign Contribution Regulation Act) registration to receive the funds.
- **Fail:** The opportunity requires the recipient to hold a valid FCRA registration to receive foreign-contribution funding (typical for foreign grants paid to an India-based non-profit).
- **If unclear:** Flag "FCRA status uncertain — verify" → CONDITIONAL, not auto-reject.
- **Note:** MSC is a for-profit consulting firm. Opportunities that require the lead applicant to be a registered non-profit/NGO are also a flag here.

### Gate 2 — Minimum deal size
- **Floor:** **USD 50,000.**
- **Fail:** Total contract / grant value below USD 50,000.
- **If unclear:** No value stated → flag "Value not stated — confirm" → CONDITIONAL.
- **Context for scoring (not a gate):** SIA's real programs run program-level (Financial Inclusion Lab catalysed US$250m+ follow-on; DHIA US$50m; FSD 3iF US$25–30m). Per-venture grants in this space cluster at US$100k–US$250k. Treat sub-US$250k single-venture grants as small (score note), US$1m+ programmatic mandates as strong.

### Gate 3 — Geography presence
- **Rule:** MSC must be able to mobilize. Pass only if the primary delivery country is an MSC office country OR a past-delivery country.
- **Fail:** Primary country is NEITHER.

**MSC office countries (strongest pass):**
India (Lucknow HQ, New Delhi, Patna, Hyderabad), Bangladesh (Dhaka), Indonesia (Jakarta), Kenya (Nairobi, Africa HQ), Uganda (Kampala), Singapore, Senegal (Dakar), United Kingdom (Tewkesbury) — plus Philippines and Vietnam per company listings.

**Past-delivery regions (pass):** SIA/MSC has delivered across South Asia, Southeast Asia, the Pacific, East Africa, and West Africa, with project experience in Central Asia, MENA, and Latin America — ~68–70 countries total. Named SIA project geographies include India, Bangladesh, and Côte d'Ivoire (WAEMU), plus pan-Africa hackathons. WAEMU / Francophone West Africa counts as past-delivery.
- _Editor note: if MSC has genuinely delivered in a country, it passes. Only gate out countries with no office AND no credible past delivery._

---

## PART B — SCORED CRITERIA (run only if all gates pass)

> Each criterion 0–5. Multiply by weight. Sum = weighted total out of 100.
> Criteria 1 and 2 are the heavyweights (SIA decision).

### Criterion 1 — SIA theme alignment — WEIGHT 28
Maps to SIA's two work streams and named instruments.
- **5** — Squarely an SIA instrument: institutional innovation lab, accelerator, challenge fund, hackathon, fintech/investment bureau, centre of excellence, or market-creation platform turning a challenge into investable opportunity.
- **3** — Adjacent: ecosystem/landscaping research, investment readiness/TA to startups, blended-finance design.
- **1** — Tangential: generic advisory with an innovation label.
- **0** — No innovation-ecosystem angle.

### Criterion 2 — MSC sector fit — WEIGHT 28
Core verticals (from deck + landscape):
inclusive finance / fintech, digital agriculture, DPI / digital ID, MSME / enterprise, climate, health, plus cross-cutting AI-for-development and gender / women's inclusion.
- **5** — Core vertical + a sub-sector MSC has proven (digital payments & rails, MSME credit, agri-advisory, digital ID, G2P, financial health, women's financial inclusion, climate adaptation, digital health).
- **3** — Core vertical, newer sub-sector for MSC.
- **1** — Edge of MSC's sectors.
- **0** — Outside all MSC sectors.

### Criterion 3 — Funder relationship strength — WEIGHT 22
Three tiers from the funder master list.
- **5 — Known to SIA:** Gates, MetLife, J.P. Morgan, Dell, Omidyar, World Bank/IFC, UNCDF, ADB, FCDO, Sida, GIZ.
- **3 — Mapped net-new (warm / addressable):** IDRC, Mastercard Foundation, Mastercard Center for Inclusive Growth, GSMA, PJMF, Co-Develop, AFD/Proparco, FSD Africa, Rockefeller, Wellcome, Global Fund, GCA, Adaptation Fund, AfDB, IFAD, Grand Challenges Canada, Visa Foundation, Flourish, GFTN, and others in the master list.
- **1 — Unknown funder**, no relationship and not in the master list.
- **0 — Funder is actually a competitor/peer** (see Criterion 4 list) rather than a funder.

### Criterion 4 — Competitive positioning & white-space — WEIGHT 22
Two sub-signals, judged together.
**(a) White-space (from sub-sector × funder matrix):**
- Crowded (lower): climate adaptation/resilience, digital payments & rails, AI-for-development, climate-smart agriculture, ecosystem/landscaping research.
- White-space (higher): insurtech / inclusive insurance, decarbonisation/mitigation, frontline-worker tools, data exchange/consent, embedded/gig finance, G2P/digital govt services.
**(b) Competitive set (from peer map):** SIA's distinct edge = advisory + institutional labs + market-creation, *deep MSC sector roots, no downstream capital*. Closest peers: BFA Global/Catalyst Fund and Dalberg (also Genesis, GSMA, Village Capital, TechnoServe).
- **5** — White-space sub-sector AND SIA has a clear edge (institutional/government anchor, MSC sector incumbency, consortium others lack).
- **3** — Crowded sub-sector but SIA has a differentiator; OR white-space but competitive field.
- **1** — Crowded sub-sector, strong peers (BFA/Dalberg/Genesis) better positioned, no SIA edge.
- **0** — Mandate needs downstream capital deployment (a fund/VC vehicle) that SIA does not do.

---

## PART C — VERDICT BANDS

| Band | Score | Verdict | Meaning |
|------|-------|---------|---------|
| 🟢 | **70–100** | **APPROVE** | Strong fit. Recommend pursuing. |
| 🟡 | **45–69** | **CONDITIONAL** | Pursue only if a named gap is closed (partner, funder intro, scope tweak, consortium lead). State the condition. |
| 🔴 | **0–44** | **DISAPPROVE** | Weak fit. Recommend passing. |

> Any hard-gate failure overrides this table → automatic DISAPPROVE.

---

## PART D — OUTPUT FORMAT (what the engine returns)

1. **Verdict** — APPROVE / CONDITIONAL / DISAPPROVE (with colour band)
2. **Gate results** — Gate 1/2/3 each: PASS / FAIL / FLAG, one line each
3. **Score table** — each criterion: 0–5, weighted points, one-line reason
4. **Weighted total** — /100
5. **The "why"** — 2–3 plain-language sentences
6. **If CONDITIONAL** — the exact condition to close
7. **White-space & competition note** — one line: crowded vs white-space, and which peer (BFA/Dalberg/etc.) SIA would be up against
8. **Human checkpoint** — "Decision aid only. A SIA lead must sign off before this informs a bid decision."
