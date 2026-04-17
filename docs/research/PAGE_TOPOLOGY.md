# Attentive.com Homepage — Page Topology

## Global Layout
- **Top Banner** (fixed): Black bar with "Everything you need to plan, build, and execute marketing in 2026" + "Explore toolkit" CTA + close X
- **Header/Navbar** (sticky, h:72px): Logo left, nav center (Why Attentive, Products, Customers, Solutions, Resources, Pricing), right: search, Sign in, "Get a demo" yellow button
- **Main** (`<main class="u-main">`): 9 sections
- **Footer** (`footer.footer__attentive`, h:~693px): 4-column layout + social links

## Sections (top to bottom)

### 1. Hero Section (`section.home-hero`, top:52, h:1091)
- **Interaction model**: Auto-playing carousel (right side)
- Left side: "NEW" badge (yellow pill) + "See our agentic AI in action →" link
- H1 (Ginto Nord, 65px): Rotates between "Your data. Their journey. Real results." / "Be the brand they love" / "The right message at the right moment" / "Marketing made personal"
- Subtitle (Maison Neue, 20px): "Deliver 1:1 experiences across SMS, RCS, and email..."
- Email input + "Get a demo" yellow button
- Right side: Image carousel with brand examples (Little Sleepies, UGG, FRYE) with phone mockups showing SMS/email, stats overlay (e.g., "46% Lift in revenue", "576% Campaign revenue growth")
- 3 dots indicators at bottom of carousel
- **Background**: Beige `rgb(249, 247, 240)` / `#f9f7f0`

### 2. Logo Bar (within hero section bottom area)
- "Trusted by the world's most innovative companies"
- 2 rows of logos: Crate&Barrel, Crocs, UGG, Dyson, FRYE, H&M, Neiman Marcus, SixFlags, Nespresso, Reebok, Marley Lilly, Samsung, Wayfair, CB2
- Beige background matching hero

### 3. Personalized Messages (`section.home-white`, top:1143, h:1501)
- **Background**: White `#ffffff`
- H2: "Personalized messages at scale"
- 3 product cards side by side:
  - **SMS and RCS**: Phone mockup with concert image + SMS preview. Links: "Explore SMS →", "Explore RCS →"
  - **Email**: Phone/tablet with prism burger email preview. Links: "Explore Email →"
  - **List growth**: Popup showing "SPIN TO WIN" from avia air. Links: "Explore list growth →"
- Below: "Explore Attentive AI™" button
- Large illustration: Data flow visualization with woman's face center, showing data points (phone number, email, browse history, username) flowing in/out. "Integrate | Personalize | Deliver" labels at bottom

### 4. Measurable Success (`section.home-third`, top:2644, h:416)
- **Background**: Beige `#f9f7f0`, rounded corners (20px)
- H2: "Measurable success with Attentive"
- "Calculate your potential growth" link/button
- 3 big stats: "↑ 2X+ higher list growth" | "↑ 2X+ higher ROI" | "↑ 20% higher CVR"
- Stats use Ginto Nord font, very large

### 5. AI Features (`section.home-white`, top:3060, h:942)
- **Background**: White
- H2: "Create and send top-performing campaigns in a fraction of the time"
- "Explore Attentive AI™" buttons
- 3 feature cards with UI mockups:
  - **Achieve true personalization** - Brand Voice AI settings UI - "117% more purchases"
  - **Drive more conversions** - AI Copy Assistant UI - "20-30% subscriber growth"  
  - **Reach high-intent subscribers** - Send optimization UI - "50% revenue increase"
- Below each card: title + description + label

### 6. Why Attentive (`section.home-why`, top:4002, h:773)
- **Background**: Beige
- Left side: 4 feature blocks stacked:
  - "Compliance" - "Run your program with tools designed to protect you from potential risk"
  - "Unmatched deliverability" - "Send messages knowing they'll be delivered, even during peak periods"
  - "Best-in-class support" - "Build and scale your program with specialized guidance and hands-on expertise"
  - "Data-driven decisions" - "Track trends over time with snapshot visualizations and advanced reports"
- Right side: Image carousel with arrows, showing "VERIFIED COMPLIANT" badge image

### 7. Integrations (`section.home-integrations`, top:4775, h:365)
- **Background**: Beige
- H2: "100+ integrations"
- Description + "Explore integrations" button
- Right side: 4 categories with icon grids:
  - E-Commerce (Shopify, BigCommerce, Salesforce)
  - Customer Service (Zendesk, etc.)
  - Loyalty (various)
  - Data (various)

### 8. Customer Stories (`section.home-white`, top:5141, h:970)
- **Background**: White
- H2: "Brands delivering real results"
- "Explore customer stories" button
- Case study card: Retail tag, bedroom image, "515X all-time ROI for journey messages", long testimonial quote, Cozy Earth email mockup

### 9. Resources/Blog (`section.home-resources`, top:6111, h:620)
- 3 blog/resource cards with colorful illustrations:
  - "2026 State of Loyalty & Retention" (TRENDS & INSIGHTS tag, green bg)
  - "6 Omnichannel Marketing Examples" (BLOG POST tag, orange bg)  
  - "Everything Marketers Need to Know..." (BLOG POST tag, blue bg)
- Arrow navigation

### 10. CTA Section (`section.home-cta`)
- **Background**: Yellow `#fff382`
- H2: "Ready to take personalization to the next level?"
- "Get a demo" black button
- Rounded corners

### 11. Rating Bar
- "4.7 rating based on reviews across" + G2 + Capterra logos

### 12. Footer
- Dark/black background
- 4 main columns: Company, Products, Resources, Newsletter signup
- Social links: LinkedIn, Instagram, X, Facebook, YouTube
- "© 2026 Attentive Mobile Inc."

## Design Tokens Summary
- **Primary font (headings H1)**: Ginto Nord, 400 weight
- **Secondary font (headings H2+, body bold)**: Maison Neue Extended, 600 weight  
- **Body font**: Maison Neue, 400 weight, 20px/30px
- **Text color**: `#1a1e22` (rgb(26, 30, 34))
- **Background beige**: `#f9f7f0` (rgb(249, 247, 240))
- **Background warm**: `#f2eee0` (rgb(242, 238, 224))
- **Accent yellow**: `#fff382` (rgb(255, 243, 130))
- **Black**: `#000000`
- **White**: `#ffffff`
- **Border light**: `rgba(26, 30, 34, 0.15)`
