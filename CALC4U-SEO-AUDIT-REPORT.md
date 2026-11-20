# Calci4U — Phase 1 SEO & Tool Inventory Audit Report

**Project:** calci4u (Astro static site, `calci4u/`)  
**Domain:** https://calci4u.com  
**Audited by:** Kilo — Senior Technical SEO Engineer  
**Date:** 2026-11-17  
**Phase:** 1 of 3 (Audit & Comparison ONLY — no code modified)

---

## Executive Summary

- **48 calculators** registered across **8 categories**.
- All 48 are fully implemented (inputs, formula, example, limitations, FAQs, related slugs) and wired to the shared `executeCalculator` engine.
- Navigation/Header/Footer link to several calculators that **do not exist** in the registry (dangling internal links).
- Two calculators are near-duplicates (`date-difference-calculator` vs `days-between-dates-calculator`).
- The execution engine merges `gst-calculator` and `vat-calculator` into one case, but `vat-calculator` is not registered — inconsistent.
- Strong technical SEO foundation already in place (canonical URLs, JSON-LD WebApplication/FAQPage/CollectionPage, sitemap, trailing-slash URLs, WCAG 2.2 AA target).

---

## A. Existing Calculators Found (48 total)

### Finance & Money (11)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| emi-calculator | EMI Calculator | ✓ | ✓ | |
| loan-calculator | Loan Calculator | ✓ | | |
| compound-interest-calculator | Compound Interest Calculator | ✓ | ✓ | |
| simple-interest-calculator | Simple Interest Calculator | | | ✓ |
| mortgage-calculator | Mortgage Calculator | | ✓ | |
| salary-calculator | Salary Calculator | | | ✓ |
| investment-calculator | Investment Calculator | ✓ | | |
| income-tax-calculator | Income Tax Calculator | | | |
| sip-calculator | SIP Calculator | | | |
| fd-calculator | FD Calculator | | | |
| rd-calculator | RD Calculator | | | |

### Age & Date (5)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| age-calculator | Age Calculator | ✓ | ✓ | |
| date-difference-calculator | Date Difference Calculator | ✓ | | |
| days-between-dates-calculator | Days Between Dates Calculator | | | |
| working-days-calculator | Working Days Calculator | | | ✓ |
| age-difference-calculator | Age Difference Calculator | | | |

### Health & Fitness (5)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| bmi-calculator | BMI Calculator | ✓ | ✓ | |
| bmr-calculator | BMR Calculator | ✓ | | |
| calorie-calculator | Calorie Calculator | | ✓ | |
| ideal-weight-calculator | Ideal Weight Calculator | | | |
| water-intake-calculator | Water Intake Calculator | | | ✓ |

### Mathematics (6)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| percentage-calculator | Percentage Calculator | ✓ | ✓ | |
| average-calculator | Average Calculator | | | |
| ratio-calculator | Ratio Calculator | | | |
| square-root-calculator | Square Root Calculator | | | |
| percentage-increase-calculator | Percentage Increase Calculator | | | |
| fraction-calculator | Fraction Calculator | | | |

### Business (5)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| profit-margin-calculator | Profit Margin Calculator | ✓ | ✓ | |
| gst-calculator | GST Calculator | ✓ | | |
| roi-calculator | ROI Calculator | | | |
| break-even-calculator | Break-Even Calculator | | | ✓ |
| discount-calculator | Discount Calculator | ✓ | | |

### Education (5)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| marks-percentage-calculator | Marks Percentage Calculator | ✓ | ✓ | |
| cgpa-calculator | CGPA Calculator | ✓ | | |
| exam-score-calculator | Exam Score Calculator | | | ✓ |
| gpa-calculator | GPA Calculator | | | |
| cgpa-to-percentage-calculator | CGPA to Percentage Calculator | | | |

### Conversions (4)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| length-converter | Length Converter | ✓ | | |
| weight-converter | Weight Converter | ✓ | | |
| temperature-converter | Temperature Converter | | | |
| data-storage-converter | Data Storage Converter | | | ✓ |

### Everyday Life (7)
| Slug | Title | Popular | Recommended | Recently Added |
|------|-------|---------|-------------|----------------|
| tip-calculator | Tip Calculator | ✓ | ✓ | |
| split-bill-calculator | Split Bill Calculator | | | |
| fuel-cost-calculator | Fuel Cost Calculator | ✓ | | |
| electricity-bill-calculator | Electricity Bill Calculator | | | ✓ |
| time-calculator | Time Calculator | | | |
| hours-calculator | Hours Calculator | | | |
| fuel-mileage-calculator | Fuel Mileage Calculator | | | |

**Category pages:** 8 (`/categories/{slug}/`)  
**Calculator detail pages:** 48 (`/calculators/{slug}/`)  
**Other pages:** Home, All Calculators directory, Sitemap, 3 support pages, 3 legal pages.

---

## B. Target Calculators Already Available

Mapped against your target keyword list:

| Target Keyword | Status | Existing Slug | Notes |
|----------------|--------|---------------|-------|
| Calculator (generic) | Partial | `/calculators/` | Directory page, no dedicated "Calculator" tool |
| Percentage Calculator | ✓ Available | percentage-calculator | |
| Scientific Calculator | ✗ Missing | — | |
| Statistics Calculator | ✗ Missing | — | |
| Graphing Calculator | ✗ Missing | — | |
| LCM Calculator | ✗ Missing | — | |
| Tip Calculator | ✓ Available | tip-calculator | |
| Mortgage Calculator | ✓ Available | mortgage-calculator | |
| Compound Interest Calculator | ✓ Available | compound-interest-calculator | |
| Retirement Calculator | ✗ Missing | — | |
| Loan Calculator | ✓ Available | loan-calculator | |
| Tax Calculator | ✓ Available | income-tax-calculator | India-specific (FY 2024-25/25-26) |
| Auto Loan Calculator | ✗ Missing | — | |
| Car Loan Calculator | ✗ Missing | — | |
| Money Calculator | ✗ Missing | — | Vague intent |
| Futures Leverage Calculator | ✗ Missing | — | |
| BTC Leverage Calculator | ✗ Missing | — | |
| Trading Leverage Calculator | ✗ Missing | — | |
| Mechanical Leverage Calculator | ✗ Missing | — | |
| Degree of Operating Leverage Calculator | ✗ Missing | — | |
| BMI Calculator | ✓ Available | bmi-calculator | |
| Calorie Calculator | ✓ Available | calorie-calculator | |
| Gestational Age Calculator | ✗ Missing | — | |
| Grade Calculator | Partial | exam-score-calculator | Functionally similar but different slug/intent |
| GPA Calculator | ✓ Available | gpa-calculator | |
| Age Calculator | ✓ Available | age-calculator | |
| Age Calculator by Date of Birth | ✓ Available | age-calculator | Uses DOB input |
| Chronological Age Calculator | ✓ Available | age-calculator | |
| Age Calculator of India | ✗ Missing | — | |
| Child Age Calculator | ✗ Missing | — | |
| Baby Age Calculator | ✗ Missing | — | |
| Dog Age Calculator | ✗ Missing | — | |
| Age Difference Calculator | ✓ Available | age-difference-calculator | |
| Retirement Age Calculator | ✗ Missing | — | |
| Age Calculator by Year | ✗ Missing | — | |
| Age Calculator on Date | ✗ Missing | — | |
| Age Calculator on Birthday | ✗ Missing | — | |

**Available: 13 of 40 target keywords directly** (~33% coverage).

---

## C. Missing Calculators (not present in registry)

### Finance (high commercial intent)
1. Retirement Calculator
2. Auto Loan Calculator
3. Car Loan Calculator
4. Futures Leverage Calculator
5. BTC Leverage Calculator
6. Trading Leverage Calculator
7. Mechanical Leverage Calculator
8. Degree of Operating Leverage Calculator

### Health
9. Gestational Age Calculator

### Education
10. Grade Calculator (dedicated; exam-score-calculator covers similar intent)

### Age (long-tail cluster)
11. Age Calculator of India
12. Child Age Calculator
13. Baby Age Calculator
14. Dog Age Calculator
15. Retirement Age Calculator
16. Age Calculator by Year
17. Age Calculator on Date
18. Age Calculator on Birthday

### General / Math
19. Scientific Calculator
20. Statistics Calculator
21. Graphing Calculator
22. LCM Calculator

### Other
23. Money Calculator (ambiguous — deprioritize)

**23 missing target calculators.**

---

## D. Incomplete or Duplicate Calculators

### 1. Near-duplicate: `date-difference-calculator` vs `days-between-dates-calculator`
Both compute days between two dates. `date-difference-calculator` (popular) and `days-between-dates-calculator` share the same `executeCalculator` case (`calculateDaysBetweenDates`). This is keyword cannibalization risk — two indexable pages targeting the same "days between dates" intent.

### 2. `gst-calculator` / `vat-calculator` inconsistency
The execution engine merges them into one case (`case 'gst-calculator': case 'vat-calculator':`), but `vat-calculator` is **not registered** in `calculators.ts`. The homepage article links to `/calculators/vat-calculator/`, which would hit the `default` case (returns "0"). Broken/dead experience.

### 3. Dangling internal links to non-existent calculators (homepage long-form article, `src/pages/index.astro`)
The following slugs are linked but **do not exist** in the registry:
- `savings-calculator` (finance section)
- `tax-calculator` (finance section — slug mismatch; `income-tax-calculator` exists)
- `body-fat-calculator` (health section)
- `birthday-calculator` (age section)
- `probability-calculator` (math section)
- `vat-calculator` (business section — not registered)
- `markup-calculator` (business section — not registered)

These create 404/soft-404 experiences and waste crawl budget.

### 4. Navigation links to pages that don't exist
`src/data/site.ts` `primaryNav` links to `/about` and `/contact`, but no `/about` or `/contact` pages exist (only `/support/contact-us/`). Footer legal links use `/legal/...` while `site.ts` `legalNav` uses `/privacy`, `/terms`, `/disclaimer` — inconsistent URL patterns.

### 5. Completeness
All 48 registered calculators are functionally complete (formula, example, limitations, FAQs, related slugs present). No incomplete tools among registered entries.

---

## E. Recommended New Calculators — Ranked by SEO Opportunity

Ranking factors: **Search demand** (monthly search volume potential), **Keyword competition** (lower = easier), **Search intent** (transactional/utility = high conversion), **Development complexity** (lower = faster ship), **SEO opportunity** (composite).

### Tier 1 — High demand, moderate competition, low complexity (build first)

| # | Calculator | Category | Demand | Competition | Intent | Complexity | SEO Opportunity | Rationale |
|---|------------|----------|--------|-------------|--------|------------|-----------------|-----------|
| 1 | Retirement Calculator | Finance | High | Medium | High (retirement planning) | Low | Very High | Huge commercial intent; compounds well with existing finance tools |
| 2 | Grade Calculator | Education | High | Medium | High (students) | Low | High | Direct target keyword; pairs with marks-percentage/cgpa |
| 3 | Scientific Calculator | General | Very High | High | Medium | Medium | High | Head term "scientific calculator"; high volume but competitive |
| 4 | Statistics Calculator | General | High | Medium-High | Medium | Medium | Medium | Natural extension of average/percentage tools |
| 5 | Gestational Age Calculator | Health | Medium | Low | High (pregnancy) | Low | High | Underserved health niche; low competition |
| 6 | Age Calculator of India | Age | Medium | Low | High (local intent) | Low | High | Geo-specific long-tail; easy win for .in-ish local queries |
| 7 | Dog Age Calculator | Age | Medium | Low | Medium | Low | Medium | Viral/shareable pet niche; low competition |
| 8 | Baby Age Calculator | Age | Medium | Low | High (parents) | Low | Medium | Parenting long-tail cluster |
| 9 | Child Age Calculator | Age | Medium | Low | High (parents) | Low | Medium | Parenting long-tail cluster |

### Tier 2 — Moderate demand, build after Tier 1

| # | Calculator | Category | Demand | Competition | Intent | Complexity | SEO Opportunity |
|---|------------|----------|--------|-------------|--------|------------|-----------------|
| 10 | Auto Loan Calculator | Finance | Medium-High | High | High | Low | High |
| 11 | Car Loan Calculator | Finance | Medium-High | High | High | Low | High | Near-duplicate of auto loan; consider one tool with vehicle-type toggle |
| 12 | Retirement Age Calculator | Age | Medium | Medium | High | Low | Medium |
| 13 | LCM Calculator | Mathematics | Medium | Low | Low (students) | Low | Low-Medium |
| 14 | Age Calculator by Year | Age | Low-Medium | Low | Medium | Low | Low |
| 15 | Age Calculator on Date | Age | Low-Medium | Low | Medium | Low | Low |
| 16 | Age Calculator on Birthday | Age | Low-Medium | Low | Medium | Low | Low |

### Tier 3 — Lower priority / ambiguous

| # | Calculator | Category | Notes |
|---|------------|----------|-------|
| 17 | Graphing Calculator | General | High complexity (canvas rendering); low immediate SEO value |
| 18 | Futures Leverage Calculator | Finance | Niche crypto/trading; reputational/risk considerations |
| 19 | BTC Leverage Calculator | Finance | Niche crypto; volatile intent |
| 20 | Trading Leverage Calculator | Finance | Niche trading |
| 21 | Mechanical Leverage Calculator | General | Very niche engineering |
| 22 | Degree of Operating Leverage Calculator | Finance | Very niche accounting |
| 23 | Money Calculator | General | Ambiguous intent — deprioritize |

**Note:** Auto Loan and Car Loan are near-duplicate intents. Recommend building **one** "Auto/Car Loan Calculator" with a vehicle-type selector rather than two separate pages, to avoid cannibalization.

---

## F. Recommended Website Category Structure

Current structure is sound (8 categories). Recommended evolution to support the new tools without creating thin/duplicate category pages:

### Proposed category taxonomy (keep existing 8, refine)

1. **Finance & Money Calculators** (`/categories/finance/`)
   - Existing: EMI, Loan, Mortgage, Compound Interest, Simple Interest, Salary, Investment, SIP, FD, RD, Income Tax
   - **Add:** Retirement Calculator, Auto/Car Loan Calculator
   - *SEO focus:* "finance calculator", "emi calculator", "mortgage calculator", "retirement calculator"

2. **Age & Date Calculators** (`/categories/age-date/`)
   - Existing: Age, Date Difference, Days Between Dates, Working Days, Age Difference
   - **Add:** Age Calculator of India, Child Age Calculator, Baby Age Calculator, Dog Age Calculator, Retirement Age Calculator, Age Calculator by Year, Age Calculator on Date, Age Calculator on Birthday, Gestational Age Calculator (could also live in Health)
   - *SEO focus:* "age calculator", "chronological age calculator", "date difference calculator"

3. **Health & Fitness Calculators** (`/categories/health-fitness/`)
   - Existing: BMI, BMR, Calorie, Ideal Weight, Water Intake
   - **Add:** Gestational Age Calculator
   - *SEO focus:* "bmi calculator", "calorie calculator", "gestational age calculator"

4. **Mathematics Calculators** (`/categories/mathematics/`)
   - Existing: Percentage, Average, Ratio, Square Root, Percentage Increase, Fraction
   - **Add:** Scientific Calculator, Statistics Calculator, LCM Calculator
   - *SEO focus:* "percentage calculator", "scientific calculator", "math calculator online"

5. **Business Calculators** (`/categories/business/`)
   - Existing: Profit Margin, GST, ROI, Break-Even, Discount
   - *SEO focus:* "profit margin calculator", "roi calculator", "gst calculator"

6. **Education Calculators** (`/categories/education/`)
   - Existing: Marks Percentage, CGPA, Exam Score, GPA, CGPA to Percentage
   - **Add:** Grade Calculator
   - *SEO focus:* "gpa calculator", "cgpa calculator", "marks percentage calculator", "grade calculator"

7. **Conversion Calculators** (`/categories/conversions/`)
   - Existing: Length, Weight, Temperature, Data Storage
   - *SEO focus:* "unit converter", "length converter"

8. **Everyday Life Calculators** (`/categories/everyday-life/`)
   - Existing: Tip, Split Bill, Fuel Cost, Electricity Bill, Time, Hours, Fuel Mileage
   - *SEO focus:* "tip calculator", "fuel cost calculator"

### Structural recommendations
- **Merge near-duplicates:** Consolidate `date-difference-calculator` and `days-between-dates-calculator` into one canonical "Date Difference Calculator" page; 301-redirect the other to preserve link equity.
- **Register missing slugs:** Register `vat-calculator` (or remove the engine case + homepage link) and `markup-calculator` to fix dangling links.
- **Fix navigation:** Create `/about` and `/contact` pages (or point nav to existing `/support/...` URLs); align `legalNav` URLs with actual `/legal/...` paths.
- **Fix homepage article:** Update dangling links to point to existing slugs (`income-tax-calculator`, etc.) or to the new calculators once built.
- **Avoid thin category pages:** Only create a category page when it has ≥3 calculators; otherwise, the "Additional calculators being curated" placeholder creates thin content.
- **URL pattern:** Keep `/calculators/{slug}/` and `/categories/{slug}/` trailing-slash pattern (already SEO-friendly).

---

## Phase 1 Conclusion

The platform has a solid technical SEO foundation and 48 fully functional calculators. Coverage of your 40-keyword target list is ~33%. The highest-impact immediate actions are **Retirement Calculator** and **Grade Calculator** (Tier 1), plus fixing the **dangling links** and **near-duplicate date calculators** before any new build. No existing functionality was modified during this audit.

**Next step (Phase 2):** Begin implementation of Tier-1 calculators and structural fixes.
