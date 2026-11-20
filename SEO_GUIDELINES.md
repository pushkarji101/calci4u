# SEO Guidelines & Architecture for Calci4U (calci4u.com)

**Tagline:** Calculate Anything. Made Simple.  
**Domain:** `https://calci4u.com`  
**Standard:** WCAG 2.2 AA | Core Web Vitals (LCP < 1.2s, INP < 100ms, CLS 0.00)

---

## 1. URL Architecture & Taxonomy

Calci4U enforces clean, human-readable, lowercase, trailing-slash URLs for consistent indexing:

| Page Surface | URL Pattern | Example |
| :--- | :--- | :--- |
| **Homepage** | `/` | `https://calci4u.com/` |
| **All Tools Directory** | `/calculators/` | `https://calci4u.com/calculators/` |
| **Category Landing Page** | `/categories/[category]/` | `https://calci4u.com/categories/finance/` |
| **Dedicated Calculator Tool** | `/calculators/[slug]/` | `https://calci4u.com/calculators/emi-calculator/` |

---

## 2. Meta Tagging & Social Sharing Formula

### Individual Calculator Pages
- **Title Tag (50–60 characters)**:
  `[Calculator Name] Online – Calculate Instantly | Calci4U`  
  *Example:* `EMI Calculator Online – Calculate Instantly | Calci4U`
- **Meta Description (140–155 characters)**:
  `[Short Description] Includes step-by-step formula, concrete example calculation, and frequently asked questions.`
- **Canonical Link**:
  `<link rel="canonical" href={`https://calci4u.com${canonicalPath}`} />`
- **OpenGraph & Twitter Cards**:
  - `og:type`: `website`
  - `og:site_name`: `Calci4U`
  - `twitter:card`: `summary_large_image`

---

## 3. Structured Data (JSON-LD) Implementations

### A. WebApplication (Every Individual Calculator)
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "EMI Calculator - Calci4U",
  "operatingSystem": "All",
  "applicationCategory": "FinanceApplication",
  "url": "https://calci4u.com/calculators/emi-calculator/",
  "description": "Calculate equated monthly installments (EMI), total interest, and amortization schedule for loans.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
```

### B. BreadcrumbList (All Subpages)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://calci4u.com/" },
    { "@type": "ListItem", "position": 2, "name": "Finance", "item": "https://calci4u.com/categories/finance/" },
    { "@type": "ListItem", "position": 3, "name": "EMI Calculator", "item": "https://calci4u.com/calculators/emi-calculator/" }
  ]
}
```

### C. FAQPage (All Pages with FAQ component)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is an EMI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An Equated Monthly Installment (EMI) is a fixed payment amount made by a borrower to a lender each calendar month."
      }
    }
  ]
}
```

---

## 4. Heading & Content Hierarchy (On-Page SEO)

1. **Strict Single `<h1>`**:
   - Matches primary user search intent directly.
2. **Standardized `<h2>` Headings**:
   - `Input Parameters` (Interactive accessible form)
   - `Calculation Result` (Live `<output>` container)
   - `Formula Used for Calculation` (Transparent mathematical equation)
   - `Concrete Example Calculation` (Numerical walkthrough)
   - `Important Information & Limitations` (Boundary and edge case criteria)
   - `Frequently Asked Questions` (Accordion with schema markup)
   - `Related Calculators` (High-relevance internal linking grid)

---

## 5. Scalability Strategy (100–500+ Calculators)

The system is architected for zero-friction expansion:
1. **Declarative Calculator Registry** (`src/data/calculators.ts`): Adding a new calculator requires only adding a typed JSON object specifying its inputs, formula, example, limitations, FAQs, and category ID.
2. **Pure Calculation Engine** (`src/utils/calculations/`): Separate domain modules (`finance.ts`, `health.ts`, `math.ts`, etc.) contain pure TypeScript functions with zero UI dependencies, allowing 100% unit test coverage.
3. **Single Dynamic SSG Route** (`src/pages/calculators/[slug].astro`): Generates dedicated, indexable, pre-rendered static HTML pages automatically at build time.
