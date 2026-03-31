# BlastTax — Complete Wireframe Specification
**Version 5.0 "Precision Trust"**
**136 Screens | Last Updated: March 2026**

---

## Table of Contents
1. App Launch (6 screens)
2. Onboarding (11 screens)
3. Dashboard & Core (5 screens)
4. Account & Billing (20 screens)
5. Tax Filing (12 screens)
6. Resolution Analysis (18 screens)
7. Results & Strategy (8 screens)
8. Form Preparation (10 screens)
9. Case Management (3 screens)
10. Expert & Handoff (12 screens)
11. Penalty & Relief (10 screens)
12. Advanced Relief (5 screens)
13. Edge Cases (6 screens)
14. Tools & Data (3 screens)
15. Post-Submission (7 screens)

---

## Design System Overview

- **Fonts:** DM Sans (headings) + Geist (body)
- **Primary Color:** Deep Navy #0A1628
- **CTA Color:** Emerald Green #00A651
- **Accent Color:** Signal Red #E63946
- **Info Blue:** #2563EB
- **Violet:** #7C3AED
- **Teal:** #0D9488
- **Surfaces:** White #FFFFFF, Alt #F8FAFC
- **Borders:** #F1F5F9 (light), #E2E8F0 (strong)
- **Phone Frame:** 393x852px mobile prototype
- **Bottom Nav (5 tabs):** Home | Expert | Resolve | Cases | Account
- **Animation:** Staggered fade-up entries, 150-450ms timings

---

## Navigation Architecture

### Primary Flow (Happy Path)
```
Splash → Login → Onboarding (7 steps) → Dashboard
  ├── Resolution Analysis (18 steps) → Results → Form Prep → Submission
  ├── Tax Filing (12 steps) → Filing Success
  ├── Expert Consultation (12 steps)
  ├── Cases → Case Detail → Submission Tracker
  └── Account → Billing / Settings / IRS Payments
```

### Bottom Navigation Mapping
| Tab | Icon | Destination |
|-----|------|-------------|
| Home | house | 10-dashboard.html |
| Expert | headset | expert-bridge.html |
| Resolve | scale-balanced | 11-resolution-center.html |
| Cases | folder | 20-cases-list.html |
| Account | user | 15-account.html |

---

## 1. App Launch (6 screens)

### Screen 1.1 — Loading Skeleton
- **File:** `00-loading-skeleton.html`
- **Title:** BlastTax - Loading
- **Purpose:** Initial app load state shown while content is fetching
- **Layout:**
  - Status bar (signal, wifi, battery icons)
  - Skeleton placeholder blocks with shimmer animation mimicking dashboard layout
  - Pulsing content placeholders for cards, text blocks, and action areas
  - Bottom navigation bar (5 tabs: Home, Expert, Resolve, Cases, Account)
- **Navigation:** Auto-transitions to Dashboard (10-dashboard.html) once loaded
- **Animation:** Shimmer/pulse animation on skeleton elements

### Screen 1.2 — Splash Screen
- **File:** `01-splash.html`
- **Title:** BlastTax - Splash
- **Purpose:** Brand introduction / launch screen
- **Layout:**
  - Full-screen deep navy (#0A1628) background
  - Centered BlastTax logo with animated entrance
  - Star rating display (4.5 stars) indicating app store rating
  - Tagline text
- **Navigation:** Auto-advances to Login (02-login.html) after animation completes
- **Animation:** Logo fade-in with scale, stars stagger in

### Screen 1.3 — Sign In
- **File:** `02-login.html`
- **Title:** BlastTax - Sign In
- **Purpose:** Returning user authentication
- **Layout:**
  - Status bar
  - Heading: "Welcome back" (h1, 1.5rem, weight 800)
  - Email address input field with envelope icon
  - Password input field with lock icon and eye toggle (show/hide)
  - "Forgot password?" link → 02d-password-reset.html
  - Sign In CTA button (emerald green)
  - Apple Sign-In button (social auth option)
  - "Don't have an account?" link → 02b-register.html
  - Security lock badge
  - Bottom navigation bar
- **Interactions:** Password visibility toggle, form validation
- **Navigation:** Sign In → Dashboard (10-dashboard.html)

### Screen 1.4 — Create Account
- **File:** `02b-register.html`
- **Title:** BlastTax - Create Account
- **Purpose:** New user registration
- **Layout:**
  - Back arrow → 02-login.html
  - Heading: "Create your account" (h1, 1.45rem, weight 800)
  - Form fields:
    - Full name (user icon)
    - Email address (envelope icon)
    - Phone number (phone icon)
    - Password (lock icon, eye toggle)
    - Confirm password (lock icon, eye toggle)
  - Password strength indicator with checkmark
  - Create Account CTA button
  - "Already have an account?" link → 02-login.html
  - Security shield badge
  - Bottom navigation bar
- **Interactions:** Password visibility toggles, field validation, strength meter

### Screen 1.5 — Email Verification
- **File:** `02c-email-verify.html`
- **Title:** BlastTax - Verify Email
- **Purpose:** Post-registration email verification prompt
- **Layout:**
  - Status bar
  - Large envelope icon (centered, decorative)
  - Heading: "Check your email" (h1, 1.5rem, weight 800)
  - Instructional text explaining verification process
  - Resend email option
  - Security shield badge
  - Bottom navigation bar
- **Navigation:** User verifies via email → proceeds to onboarding

### Screen 1.6 — Password Reset
- **File:** `02d-password-reset.html`
- **Title:** BlastTax - Reset Password
- **Purpose:** Forgot password recovery flow
- **Layout:**
  - Back arrow → 02-login.html
  - Lock icon with shield badge (decorative header)
  - Heading: "Reset your password" (h1, 1.5rem, weight 800)
  - Email address input with envelope icon
  - Submit CTA button
  - "Back to sign in" link → 02-login.html
  - **Success state (toggles):**
    - Heading: "Check your inbox" (h2, 1.35rem, weight 800)
    - Confirmation message with checkmark
    - Return to login link → 02-login.html
  - Bottom navigation bar
- **Animation:** Loading spinner (fa-circle-notch, fa-spin) on submit

---

## 2. Onboarding (11 screens)

### Screen 2.1 — Welcome
- **File:** `03-onboarding-welcome.html`
- **Title:** BlastTax - Welcome
- **Purpose:** First-time user welcome and value proposition
- **Layout:**
  - Status bar
  - Three feature highlights with icons:
    - Search Dollar icon — Tax analysis capability
    - Wand Magic Sparkles icon — AI-powered resolution
    - Headset icon — Expert consultation
  - Get Started CTA button
- **Navigation:** → 05-onboarding-name.html (begins onboarding flow)

### Screen 2.2 — Your Situation
- **File:** `04-onboarding-situation.html`
- **Title:** BlastTax - Your Situation
- **Purpose:** Collect user's primary tax concern and estimated debt
- **Layout:**
  - Back arrow → 09-onboarding-address.html
  - Heading: "What brings you to BlastTax?" (h1)
  - Selectable cards (toggle selection):
    - Money Bill Wave — Owe back taxes
    - File Circle Exclamation — Unfiled returns
    - Gavel — IRS collections/enforcement
    - Hand Holding Dollar — Want to reduce what I owe
    - Calculator — Need tax filing help
  - Estimated tax debt input: placeholder "e.g. 25,000"
  - Success modal: "You're All Set!" with checkmark
  - Complete Onboarding CTA button
- **Interactions:** toggleCard() for multi-select, completeOnboarding() on submit
- **Navigation:** Complete → Dashboard (10-dashboard.html)

### Screen 2.3 — Your Name
- **File:** `05-onboarding-name.html`
- **Title:** BlastTax - Your Name
- **Purpose:** Collect user's legal name
- **Layout:**
  - Back arrow → 03-onboarding-welcome.html
  - Progress indicator (step 1)
  - Heading: "What's your name?" (h1)
  - First name input: placeholder "e.g. Alex"
  - Last name input: placeholder "e.g. Johnson"
  - Lock icon with privacy assurance text
  - Continue CTA button
- **Navigation:** Continue → 06-onboarding-dob.html

### Screen 2.4 — Date of Birth
- **File:** `06-onboarding-dob.html`
- **Title:** BlastTax - Date of Birth
- **Purpose:** Collect date of birth for IRS identification
- **Layout:**
  - Back arrow → 05-onboarding-name.html
  - Progress indicator (step 2)
  - Heading: "When were you born?" (h1)
  - Date picker / date input fields
  - Shield icon with security assurance text
  - Continue CTA button
- **Navigation:** Continue → 07-onboarding-email.html

### Screen 2.5 — Email
- **File:** `07-onboarding-email.html`
- **Title:** BlastTax - Email
- **Purpose:** Collect and verify email address
- **Layout:**
  - Back arrow → 06-onboarding-dob.html
  - Progress indicator (step 3)
  - Heading: "What's your email?" (h1)
  - Email input with envelope icon: placeholder "you@example.com"
  - Validation checkmark on valid entry
  - Continue CTA button
- **Navigation:** Continue → 08-onboarding-filing.html

### Screen 2.6 — Filing Status
- **File:** `08-onboarding-filing.html`
- **Title:** BlastTax - Filing Status
- **Purpose:** Determine tax filing status for analysis accuracy
- **Layout:**
  - Back arrow → 07-onboarding-email.html
  - Progress indicator (step 4)
  - Heading: "What's your filing status?" (h1)
  - Five selectable options (selectFiling):
    - User icon — Single
    - User Group icon — Married Filing Jointly
    - Users Slash icon — Married Filing Separately
    - House User icon — Head of Household
    - Heart icon — Qualifying Surviving Spouse
  - Continue CTA button
- **Navigation:** If Married → 08b-onboarding-spouse.html; else → 08c-onboarding-dependents.html

### Screen 2.7 — Spouse Info
- **File:** `08b-onboarding-spouse.html`
- **Title:** BlastTax - Spouse Info
- **Purpose:** Collect spouse details for joint filing
- **Layout:**
  - Back arrow → 08-onboarding-filing.html
  - Progress indicator (step 4b)
  - Heading: "Tell us about your spouse" (h1)
  - First name input: placeholder "First"
  - Last name input: placeholder "Last"
  - SSN input: placeholder "XXX-XX-XXXX" with lock icon
  - Shield badge — security assurance
  - Continue CTA button
- **Navigation:** Continue → 08c-onboarding-dependents.html

### Screen 2.8 — Dependents
- **File:** `08c-onboarding-dependents.html`
- **Title:** BlastTax - Dependents
- **Purpose:** Collect dependent information for tax calculations
- **Layout:**
  - Back arrow → 08-onboarding-filing.html
  - Progress indicator (step 5)
  - Heading: "Do you have any dependents?" (h1)
  - Yes/No toggle (selectYN):
    - Checkmark — Yes
    - X mark — No
  - If Yes: Counter with minus/plus buttons (changeCount)
  - Add Dependent button (plus icon)
  - Dynamic dependent cards with:
    - First/Last name inputs
    - Remove button (trash icon)
  - Continue CTA button
- **Interactions:** addDependent(), removeDependent(), changeCount()
- **Navigation:** Continue → 08d-onboarding-income.html

### Screen 2.9 — Income
- **File:** `08d-onboarding-income.html`
- **Title:** BlastTax - Income
- **Purpose:** Approximate annual income and income sources
- **Layout:**
  - Back arrow → 08c-onboarding-dependents.html
  - Progress indicator (step 6)
  - Heading: "What's your approximate annual income?" (h1)
  - Income slider/input: placeholder "0" (dollar amount)
  - Income source chips (toggleChip, multi-select):
    - Briefcase — Employment (W-2)
    - Laptop Code — Self-Employment (1099)
    - Landmark — Interest/Dividends
    - Piggy Bank — Retirement
    - Ellipsis — Other
  - Lightbulb tip/info callout
  - Continue CTA button
- **Navigation:** Continue → 09-onboarding-address.html

### Screen 2.10 — Business Income
- **File:** `08e-onboarding-business.html`
- **Title:** BlastTax - Business Income
- **Purpose:** Collect business income details if applicable
- **Layout:**
  - Back arrow → 08d-onboarding-income.html
  - Progress indicator (step 6b)
  - Heading: "Do you have business income?" (h1)
  - Yes/No toggle (selectYN):
    - Briefcase — Yes
    - Times — No
  - If Yes, expanded form:
    - Business name input: placeholder "Enter business name"
    - Business type selection (selectBizType):
      - User — Sole Proprietorship
      - Building — LLC
      - Chart Bar — S-Corp
      - City — C-Corp
      - Handshake — Partnership
    - EIN input: placeholder "XX-XXXXXXX"
    - Revenue input: placeholder "0"
    - Expenses input: placeholder "0"
  - Lightbulb info callout
  - Continue CTA button
- **Navigation:** Continue → 09-onboarding-address.html

### Screen 2.11 — Address
- **File:** `09-onboarding-address.html`
- **Title:** BlastTax - Address
- **Purpose:** Collect mailing address for IRS correspondence
- **Layout:**
  - Back arrow → 08-onboarding-filing.html
  - Progress indicator (step 7)
  - Heading: "Where do you live?" (h1)
  - Form fields:
    - Street address: placeholder "123 Main Street"
    - Apt/Unit: placeholder "Apt 4B"
    - City: placeholder "New York"
    - State: dropdown selector
    - ZIP code: placeholder "10001"
  - Map Pin icon (geolocation assist)
  - Continue CTA button
- **Navigation:** Continue → 04-onboarding-situation.html

---

## 3. Dashboard & Core (5 screens)

### Screen 3.1 — Dashboard
- **File:** `10-dashboard.html`
- **Title:** BlastTax - Dashboard
- **Purpose:** Main home screen, central hub for all app features
- **Layout:**
  - Status bar
  - Header with user greeting, notification bell icon
  - Route icon (guided path indicator)
  - **Hero CTA Card** (navy gradient background):
    - Heading: "Run Your Tax Analysis" (h3, 1.1rem, white)
    - Play button — starts analysis flow → 23-analysis-type.html
    - Clock, Chart Line, Folder Open icons (status indicators)
  - **Quick Actions Grid:**
    - File Lines — Tax filing
    - Sparkles — AI assistant
    - Arrow Rotate Right — Resolution
    - File Check — Documents
    - Credit Card — Payments
    - Chart Line — Progress
  - **Activity Feed / Insights:**
    - Sparkles — AI recommendations
    - Bolt — Quick actions
    - Check Circle — Completed items
    - Handshake — Expert suggestions
    - Arrow Right — View more
  - **AI Chat Teaser:**
    - Input: placeholder "Ask anything..."
    - Arrow Up send button
    - Sparkles badge → 12-ai-chat.html (full chat)
  - Bottom navigation bar (Home tab active)
- **Navigation:** Analysis CTA → 23-analysis-type.html; AI Chat → 12-ai-chat.html

### Screen 3.2 — Resolution Center
- **File:** `11-resolution-center.html`
- **Title:** BlastTax - Resolution Center
- **Purpose:** Hub for all tax resolution activities
- **Layout:**
  - Back arrow → 10-dashboard.html
  - Menu items with chevron-right arrows:
    - Magnifying Glass Dollar — Start/Continue Analysis → expert-bridge.html
    - File Lines — Tax Filing → 18-tax-filing.html
    - Folder Open — My Cases → 20-cases-list.html
    - Clipboard Check — Submission Tracker → 22-submission-tracker.html
  - Circle Info — help/context callout
  - Bottom navigation bar (Resolve tab active)
- **Navigation:** Four primary pathways to core features

### Screen 3.3 — AI Chat
- **File:** `12-ai-chat.html`
- **Title:** BlastTax - AI Chat
- **Purpose:** AI-powered tax assistant conversation interface
- **Layout:**
  - Back arrow → 10-dashboard.html
  - Sparkles header badge (AI indicator)
  - Bolt icon (quick mode indicator)
  - Expert consultation upsell → 31-expert-landing.html (headset icon, chevron-right)
  - **Chat message area:**
    - AI messages with Sparkles icon
    - Suggested topics: Check Circle, Handshake, File Lines
    - Sparkles, Lightbulb — contextual suggestions
    - Arrow Up Right From Square — external links
  - **Input area:**
    - Paperclip — file attachment
    - Text input: placeholder "Type your message..."
    - Arrow Up — send button
  - Bottom navigation bar

### Screen 3.4 — Learn
- **File:** `13-learn.html`
- **Title:** BlastTax - Learn
- **Purpose:** Educational content library for tax resolution topics
- **Layout:**
  - Status bar
  - Magnifying Glass — search/filter
  - **Article cards with reading time (clock icon):**
    - Star — Featured article
    - Handshake — Offer in Compromise guide
    - Calendar Check — Installment Agreement guide
    - Code — Transcript Codes explained
    - Hourglass Half — CSED / statute of limitations
    - Eraser — Penalty abatement guide
  - Bottom navigation bar
- **Navigation:** Article tap → 13b-learn-article.html

### Screen 3.5 — Learn Article
- **File:** `13b-learn-article.html`
- **Title:** BlastTax - Article
- **Purpose:** Individual educational article view
- **Layout:**
  - Back arrow (history.back)
  - Bookmark icon (save for later)
  - Handshake category badge
  - Article title: "What is an Offer in Compromise?" (h1, 1.35rem, weight 900)
  - Clock — reading time estimate
  - **Article sections:**
    - "What is an OIC?" (h2)
    - "Who Qualifies?" (h2)
    - "The Three Types" (h2) with icons: Question, Scale Balanced, Hand Holding Heart
    - "How to Apply" (h2) with Chart Line icon
  - **Related articles:** Calendar Check, Eraser (with clock reading times)
  - **Feedback buttons:** Thumbs Up / Thumbs Down
  - Bottom navigation bar

---

## 4. Account & Billing (20 screens)

### Screen 4.1 — Billing Overview
- **File:** `14-billing.html`
- **Title:** BlastTax - Billing
- **Purpose:** Main billing dashboard showing plan, payments, and subscription status
- **Layout:**
  - Status bar
  - Gear icon (settings access)
  - Current plan indicator with circle status badge
  - Calendar — billing cycle date
  - CC Visa — payment method on file
  - Feature checklist (check icons x3)
  - **Recent transaction with clock icon**
  - Visa card display
  - Arrow Up Right From Square — external link
  - Bottom navigation bar
- **Navigation:** From Account (15-account.html)

### Screen 4.2 — Plans & Pricing
- **File:** `14b-billing-plans.html`
- **Title:** BlastTax - Plans
- **Purpose:** Subscription plan comparison and selection
- **Layout:**
  - Back arrow (history.back)
  - **Billing toggle:** Monthly / Annual (toggleBilling)
  - **Plan cards with feature checklists:**
    - Basic tier (multiple check items)
    - Pro tier with Circle Check — recommended badge
    - Premium tier (all features checked)
  - **Compare All Plans** expandable section:
    - Chevron Down toggle
    - Comparison table with check/xmark indicators
  - Arrow Up — scroll to top
  - Shield Check — security badge
  - Bottom navigation bar

### Screen 4.3 — Payment Agreements
- **File:** `14c-billing-agreements.html`
- **Title:** BlastTax - Payment Agreements
- **Purpose:** View and manage IRS payment agreements
- **Layout:**
  - Back arrow (history.back)
  - Circle status indicator
  - CC Visa — payment method
  - **Terms expandable section:**
    - File Contract icon, Chevron Down toggle
    - Full terms content (hidden/shown)
  - Download button
  - File Lines — agreement document
  - Bottom navigation bar

### Screen 4.4 — Invoices
- **File:** `14d-billing-invoices.html`
- **Title:** BlastTax - Invoices
- **Purpose:** View payment history and download invoices
- **Layout:**
  - Back arrow (history.back)
  - **Filter tabs:** All | Paid | Pending (filterInvoices)
  - **Invoice list items (expandable via toggleDetail):**
    - Invoice #1 (inv1) — expandable details
    - Invoice #2 (inv2) — expandable details
    - Invoice #3 (inv3) — expandable details
    - Invoice #4 (inv4) — expandable details
  - Download icon on each invoice
  - Bottom navigation bar

### Screen 4.5 — Service Agreement / Contracts
- **File:** `14e-contracts.html`
- **Title:** BlastTax - Service Agreement
- **Purpose:** Tax professional engagement contract details
- **Layout:**
  - Back arrow
  - Heading: "Your Tax Professional Engagement" (h1, 1.25rem, weight 800)
  - User Tie — professional profile
  - Circle — engagement status
  - **Contract sections:**
    - Receipt — billing summary
    - Check items — included services
    - Calendar Check — timeline
    - Wallet — payment terms
    - Folder Open — documents included
  - **Agreement documents:**
    - File Contract — engagement letter (with check)
    - File Shield — privacy policy (with check)
    - File Invoice Dollar — fee schedule

### Screen 4.6 — IRS Payment Portal
- **File:** `14f-payment-portal.html`
- **Title:** BlastTax - IRS Payments
- **Purpose:** Guide users to make IRS payments through various methods
- **Layout:**
  - Back arrow (history.back)
  - Clock — payment deadline reminder
  - Check items — payment confirmation steps
  - **Payment methods:**
    - Globe — IRS Direct Pay (online)
    - Building — Bank/wire transfer
    - Credit Card — Card payment
    - Envelope — Mail payment
  - Bottom navigation bar

### Screen 4.7 — Checkout
- **File:** `14g-checkout.html`
- **Title:** BlastTax - Checkout
- **Purpose:** Payment processing for subscription upgrade
- **Layout:**
  - Back arrow (history.back)
  - Crown icon — premium plan indicator
  - Coupon code input: placeholder "Coupon code"
  - **Credit card form:**
    - Credit Card icon
    - Four card number segments: placeholder "4242" each
    - Expiry: placeholder "MM/YY"
    - CVV: placeholder "123"
    - Cardholder name: placeholder "Jane Doe"
  - Location Dot — billing address
  - Check — terms agreement
  - Lock — secure payment badge
  - **Pay Now CTA** → 14i-payment-success.html
  - Lock icon — encryption notice
  - Bottom navigation bar

### Screen 4.8 — Upgrade Confirmation
- **File:** `14h-upgrade-confirm.html`
- **Title:** BlastTax - Confirm Upgrade
- **Purpose:** Pre-payment upgrade confirmation with plan comparison
- **Layout:**
  - Back arrow (history.back)
  - Plan transition visual: User icon → Arrow Right → Crown icon
  - Feature benefits checklist (5 check items)
  - Arrow Right — upgrade flow
  - Gift icon — promotional offer
  - Payment method link → 14j-payment-methods.html
  - **Confirm Upgrade CTA** → 14i-payment-success.html
  - Bolt — instant activation
  - Shield Halved — money-back guarantee
  - Bottom navigation bar

### Screen 4.9 — Payment Success
- **File:** `14i-payment-success.html`
- **Title:** BlastTax - Payment Successful
- **Purpose:** Payment confirmation / receipt screen
- **Layout:**
  - Status bar
  - Large check icon (success indicator, animated)
  - Heading: "Payment Successful!" (h1, 1.5rem, weight 800)
  - Receipt icon — transaction details
  - Envelope icon — email confirmation sent
  - **Two CTAs:**
    - Go to Dashboard → 10-dashboard.html
    - View Billing → 14-billing.html

### Screen 4.10 — Payment Methods
- **File:** `14j-payment-methods.html`
- **Title:** BlastTax - Payment Methods
- **Purpose:** Manage saved payment methods
- **Layout:**
  - Back arrow (history.back)
  - **Saved card with actions:**
    - Pen icon — edit
    - Trash icon — delete
  - **Add New Method** → 14k-add-payment.html (plus icon)
  - Auto-pay toggle (calendar icon)
  - Shield Halved — security badge
  - Bottom navigation bar

### Screen 4.11 — Add Payment Method
- **File:** `14k-add-payment.html`
- **Title:** BlastTax - Add Card
- **Purpose:** Add a new credit/debit card
- **Layout:**
  - Back arrow (history.back)
  - **Card visual preview** (animated wifi/NFC icon)
  - **Card form:**
    - Card number: placeholder "1234 5678 9012 3456" (credit card icon)
    - Expiry: placeholder "MM/YY"
    - CVV: placeholder "123" (lock icon)
    - Cardholder name: placeholder "Jane Doe"
  - Default payment checkbox toggle
  - **Add Card CTA** → 14j-payment-methods.html (plus icon)
  - Stripe badge (fa-stripe-s)
  - Shield Halved + Lock — security assurance
  - Bottom navigation bar

### Screen 4.12 — Cancel Subscription
- **File:** `14l-cancel-subscription.html`
- **Title:** BlastTax - Cancel Subscription
- **Purpose:** Subscription cancellation flow with retention offers
- **Layout:**
  - Back arrow → 14-billing.html
  - Triangle Exclamation — warning header
  - **What you'll lose** (4 xmark items)
  - **Cancellation reason selection (selectReason):**
    - Dollar Sign — Too expensive
    - Arrow Right Arrow Left — Switching services
    - Circle Check — Issue resolved
    - Puzzle Piece — Missing features
    - Pause — Need a break
  - **Retention offer:**
    - Gift icon — special offer
    - Tag icon — discount
  - **Cancel Anyway CTA** → 14m-cancel-confirmed.html
  - **Keep Subscription CTA** → 14-billing.html
  - Shield Halved — data retention assurance
  - Bottom navigation bar

### Screen 4.13 — Cancellation Confirmed
- **File:** `14m-cancel-confirmed.html`
- **Title:** BlastTax - Cancellation Confirmed
- **Purpose:** Confirmation of subscription cancellation
- **Layout:**
  - Status bar
  - Calendar Xmark icon (large, centered)
  - Info Circle — important dates/details
  - **What happens next:**
    - Arrow Down — downgrade details
    - Database — data retention info
    - Rotate Left — reactivation option
  - **Two CTAs:**
    - Go to Dashboard → 10-dashboard.html
    - Reactivate → 14b-billing-plans.html (rotate left icon)

### Screen 4.14 — Payment Failed
- **File:** `14n-payment-failed.html`
- **Title:** BlastTax - Payment Failed
- **Purpose:** Payment failure handling and resolution options
- **Layout:**
  - Back arrow → 14-billing.html
  - Exclamation Triangle — error indicator (large)
  - CC Visa — failed card details
  - **Troubleshooting accordions (toggleAccordion):**
    - Wallet — Insufficient funds
    - Calendar Xmark — Card expired
    - Shield Halved — Security block
  - **Action buttons:**
    - Rotate Right — Retry payment
    - Credit Card — Update payment method → 14k-add-payment.html
    - Phone — Contact support
  - Clock — grace period countdown
  - Bottom navigation bar

### Screen 4.15 — Trial Active
- **File:** `14o-trial-active.html`
- **Title:** BlastTax - Trial Active
- **Purpose:** Free trial status and benefits overview
- **Layout:**
  - Status bar
  - Rocket icon (large, animated)
  - Sparkles, Star — trial highlights
  - Hourglass Half — trial countdown timer
  - **Trial features with chevron-right:**
    - Chart Line — Analytics access
    - Headset — Expert consultation
    - File Lines — Document prep
  - Bell — trial expiry notification
  - **Explore Dashboard CTA** → 10-dashboard.html
  - Compass icon, Clock — navigation aids

### Screen 4.16 — My Account
- **File:** `15-account.html`
- **Title:** BlastTax - My Account
- **Purpose:** User profile and account management hub
- **Layout:**
  - Status bar
  - Pen to Square — edit profile access
  - Calendar — member since date
  - **Active case link** → 21-case-detail.html (handshake icon)
  - **All cases link** → 20-cases-list.html
  - **Quick links (with chevron-right):**
    - Credit Card — Billing → 14-billing.html
    - Gear — Settings → 53-settings.html
    - Pen to Square — Edit Profile → 15b-account-edit.html
    - Landmark — IRS Payments → 14f-payment-portal.html
  - **Personal information display:**
    - User — Name
    - Envelope — Email
    - Phone — Phone number
    - Location Dot — Address
    - File Invoice — Tax ID info
  - ID Card — SSN (with eye-slash for privacy)
  - Users — Dependents (chevron-right)
  - Bell — Notification preferences
  - Bottom navigation bar (Account tab active)

### Screen 4.17 — Edit Profile
- **File:** `15b-account-edit.html`
- **Title:** BlastTax - Edit Profile
- **Purpose:** Edit personal profile information
- **Layout:**
  - Back arrow (history.back)
  - Camera icon — profile photo upload
  - Circle Check — verification badge
  - Editable form fields for personal info
  - **Save Changes CTA** (history.back on save)
  - Lock icon — password change section

### Screen 4.18 — FAQ
- **File:** `16-faq.html`
- **Title:** BlastTax - FAQ
- **Purpose:** Searchable frequently asked questions
- **Layout:**
  - Back arrow (history.back)
  - Magnifying Glass — search icon
  - Search input: placeholder "Search questions..."
  - **12 expandable FAQ items (toggleFaq):**
    - Each with Chevron Down toggle
    - Collapsible answer content
  - **Help options:**
    - Comments — Community forum
    - Sparkles — AI Chat
    - User Tie — Talk to Expert
  - Bottom navigation bar (Home tab linked)

### Screen 4.19 — Paywall / Upgrade
- **File:** `17-paywall.html`
- **Title:** BlastTax - Upgrade
- **Purpose:** Premium feature gate / upgrade prompt
- **Layout:**
  - Close button (xmark, history.back)
  - Crown icon (large, premium indicator)
  - Heading: "Unlock Full Access" (h1, 1.5rem, weight 800)
  - **Feature benefits (7 check items)**
  - **Plan options:**
    - Check Circle — highlighted plan features (x4)
  - Feature comparison (3 check items)
  - Arrow Right — proceed to payment
  - Bolt — instant activation
  - Chevron Down — see more details
  - Shield Check — guarantee badge

### Screen 4.20 — Settings
- **File:** `53-settings.html`
- **Title:** BlastTax - Settings
- **Purpose:** App settings and preferences
- **Layout:**
  - Back arrow (history.back)
  - **Settings sections with toggles and navigation:**
    - Notification preferences
    - Privacy settings
    - Display preferences
    - Data management
    - Legal / Terms of Service
    - About BlastTax
    - Sign Out

---

## 5. Tax Filing (12 screens)

### Screen 5.1 — Tax Filing Hub
- **File:** `18-tax-filing.html`
- **Title:** BlastTax - Tax Filing
- **Purpose:** Entry point for filing or amending tax returns
- **Layout:**
  - Back arrow (history.back)
  - Circle Info — guidance callout
  - File Lines — document icon
  - **Hero card** (white on navy):
    - Heading: "File or Amend Your Returns" (h1, 1.3rem, weight 800, white)
    - Star — featured action
  - Circle Info — additional guidance
  - Arrow Right — begin filing
  - Bottom navigation bar
- **Navigation:** Start Filing → 19-tax-filing-personal.html

### Screen 5.2 — Personal Information
- **File:** `19-tax-filing-personal.html`
- **Title:** BlastTax - Personal Information
- **Purpose:** Review and confirm personal information for tax return
- **Layout:**
  - Back arrow (history.back)
  - Heading: "Personal Information" (h1, 1.4rem, weight 800)
  - Sparkles — auto-filled from profile badge
  - **Pre-populated fields with edit (pen icon) capability:**
    - Name (lock icon — from SSA records)
    - Address
    - Filing status
    - Email
    - Phone
  - Shield Check — data verification badge
  - Arrow Right — Continue CTA
  - Bottom navigation bar
- **Navigation:** Continue → 19b-tax-filing-taxpayer.html

### Screen 5.3 — Taxpayer Details
- **File:** `19b-tax-filing-taxpayer.html`
- **Title:** BlastTax - Taxpayer Details
- **Purpose:** SSN, occupation, and tax-relevant status questions
- **Layout:**
  - Back arrow (history.back)
  - Heading: "Taxpayer Details" (h1, 1.4rem, weight 800)
  - Lock icon — security indicator
  - SSN input: placeholder "XXX-XX-XXXX" with eye-slash toggle
  - Shield Halved — encryption assurance
  - Occupation input: placeholder "e.g., Software Engineer"
  - **Yes/No questions (selectYN):**
    - Legally blind status
    - Claimed as dependent
    - IRS notice received (with conditional notice type selector)
    - Prior year filing status
  - Arrow Right — Continue CTA
  - Bottom navigation bar
- **Navigation:** Continue → 19c-tax-filing-security.html

### Screen 5.4 — Security Verification
- **File:** `19c-tax-filing-security.html`
- **Title:** BlastTax - Security Verification
- **Purpose:** IRS identity verification (IP PIN, driver's license)
- **Layout:**
  - Back arrow (history.back)
  - Heading: "Security Verification" (h1, 1.4rem, weight 800)
  - **IP PIN section:**
    - Key icon
    - PIN input fields
    - Circle Question — help toggle with Chevron Down
  - **Driver's License section:**
    - ID Card icon
    - License number input: placeholder "Enter license number"
    - Issue date: placeholder "MM/DD/YYYY"
    - Expiry date: placeholder "MM/DD/YYYY"
  - Circle Info — additional verification info
  - Arrow Right — Continue CTA
  - Bottom navigation bar
- **Navigation:** Continue → 19d-income-checklist.html

### Screen 5.5 — Income Checklist
- **File:** `19d-income-checklist.html`
- **Title:** BlastTax - Income Checklist
- **Purpose:** Select all applicable income types
- **Layout:**
  - Back arrow (history.back)
  - Heading: "What income did you receive?" (h1, 1.35rem, weight 800)
  - **9 toggleable income categories (toggleCheck):**
    - Briefcase — Employment (W-2) + check
    - Laptop — Self-Employment (1099-NEC) + check
    - Building Columns — Interest (1099-INT) + check
    - Chart Line — Dividends/Capital Gains + check
    - Piggy Bank — Retirement distributions + check
    - File Alt — Social Security + check
    - Shield Halved — Government payments + check
    - House — Rental income + check
    - Ellipsis — Other income + check
  - Circle Info — guidance note
  - Arrow Right — Continue CTA
- **Navigation:** Based on selections → 19e-w2-entry.html or 19e2-other-income.html

### Screen 5.6 — W-2 Entry
- **File:** `19e-w2-entry.html`
- **Title:** BlastTax - W-2 Entry
- **Purpose:** Enter W-2 wage information from employer
- **Layout:**
  - Back arrow (history.back)
  - Heading: "Enter your W-2 information" (h1, 1.3rem, weight 800)
  - Camera icon — photo capture / OCR option
  - EIN input: placeholder "XX-XXXXXXX"
  - Wage and withholding entry fields
  - Plus Circle — add another W-2
  - Arrow Right — Continue CTA
  - Bottom navigation bar

### Screen 5.7 — Other Income
- **File:** `19e2-other-income.html`
- **Title:** BlastTax - Other Income
- **Purpose:** Enter non-W-2 income (1099s, interest, dividends, retirement)
- **Layout:**
  - Back arrow → 19e-w2-entry.html
  - File Invoice Dollar icon
  - Heading: "Other Income" (h1, 1.3rem, weight 800)
  - **Accordion sections (toggleAccordion):**
    - Laptop / 1099-NEC (Self-Employment):
      - Payer name: placeholder "e.g., Client Inc."
      - Amount: placeholder "$0.00"
      - TIN: placeholder "XX-XXXXXXX"
      - Plus Circle — add more
    - Building Columns / 1099-INT (Interest):
      - Bank name: placeholder "e.g., Chase Bank"
      - Amount: placeholder "$0.00"
    - Chart Line / 1099-DIV (Dividends):
      - Broker: placeholder "e.g., Vanguard"
      - Ordinary: placeholder "$0.00"
      - Qualified: placeholder "$0.00"
    - Piggy Bank / 1099-R (Retirement):
      - Provider: placeholder "e.g., Fidelity"
      - Gross: placeholder "$0.00"
      - Taxable: placeholder "$0.00"
    - Ellipsis / Other income
  - Continue CTA

### Screen 5.8 — State Filing
- **File:** `19e3-state-filing.html`
- **Title:** BlastTax - State Filing
- **Purpose:** Select state(s) for state tax return filing
- **Layout:**
  - Back arrow → 19e-w2-entry.html
  - Heading: "State Tax Return" (h1, 1.3rem, weight 800)
  - Skip State toggle (forward icon, toggleSkipState)
  - Search input with magnifying glass: placeholder "Search states..."
  - **State list (selectState):**
    - California (9.3%, $39.99)
    - New York (8.82%, $39.99)
    - Texas (0%, $0)
    - Florida (0%, $0)
    - Illinois (4.95%, $29.99)
  - Flag USA — selected state indicator
  - Clear selection (xmark, clearState)
  - Circle Info — state filing guidance
  - Arrow Right — Continue CTA → 19f-tax-deductions.html
  - Bottom navigation bar

### Screen 5.9 — Deductions
- **File:** `19f-tax-deductions.html`
- **Title:** BlastTax - Deductions
- **Purpose:** Choose standard vs. itemized deductions
- **Layout:**
  - Back arrow (history.back)
  - Heading: "Deductions" (h1, 1.4rem, weight 800)
  - **Deduction type selector (selectDeduction):**
    - Standard Deduction (recommended, with Circle Check)
    - Itemized Deduction
  - **If Itemized, input fields:**
    - Medical expenses: placeholder "0.00"
    - State/local taxes: placeholder "0.00"
    - Mortgage interest: placeholder "0.00"
    - Charitable contributions: placeholder "0.00"
    - Other deductions: placeholder "0.00"
  - Circle Check — recommendation indicator
  - Arrow Right — Continue CTA
  - Bottom navigation bar
- **Navigation:** Continue → 19g-tax-credits.html

### Screen 5.10 — Tax Credits
- **File:** `19g-tax-credits.html`
- **Title:** BlastTax - Tax Credits
- **Purpose:** Select and enter applicable tax credits
- **Layout:**
  - Back arrow (history.back)
  - Heading: "Tax Credits" (h1, 1.4rem, weight 800)
  - **7 toggleable credit options (toggleCredit):**
    - Child Tax Credit (number of children: placeholder "0")
    - Earned Income Tax Credit (check toggle)
    - Education Credits (amount: placeholder "0.00")
    - Child & Dependent Care (amount: placeholder "0.00")
    - Retirement Savings Credit (amount: placeholder "0.00")
    - Energy Credits (amount: placeholder "0.00")
    - Other Credits (amount: placeholder "0.00")
  - Each with check indicator and expandable input
  - Arrow Right — Continue CTA
  - Bottom navigation bar
- **Navigation:** Continue → 19h-tax-review.html

### Screen 5.11 — Review Return
- **File:** `19h-tax-review.html`
- **Title:** BlastTax - Review Return
- **Purpose:** Final review before e-filing submission
- **Layout:**
  - Back arrow (history.back)
  - Clipboard Check icon (header)
  - Heading: "Review Your Return" (h1, 1.3rem, weight 800)
  - Calendar — tax year selector
  - **Expandable summary sections (Chevron Down x2):**
    - Income summary
    - Deductions & credits summary
  - **Confirmation checkbox (toggleConfirm):** check to certify accuracy
  - **Submit CTA** → 19i-filing-success.html (Paper Plane icon)
  - Floppy Disk — save draft option
  - Shield Check — e-file security badge
  - Bottom navigation bar

### Screen 5.12 — Filing Success
- **File:** `19i-filing-success.html`
- **Title:** BlastTax - Filing Complete
- **Purpose:** E-file confirmation and next steps
- **Layout:**
  - Back arrow (history.back)
  - Large check icon (animated success)
  - Heading: "What's Next" (h2, 1rem, weight 800)
  - **Next steps list:**
    - Clock — Processing timeline
    - Bell — Notification setup
    - Magnifying Glass — Track refund
    - Circle Info — Additional resources
  - **CTA: Start Resolution Analysis** → 23-analysis-type.html (Chart Line icon)
  - **CTA: Go to Dashboard** → 10-dashboard.html (House icon)
  - Bottom navigation bar

---

## 6. Resolution Analysis (18 screens)

### Screen 6.1 — Analysis Type Selection
- **File:** `23-analysis-type.html`
- **Title:** BlastTax - Analysis Type
- **Purpose:** Select entity type and analysis depth before starting resolution analysis
- **Layout:**
  - Back arrow → expert-bridge.html
  - Heading: "What type of tax debt?" (h1, animated fade-up)
  - **Entity type selection (selectEntity):**
    - User — Individual
    - Building — Business
    - Users — Both
  - **Analysis depth selection (selectDepth):**
    - Compass + Star — Full Analysis (comprehensive)
    - Bolt — Quick Analysis (fast estimate)
    - Eraser — Penalty-Only (penalty abatement focus)
    - Clock — CSED Review (statute expiration check)
  - **Begin Analysis CTA** → 25-screening.html
  - Bottom navigation bar

### Screen 6.2 — Analysis Welcome
- **File:** `24-analysis-welcome.html`
- **Title:** BlastTax - Analysis Welcome
- **Purpose:** Overview of what the analysis process involves
- **Layout:**
  - Magnifying Glass — analysis icon
  - **Process steps:**
    - Clipboard List — Data collection
    - Microchip — AI processing
    - Star — Results
  - Clock — estimated completion time
  - Lock — data security assurance
  - **Start Analysis CTA** → 23-analysis-type.html (Arrow Right)
  - Bottom navigation bar

### Screen 6.3 — Initial Screening
- **File:** `25-screening.html`
- **Title:** BlastTax - Screening
- **Purpose:** Quick eligibility screening questions (yes/no/unsure)
- **Layout:**
  - **Answer options (selectAnswer):**
    - Check — Yes
    - Xmark — No
    - Question — Unsure
  - Circle Info — contextual help
  - **Navigate Next CTA** (navigateNext, Arrow Right)
  - Bottom navigation bar
- **Navigation:** → 25b-screening-result.html

### Screen 6.4 — Screening Results
- **File:** `25b-screening-result.html`
- **Title:** BlastTax - Screening Results
- **Purpose:** Display screening eligibility results
- **Layout:**
  - **Results checklist:**
    - Check (x4) — passed criteria
    - Exclamation — flagged item
    - Check — additional pass
  - Chevron Down — expandable details
  - **Two paths:**
    - Arrow Right → 25c-penalty-screening.html (penalty eligible)
    - Arrow Right → 26-case-info.html (full analysis)
  - Bookmark — save results → 20-cases-list.html
  - Shield Halved — security badge
  - Bottom navigation bar

### Screen 6.5 — Penalty Screening
- **File:** `25c-penalty-screening.html`
- **Title:** BlastTax - Penalty Screening
- **Purpose:** Detailed penalty abatement eligibility assessment
- **Layout:**
  - Calendar (x2) — penalty period date selectors
  - Shield Halved — compliance check
  - **Eligibility results:**
    - Check (x3) — qualifying factors
    - Party Horn — eligible celebration indicator
  - **Continue CTA** → 25d-household-info.html (Arrow Right)
  - Bottom navigation bar

### Screen 6.6 — Household Information
- **File:** `25d-household-info.html`
- **Title:** BlastTax - Household Info
- **Purpose:** Collect household size and living expenses for IRS allowable calculations
- **Layout:**
  - Heading: "Tell us about your household" (h1, 1.3rem, weight 800)
  - **Household size counter** (updateCount with minus/plus)
  - User icon — household members
  - Plus — add member
  - **Member details:**
    - Name: placeholder "Full name"
    - Age: placeholder "0"
    - City: placeholder "e.g. Los Angeles"
    - Toggle for special circumstances
    - Monthly contribution: placeholder "$0"
  - **Vehicle section (selectVehicle):**
    - 0, 1, or 2 vehicles
    - Car icon
    - Payment type (selectPayment): Check Circle — Owned, Credit Card — Payments
  - Circle Info — IRS allowable expenses note

### Screen 6.7 — Transcript Upload
- **File:** `25e-transcript-upload.html`
- **Title:** BlastTax - Transcript Upload
- **Purpose:** Upload or request IRS tax transcripts
- **Layout:**
  - Upload area for transcript files
  - Alternative: Request transcripts automatically
  - Guidance on obtaining transcripts
  - Processing indicator
  - Continue CTA

### Screen 6.8 — Compliance Check
- **File:** `25f-compliance-check.html`
- **Title:** BlastTax - Compliance Check
- **Purpose:** Verify tax filing compliance status before resolution
- **Layout:**
  - Compliance status indicators
  - Filed/unfiled return checklist
  - Required actions for compliance
  - Continue CTA

### Screen 6.9 — Business Screening
- **File:** `25g-business-screening.html`
- **Title:** BlastTax - Business Screening
- **Purpose:** Business-specific tax debt screening questions
- **Layout:**
  - Business entity type confirmation
  - Payroll tax questions
  - Trust fund recovery penalty assessment
  - Business financial status questions
  - Continue CTA

### Screen 6.10 — Special Circumstances / Situation Screening
- **File:** `25h-situation-screening.html`
- **Title:** BlastTax - Special Circumstances
- **Purpose:** Identify special situations affecting resolution options
- **Layout:**
  - Special situation selectors (medical, divorce, disaster, military, etc.)
  - Hardship indicators
  - Timeline questions
  - Continue CTA

### Screen 6.11 — Case Information
- **File:** `26-case-info.html`
- **Title:** BlastTax - Case Info
- **Purpose:** Enter detailed tax debt information (years, amounts, types)
- **Layout:**
  - Tax year selection
  - Tax type (income, payroll, etc.)
  - Balance owed per year
  - Penalties and interest breakdown
  - IRS notice information
  - Continue CTA

### Screen 6.12 — Case Info Review
- **File:** `26b-case-info-review.html`
- **Title:** BlastTax - Case Info Review
- **Purpose:** Review entered case information before analysis
- **Layout:**
  - Summary of all entered tax debt data
  - Edit capability for each section
  - Total debt display
  - Confirm and analyze CTA

### Screen 6.13 — Assets
- **File:** `27-assets.html`
- **Title:** BlastTax - Assets
- **Purpose:** Collect asset information for RCP (Reasonable Collection Potential) calculation
- **Layout:**
  - Bank accounts and balances
  - Real estate equity
  - Vehicle values
  - Investment accounts
  - Other assets (retirement, life insurance, etc.)
  - Continue CTA

### Screen 6.14 — Income & Expenses
- **File:** `28-income-expenses.html`
- **Title:** BlastTax - Income & Expenses
- **Purpose:** Monthly income and living expenses for Form 433 calculations
- **Layout:**
  - Monthly gross income
  - Monthly net income
  - Living expense categories:
    - Housing (rent/mortgage)
    - Utilities
    - Food
    - Transportation
    - Healthcare
    - Insurance
    - Child care/support
    - Other
  - Continue CTA

### Screen 6.15 — Final Verification
- **File:** `41-final-verification.html`
- **Title:** BlastTax - Final Verification
- **Purpose:** Last review before submitting data for AI analysis
- **Layout:**
  - Summary review of all collected data
  - Accuracy confirmation
  - Submit for Analysis CTA
  - Edit sections links

### Screen 6.16 — Analysis Processing
- **File:** `42-analysis-processing.html`
- **Title:** BlastTax - Analyzing
- **Purpose:** AI analysis processing screen with progress indicators
- **Layout:**
  - Animated processing indicator
  - Step-by-step progress:
    - Verifying financial data
    - Calculating RCP
    - Evaluating resolution options
    - Generating strategy
  - Estimated time remaining
  - Tips while waiting

### Screen 6.17 — Analysis Error
- **File:** `42b-analysis-error.html`
- **Title:** BlastTax - Analysis Error
- **Purpose:** Error handling when analysis fails
- **Layout:**
  - Error indicator
  - Error description
  - Troubleshooting steps
  - Retry CTA
  - Contact support option

### Screen 6.18 — CSED Review
- **File:** `30-csed-review.html`
- **Title:** BlastTax - CSED Review
- **Purpose:** Collection Statute Expiration Date review and timeline
- **Layout:**
  - CSED explanation
  - Per-year CSED timeline
  - Tolling events identification
  - Days remaining calculations
  - Strategy implications

---

## 7. Results & Strategy (8 screens)

### Screen 7.1 — Resolution Results Overview
- **File:** `29-results.html`
- **Title:** BlastTax - Your Resolution Options
- **Purpose:** Main results screen showing all eligible resolution paths with AI recommendations
- **Layout:**
  - Comprehensive results dashboard
  - AI-recommended resolution path (highlighted)
  - Available options with eligibility scores
  - Estimated savings per option
  - Timeline comparisons
  - Action CTAs for each option
  - Expert consultation prompt

### Screen 7.2 — Installment Agreement Detail
- **File:** `29b-resolution-detail-ia.html`
- **Title:** BlastTax - Installment Agreement
- **Purpose:** Detailed breakdown of Installment Agreement option
- **Layout:**
  - IA type recommendation (Streamlined, PPIA, Regular)
  - Monthly payment calculation
  - Total cost over time
  - Pros and cons
  - Requirements checklist
  - Apply CTA

### Screen 7.3 — Offer in Compromise Detail
- **File:** `29c-resolution-detail-oic.html`
- **Title:** BlastTax - Offer in Compromise
- **Purpose:** Detailed OIC analysis and offer amount calculation
- **Layout:**
  - RCP calculation breakdown
  - Recommended offer amount
  - Lump sum vs. periodic payment options
  - OIC eligibility factors
  - Success probability indicator
  - Apply CTA

### Screen 7.4 — Compare Options
- **File:** `29d-resolution-compare.html`
- **Title:** BlastTax - Compare Options
- **Purpose:** Side-by-side comparison of resolution options
- **Layout:**
  - Comparison table/matrix
  - Key metrics: monthly payment, total cost, timeline, success rate
  - Feature comparison checkmarks
  - AI recommendation highlight
  - Select option CTA

### Screen 7.5 — Currently Not Collectible Detail
- **File:** `29e-resolution-detail-cnc.html`
- **Title:** BlastTax - Currently Not Collectible
- **Purpose:** CNC status analysis and qualification
- **Layout:**
  - CNC qualification assessment
  - Income vs. allowable expenses analysis
  - CSED runway (time until debt expires)
  - Implications and limitations
  - Apply CTA

### Screen 7.6 — Penalty Abatement Detail
- **File:** `29f-resolution-detail-penalty.html`
- **Title:** BlastTax - Penalty Abatement
- **Purpose:** Penalty abatement analysis and eligible amounts
- **Layout:**
  - Penalty breakdown by type (FTP, FTF, accuracy)
  - Abatement eligibility per penalty
  - Estimated savings
  - Reasonable cause factors
  - First-time abatement eligibility
  - Apply CTA

### Screen 7.7 — Strategic Plays
- **File:** `29g-strategic-plays.html`
- **Title:** BlastTax - Strategic Plays
- **Purpose:** Advanced multi-option strategic recommendations
- **Layout:**
  - Combination strategy recommendations
  - Sequential play suggestions (e.g., penalty abatement + OIC)
  - Risk/reward analysis per strategy
  - Timeline visualization
  - Expert review recommendation

### Screen 7.8 — Compatibility Matrix
- **File:** `29h-compatibility-matrix.html`
- **Title:** BlastTax - Compatibility Matrix
- **Purpose:** Shows which resolution options can be combined
- **Layout:**
  - Matrix grid showing option compatibility
  - Green/red indicators for combinable options
  - Explanation of conflicts
  - Suggested combinations

---

## 8. Form Preparation (10 screens)

### Screen 8.1 — Resolution Plan
- **File:** `43-resolution-plan.html`
- **Title:** BlastTax - Your Action Plan
- **Purpose:** Actionable step-by-step plan for chosen resolution
- **Layout:**
  - Selected resolution summary
  - Step-by-step action items with status
  - Required documents checklist
  - Timeline with milestones
  - Begin Form Preparation CTA

### Screen 8.2 — Form 656 (Offer in Compromise)
- **File:** `44-form-656.html`
- **Title:** BlastTax - Form 656 (OIC)
- **Purpose:** Guided Form 656 preparation for OIC submission
- **Layout:**
  - Form section navigator
  - Pre-filled fields from analysis data
  - Offer amount with calculation basis
  - Payment terms selection
  - Required attachments checklist
  - Review and Continue CTA

### Screen 8.3 — Form 656-L (Doubt as to Liability OIC)
- **File:** `44b-form-656l.html`
- **Title:** BlastTax - Form 656-L (DATL OIC)
- **Purpose:** Form 656-L for doubt as to liability OIC variant
- **Layout:**
  - DATL-specific form fields
  - Liability dispute explanation
  - Supporting documentation
  - Legal basis entry
  - Review and Continue CTA

### Screen 8.4 — Form 9465 (Installment Agreement)
- **File:** `45-form-9465.html`
- **Title:** BlastTax - Form 9465 (IA)
- **Purpose:** Guided Form 9465 preparation for installment agreement
- **Layout:**
  - Pre-filled taxpayer information
  - Monthly payment amount
  - Payment date selection
  - Direct debit authorization
  - Streamlined vs. regular IA indicators
  - Review and Continue CTA

### Screen 8.5 — Form 433-B (Business Financials)
- **File:** `45b-form-433b.html`
- **Title:** BlastTax - Form 433-B (Business Financials)
- **Purpose:** Business financial statement for resolution applications
- **Layout:**
  - Business information sections
  - Asset inventory
  - Account receivables
  - Income and expense statement
  - Employee information
  - Review and Continue CTA

### Screen 8.6 — Form 843 (Abatement Claim)
- **File:** `46-form-843.html`
- **Title:** BlastTax - Form 843 (Abatement)
- **Purpose:** Penalty or interest abatement request form
- **Layout:**
  - Tax period and penalty type selection
  - Abatement amount
  - Reason for abatement (reasonable cause narrative)
  - Supporting documentation
  - Review and Continue CTA

### Screen 8.7 — Submission Confirmation
- **File:** `47-submission-confirm.html`
- **Title:** BlastTax - Submission Complete
- **Purpose:** Confirmation that forms have been submitted/generated
- **Layout:**
  - Success indicator
  - Submission summary
  - Document package details
  - Tracking information
  - Expected IRS response timeline
  - Next steps guidance
  - Dashboard CTA

### Screen 8.8 — Counter-Offer Response
- **File:** `47b-counter-offer.html`
- **Title:** BlastTax - IRS Counter-Offer
- **Purpose:** Handle IRS counter-offers on OIC or other negotiable resolutions
- **Layout:**
  - Original offer vs. counter-offer comparison
  - IRS reasoning
  - Response options (accept, negotiate, reject)
  - Expert consultation recommendation
  - Response deadline indicator

### Screen 8.9 — Foundational DATL (Doubt as to Liability)
- **File:** `40-foundational-datl.html`
- **Title:** BlastTax - Doubt as to Liability
- **Purpose:** DATL assessment and documentation guidance
- **Layout:**
  - DATL eligibility assessment
  - Liability dispute categories
  - Evidence requirements
  - Timeline and process explanation
  - Begin DATL application CTA

### Screen 8.10 — Plaid Bank Link
- **File:** `38-plaid-link.html`
- **Title:** BlastTax - Connect Your Bank
- **Purpose:** Bank account connection via Plaid for financial verification
- **Layout:**
  - Plaid integration interface
  - Bank selection
  - Account verification
  - Security and privacy assurance
  - Skip option

---

## 9. Case Management (3 screens)

### Screen 9.1 — Cases List
- **File:** `20-cases-list.html`
- **Title:** BlastTax - My Cases
- **Purpose:** List view of all active and resolved cases
- **Layout:**
  - Status bar
  - Sliders — filter/sort controls
  - Plus — create new case
  - **Case cards with status indicators (circle colors):**
    - Active case → 21-case-detail.html (chevron-right)
    - OIC case — Handshake icon (chevron-right)
    - IA case — Calendar Check, check indicator (chevron-right)
    - Penalty case — Eraser, Circle Check (completed)
  - Plus — new case FAB
  - Bottom navigation bar (Cases tab active)

### Screen 9.2 — Case Detail
- **File:** `21-case-detail.html`
- **Title:** BlastTax - Case #1042
- **Purpose:** Detailed case view with timeline, documents, notes, and alerts
- **Layout:**
  - Back arrow → 20-cases-list.html
  - Share Nodes — share/export case
  - Clock — case age indicator
  - **Tab navigation (switchTab):**
    - Timeline — chronological events
    - File Lines — Documents
    - Sticky Note — Notes
    - Bell — Alerts
  - **Timeline events:**
    - Exclamation Triangle — urgent items
    - Credit Card — payment events
    - Phone — IRS contact events
    - Times Circle — rejections
    - File Signature — signed documents
    - File Invoice Dollar — financial events
    - Ban — enforcement actions
    - Paper Plane — submissions
    - Exclamation Circle — warnings
  - **Action buttons:**
    - View Resolution Plan → 43-resolution-plan.html (Check Circle)
    - View Results → 29-results.html (Arrow Right)
  - Check indicators (x4) — completed milestones

### Screen 9.3 — Submission Tracker
- **File:** `22-submission-tracker.html`
- **Title:** BlastTax - Submission Tracker
- **Purpose:** Track IRS submission status and response timeline
- **Layout:**
  - Back arrow → 21-case-detail.html
  - Sync Alt — refresh status
  - Clock — last updated
  - **Progress tracker:**
    - Check (x2) — completed steps
    - Envelope — mailed/sent
    - Current status indicator
  - Lightbulb — tips and guidance
  - **FAQ section (toggleFaq, Chevron Down x3):**
    - Common processing questions
  - Headset — contact expert support
  - Bottom navigation bar

---

## 10. Expert & Handoff (12 screens)

### Screen 10.1 — Expert Landing
- **File:** `31-expert-landing.html`
- **Title:** BlastTax - Expert Help
- **Purpose:** Entry point for professional tax expert consultation
- **Layout:**
  - Expert service overview
  - Pricing information
  - Expert qualifications
  - Get Started CTA → 32-expert-pending.html

### Screen 10.2 — Expert Matching
- **File:** `32-expert-pending.html`
- **Title:** BlastTax - Expert Matching
- **Purpose:** Expert matching in progress / pending assignment
- **Layout:**
  - Matching animation
  - Estimated wait time
  - Expert qualification criteria
  - Status updates

### Screen 10.3 — Expert Agreement
- **File:** `33-expert-agreement.html`
- **Title:** BlastTax - Expert Agreement
- **Purpose:** Service agreement for expert engagement
- **Layout:**
  - Engagement terms
  - Fee structure
  - Scope of services
  - Accept Agreement CTA

### Screen 10.4 — Form 2848 Education
- **File:** `33b-form-2848-education.html`
- **Title:** BlastTax - Power of Attorney
- **Purpose:** Educate user about Form 2848 (Power of Attorney)
- **Layout:**
  - What POA means
  - What the expert can/cannot do
  - Authorization scope
  - Continue CTA

### Screen 10.5 — Expert Workspace
- **File:** `34-expert-workspace.html`
- **Title:** BlastTax - Expert Workspace
- **Purpose:** Shared workspace between user and assigned expert
- **Layout:**
  - Expert profile card
  - Case progress overview
  - Shared documents
  - Action items
  - Chat access → 35-expert-chat.html

### Screen 10.6 — Expert Chat
- **File:** `35-expert-chat.html`
- **Title:** BlastTax - Expert Chat
- **Purpose:** Direct messaging with assigned tax expert
- **Layout:**
  - Chat message thread
  - File attachment capability
  - Message input
  - Expert availability indicator

### Screen 10.7 — Expert Bridge
- **File:** `expert-bridge.html`
- **Title:** BlastTax - Get Expert Help
- **Purpose:** Bridge/routing screen for expert consultation access
- **Layout:**
  - Expert help overview
  - Start consultation options
  - Navigation to expert flow

### Screen 10.8 — Handoff Intake
- **File:** `48-handoff-intake.html`
- **Title:** BlastTax - Expert Handoff
- **Purpose:** Initiate case handoff to tax professional
- **Layout:**
  - Case summary for handoff
  - Handoff preferences
  - Urgency level
  - Continue to document package CTA

### Screen 10.9 — Document Package
- **File:** `49-handoff-document-package.html`
- **Title:** BlastTax - Document Package
- **Purpose:** Compile and review document package for expert
- **Layout:**
  - Generated documents list
  - Analysis results summary
  - Financial statements
  - Supporting documentation
  - Send to Expert CTA

### Screen 10.10 — Expert Review
- **File:** `50-handoff-expert-review.html`
- **Title:** BlastTax - Expert Review
- **Purpose:** Expert reviews submitted case package
- **Layout:**
  - Review status
  - Expert notes
  - Questions for client
  - Timeline estimate

### Screen 10.11 — Expert Recommendation
- **File:** `51-expert-recommendation.html`
- **Title:** BlastTax - Expert Recommendation
- **Purpose:** Expert's professional recommendation based on case review
- **Layout:**
  - Expert's recommended strategy
  - Reasoning and analysis
  - Fee estimate for engagement
  - Accept/Modify options

### Screen 10.12 — Handoff Acceptance
- **File:** `52-handoff-acceptance.html`
- **Title:** BlastTax - Accept & Authorize
- **Purpose:** Finalize expert engagement with authorization
- **Layout:**
  - Engagement summary
  - Authorization agreements
  - Payment authorization
  - POA consent
  - Confirm & Authorize CTA

---

## 11. Penalty & Relief (10 screens)

### Screen 11.1 — Penalty Abatement Center
- **File:** `36-penalty-abatement.html`
- **Title:** BlastTax - Penalty Relief
- **Purpose:** Penalty relief hub with multiple abatement pathways
- **Layout:**
  - Penalty types overview
  - Eligible abatement methods
  - First-Time Abatement check
  - Reasonable Cause assessment
  - Apply CTA for each type

### Screen 11.2 — Form 8857 (Innocent Spouse)
- **File:** `36b-form-8857.html`
- **Title:** BlastTax - Form 8857 Innocent Spouse
- **Purpose:** Innocent spouse relief application
- **Layout:**
  - Eligibility questionnaire
  - Spouse tax liability details
  - Relief type selection
  - Supporting narrative
  - Submit CTA

### Screen 11.3 — Form 12153 (CDP Hearing)
- **File:** `36c-form-12153.html`
- **Title:** BlastTax - Form 12153 CDP Hearing
- **Purpose:** Collection Due Process hearing request
- **Layout:**
  - CDP eligibility check
  - Lien/levy notice details
  - Hearing request justification
  - Alternative resolution proposals
  - Submit CTA

### Screen 11.4 — Statutory Exception
- **File:** `36d-penalty-statutory.html`
- **Title:** BlastTax - Statutory Exception
- **Purpose:** Penalty relief via statutory exception provisions
- **Layout:**
  - Statutory exception categories
  - Applicable code sections
  - Evidence requirements
  - Guided narrative builder
  - Submit CTA

### Screen 11.5 — Administrative Waiver
- **File:** `36e-penalty-admin-waiver.html`
- **Title:** BlastTax - Administrative Waiver
- **Purpose:** First-Time Abatement and administrative waiver requests
- **Layout:**
  - FTA eligibility verification
  - Compliance history check
  - Waiver amount calculation
  - Automatic request generation
  - Submit CTA

### Screen 11.6 — Disaster Relief
- **File:** `36f-penalty-disaster.html`
- **Title:** BlastTax - Disaster Relief
- **Purpose:** Penalty relief for federally declared disaster areas
- **Layout:**
  - Disaster declaration lookup
  - Affected tax period identification
  - FEMA disaster number
  - Eligible relief provisions
  - Automatic penalty calculation
  - Submit CTA

### Screen 11.7 — Combat Zone / Military Relief
- **File:** `36g-penalty-combat-zone.html`
- **Title:** BlastTax - Military Tax Relief
- **Purpose:** Tax relief provisions for military/combat zone deployment
- **Layout:**
  - Service period verification
  - Combat zone designation
  - Deadline extensions
  - Tax forgiveness provisions
  - Submit CTA

### Screen 11.8 — IRS Error Relief
- **File:** `36h-penalty-irs-error.html`
- **Title:** BlastTax - IRS Error Relief
- **Purpose:** Penalty abatement due to IRS errors or incorrect advice
- **Layout:**
  - IRS error type identification
  - Written advice documentation
  - Erroneous action evidence
  - Relief request generation
  - Submit CTA

### Screen 11.9 — Other Relief Options
- **File:** `37-other-relief.html`
- **Title:** BlastTax - Other Relief Options
- **Purpose:** Additional relief pathways not covered by main options
- **Layout:**
  - Equitable relief
  - Separation of liability
  - Collection alternatives
  - State-specific relief
  - Expert referral CTA

### Screen 11.10 — CNC Guidance
- **File:** `37b-cnc-guidance.html`
- **Title:** BlastTax - CNC Guidance
- **Purpose:** Currently Not Collectible status guidance and application help
- **Layout:**
  - CNC qualification criteria
  - Financial hardship documentation
  - Application process steps
  - Duration and implications
  - Apply CTA

---

## 12. Advanced Relief (5 screens)

### Screen 12.1 — CSED Tolling Calculator
- **File:** `76-csed-tolling-calc.html`
- **Title:** BlastTax - CSED Calculator
- **Purpose:** Calculate CSED with tolling events factored in
- **Layout:**
  - Assessment date entry per tax year
  - Tolling event identification (OIC pending, bankruptcy, overseas, etc.)
  - Adjusted CSED calculation
  - Days remaining display
  - Strategic implications

### Screen 12.2 — Injured Spouse Relief
- **File:** `77-injured-spouse.html`
- **Title:** BlastTax - Injured Spouse Relief
- **Purpose:** Form 8379 injured spouse allocation guidance
- **Layout:**
  - Injured spouse eligibility check
  - Refund allocation calculation
  - Form 8379 preparation
  - Filing instructions
  - Submit CTA

### Screen 12.3 — Audit Reconsideration
- **File:** `78-audit-recon.html`
- **Title:** BlastTax - Audit Reconsideration
- **Purpose:** Request reconsideration of prior audit results
- **Layout:**
  - Audit reconsideration eligibility
  - Original assessment details
  - New evidence documentation
  - Reconsideration request letter
  - Submit CTA

### Screen 12.4 — Amended Return
- **File:** `79-amended-return.html`
- **Title:** BlastTax - Amended Return
- **Purpose:** Form 1040-X amended return preparation
- **Layout:**
  - Original return comparison
  - Changes and corrections
  - Updated calculations
  - Form 1040-X generation
  - Submit CTA

### Screen 12.5 — Lien & Levy Release
- **File:** `80-lien-levy-release.html`
- **Title:** BlastTax - Liens & Levies
- **Purpose:** Request lien withdrawal, subordination, or levy release
- **Layout:**
  - Active lien/levy identification
  - Release/withdrawal eligibility
  - Required documentation
  - Request types (withdrawal, subordination, discharge)
  - Submit CTA

---

## 13. Edge Cases (6 screens)

### Screen 13.1 — Trust Fund Recovery Penalty
- **File:** `70-tfrp-detail.html`
- **Title:** BlastTax - Trust Fund Recovery Penalty
- **Purpose:** TFRP assessment details and defense options
- **Layout:**
  - TFRP explanation
  - Responsible person analysis
  - Willfulness assessment
  - Defense strategies
  - Expert referral CTA

### Screen 13.2 — Substitute for Return Dispute
- **File:** `71-sfr-dispute.html`
- **Title:** BlastTax - Substitute for Return
- **Purpose:** Dispute IRS-filed substitute for return (SFR)
- **Layout:**
  - SFR explanation
  - Dispute options
  - Filing original return guidance
  - Potential tax reduction calculation
  - File original return CTA

### Screen 13.3 — FBAR Penalties
- **File:** `72-fbar-penalties.html`
- **Title:** BlastTax - FBAR Penalties
- **Purpose:** Foreign bank account reporting penalty assessment
- **Layout:**
  - FBAR penalty types (willful vs. non-willful)
  - Account details
  - Reasonable cause arguments
  - Streamlined filing procedures
  - Expert referral CTA

### Screen 13.4 — Deceased Taxpayer
- **File:** `73-deceased-taxpayer.html`
- **Title:** BlastTax - Deceased Taxpayer
- **Purpose:** Tax resolution for estates of deceased taxpayers
- **Layout:**
  - Personal representative verification
  - Estate tax obligations
  - Relief options for estates
  - Required documentation
  - Filing requirements

### Screen 13.5 — Military SCRA Protections
- **File:** `74-military-scra.html`
- **Title:** BlastTax - Military Protections
- **Purpose:** Servicemembers Civil Relief Act tax protections
- **Layout:**
  - SCRA eligibility verification
  - Interest rate cap provisions
  - Collection activity suspension
  - State tax domicile rules
  - Apply protections CTA

### Screen 13.6 — Revenue Officer Assigned
- **File:** `75-revenue-officer.html`
- **Title:** BlastTax - Revenue Officer Assigned
- **Purpose:** Guidance when an IRS revenue officer is assigned to case
- **Layout:**
  - Revenue officer process explanation
  - Rights and protections
  - Communication guidelines
  - Escalation options
  - Urgent expert referral CTA

---

## 14. Tools & Data (3 screens)

### Screen 14.1 — Transcript Codes Reference
- **File:** `39-transcript-codes.html`
- **Title:** BlastTax - Transcript Codes
- **Purpose:** IRS transcript code lookup and interpretation tool
- **Layout:**
  - Searchable code database
  - Code explanations with plain-language descriptions
  - Code groupings by category
  - Impact assessment per code
  - Related resolution guidance

### Screen 14.2 — Passport Certification
- **File:** `81-passport-cert.html`
- **Title:** BlastTax - Passport Certification
- **Purpose:** IRS passport certification (seriously delinquent tax debt) status and resolution
- **Layout:**
  - Certification status check
  - Threshold amount verification
  - Decertification requirements
  - Resolution options to clear certification
  - Urgency indicators

### Screen 14.3 — Plaid Bank Connection
- **File:** `38-plaid-link.html`
- **Title:** BlastTax - Connect Your Bank
- **Purpose:** Secure bank account connection for financial verification
- **Layout:**
  - Plaid integration widget
  - Bank search and selection
  - Account authentication
  - Data security assurance
  - Skip / Connect CTA

---

## 15. Post-Submission (7 screens)

### Screen 15.1 — IA Post-Submission Status
- **File:** `60-post-submission-ia.html`
- **Title:** BlastTax - IA Status
- **Purpose:** Track installment agreement submission status
- **Layout:**
  - Submission confirmation details
  - IRS processing timeline
  - Expected response date
  - Payment start guidance
  - Status refresh capability

### Screen 15.2 — OIC Post-Submission Status
- **File:** `61-post-submission-oic.html`
- **Title:** BlastTax - OIC Status
- **Purpose:** Track offer in compromise submission status
- **Layout:**
  - OIC submission details
  - Processing timeline (6-24 months typical)
  - Required payments during processing
  - Status updates
  - Contact information for OIC unit

### Screen 15.3 — IA Default Warning
- **File:** `62-failure-ia-default.html`
- **Title:** BlastTax - IA Default
- **Purpose:** Handle installment agreement default/breach
- **Layout:**
  - Default reason identification
  - Cure period information
  - Reinstatement options
  - Alternative resolution paths
  - Urgent action CTAs

### Screen 15.4 — OIC Rejection / Decision
- **File:** `63-failure-oic-rejection.html`
- **Title:** BlastTax - OIC Decision
- **Purpose:** Handle OIC rejection and appeal options
- **Layout:**
  - Rejection reason details
  - Appeal rights and deadlines
  - Resubmission guidance
  - Alternative resolution options
  - Expert consultation CTA

### Screen 15.5 — CNC Post-Submission Status
- **File:** `64-post-submission-cnc.html`
- **Title:** BlastTax - CNC Status
- **Purpose:** Track Currently Not Collectible status
- **Layout:**
  - CNC approval confirmation
  - Annual review expectations
  - Income monitoring guidance
  - CSED countdown
  - Status change alerts

### Screen 15.6 — CNC Removal Warning
- **File:** `65-failure-cnc-removal.html`
- **Title:** BlastTax - CNC Removal
- **Purpose:** Handle CNC status removal by IRS
- **Layout:**
  - Removal reason (income increase, etc.)
  - Financial review request
  - Alternative resolution options
  - Reinstatement guidance
  - Expert consultation CTA

### Screen 15.7 — Penalty Abatement Denial
- **File:** `66-failure-penalty-denial.html`
- **Title:** BlastTax - Penalty Abatement Denied
- **Purpose:** Handle penalty abatement denial and appeals
- **Layout:**
  - Denial reason details
  - Appeal options (IRS Appeals, Tax Court)
  - Alternative penalty relief paths
  - Resubmission with additional evidence
  - Expert consultation CTA

### Additional Post-Submission Screens

### Screen 15.8 — Resolution Switching
- **File:** `67-resolution-switching.html`
- **Title:** BlastTax - Resolution Switching
- **Purpose:** Guide users through changing resolution strategy
- **Layout:**
  - Current resolution status
  - Alternative options comparison
  - Switching implications
  - New application requirements
  - Confirm Switch CTA

---

## Appendix: Complete Screen File Index

| # | Screen ID | File | Section |
|---|-----------|------|---------|
| 1 | 00 | 00-loading-skeleton.html | App Launch |
| 2 | 01 | 01-splash.html | App Launch |
| 3 | 02 | 02-login.html | App Launch |
| 4 | 02b | 02b-register.html | App Launch |
| 5 | 02c | 02c-email-verify.html | App Launch |
| 6 | 02d | 02d-password-reset.html | App Launch |
| 7 | 03 | 03-onboarding-welcome.html | Onboarding |
| 8 | 04 | 04-onboarding-situation.html | Onboarding |
| 9 | 05 | 05-onboarding-name.html | Onboarding |
| 10 | 06 | 06-onboarding-dob.html | Onboarding |
| 11 | 07 | 07-onboarding-email.html | Onboarding |
| 12 | 08 | 08-onboarding-filing.html | Onboarding |
| 13 | 08b | 08b-onboarding-spouse.html | Onboarding |
| 14 | 08c | 08c-onboarding-dependents.html | Onboarding |
| 15 | 08d | 08d-onboarding-income.html | Onboarding |
| 16 | 08e | 08e-onboarding-business.html | Onboarding |
| 17 | 09 | 09-onboarding-address.html | Onboarding |
| 18 | 10 | 10-dashboard.html | Dashboard & Core |
| 19 | 11 | 11-resolution-center.html | Dashboard & Core |
| 20 | 12 | 12-ai-chat.html | Dashboard & Core |
| 21 | 13 | 13-learn.html | Dashboard & Core |
| 22 | 13b | 13b-learn-article.html | Dashboard & Core |
| 23 | 14 | 14-billing.html | Account & Billing |
| 24 | 14b | 14b-billing-plans.html | Account & Billing |
| 25 | 14c | 14c-billing-agreements.html | Account & Billing |
| 26 | 14d | 14d-billing-invoices.html | Account & Billing |
| 27 | 14e | 14e-contracts.html | Account & Billing |
| 28 | 14f | 14f-payment-portal.html | Account & Billing |
| 29 | 14g | 14g-checkout.html | Account & Billing |
| 30 | 14h | 14h-upgrade-confirm.html | Account & Billing |
| 31 | 14i | 14i-payment-success.html | Account & Billing |
| 32 | 14j | 14j-payment-methods.html | Account & Billing |
| 33 | 14k | 14k-add-payment.html | Account & Billing |
| 34 | 14l | 14l-cancel-subscription.html | Account & Billing |
| 35 | 14m | 14m-cancel-confirmed.html | Account & Billing |
| 36 | 14n | 14n-payment-failed.html | Account & Billing |
| 37 | 14o | 14o-trial-active.html | Account & Billing |
| 38 | 15 | 15-account.html | Account & Billing |
| 39 | 15b | 15b-account-edit.html | Account & Billing |
| 40 | 16 | 16-faq.html | Account & Billing |
| 41 | 17 | 17-paywall.html | Account & Billing |
| 42 | 53 | 53-settings.html | Account & Billing |
| 43 | 18 | 18-tax-filing.html | Tax Filing |
| 44 | 19 | 19-tax-filing-personal.html | Tax Filing |
| 45 | 19b | 19b-tax-filing-taxpayer.html | Tax Filing |
| 46 | 19c | 19c-tax-filing-security.html | Tax Filing |
| 47 | 19d | 19d-income-checklist.html | Tax Filing |
| 48 | 19e | 19e-w2-entry.html | Tax Filing |
| 49 | 19e2 | 19e2-other-income.html | Tax Filing |
| 50 | 19e3 | 19e3-state-filing.html | Tax Filing |
| 51 | 19f | 19f-tax-deductions.html | Tax Filing |
| 52 | 19g | 19g-tax-credits.html | Tax Filing |
| 53 | 19h | 19h-tax-review.html | Tax Filing |
| 54 | 19i | 19i-filing-success.html | Tax Filing |
| 55 | 23 | 23-analysis-type.html | Resolution Analysis |
| 56 | 24 | 24-analysis-welcome.html | Resolution Analysis |
| 57 | 25 | 25-screening.html | Resolution Analysis |
| 58 | 25b | 25b-screening-result.html | Resolution Analysis |
| 59 | 25c | 25c-penalty-screening.html | Resolution Analysis |
| 60 | 25d | 25d-household-info.html | Resolution Analysis |
| 61 | 25e | 25e-transcript-upload.html | Resolution Analysis |
| 62 | 25f | 25f-compliance-check.html | Resolution Analysis |
| 63 | 25g | 25g-business-screening.html | Resolution Analysis |
| 64 | 25h | 25h-situation-screening.html | Resolution Analysis |
| 65 | 26 | 26-case-info.html | Resolution Analysis |
| 66 | 26b | 26b-case-info-review.html | Resolution Analysis |
| 67 | 27 | 27-assets.html | Resolution Analysis |
| 68 | 28 | 28-income-expenses.html | Resolution Analysis |
| 69 | 41 | 41-final-verification.html | Resolution Analysis |
| 70 | 42 | 42-analysis-processing.html | Resolution Analysis |
| 71 | 42b | 42b-analysis-error.html | Resolution Analysis |
| 72 | 30 | 30-csed-review.html | Resolution Analysis |
| 73 | 29 | 29-results.html | Results & Strategy |
| 74 | 29b | 29b-resolution-detail-ia.html | Results & Strategy |
| 75 | 29c | 29c-resolution-detail-oic.html | Results & Strategy |
| 76 | 29d | 29d-resolution-compare.html | Results & Strategy |
| 77 | 29e | 29e-resolution-detail-cnc.html | Results & Strategy |
| 78 | 29f | 29f-resolution-detail-penalty.html | Results & Strategy |
| 79 | 29g | 29g-strategic-plays.html | Results & Strategy |
| 80 | 29h | 29h-compatibility-matrix.html | Results & Strategy |
| 81 | 43 | 43-resolution-plan.html | Form Preparation |
| 82 | 44 | 44-form-656.html | Form Preparation |
| 83 | 44b | 44b-form-656l.html | Form Preparation |
| 84 | 45 | 45-form-9465.html | Form Preparation |
| 85 | 45b | 45b-form-433b.html | Form Preparation |
| 86 | 46 | 46-form-843.html | Form Preparation |
| 87 | 47 | 47-submission-confirm.html | Form Preparation |
| 88 | 47b | 47b-counter-offer.html | Form Preparation |
| 89 | 40 | 40-foundational-datl.html | Form Preparation |
| 90 | 38 | 38-plaid-link.html | Form Preparation |
| 91 | 20 | 20-cases-list.html | Case Management |
| 92 | 21 | 21-case-detail.html | Case Management |
| 93 | 22 | 22-submission-tracker.html | Case Management |
| 94 | 31 | 31-expert-landing.html | Expert & Handoff |
| 95 | 32 | 32-expert-pending.html | Expert & Handoff |
| 96 | 33 | 33-expert-agreement.html | Expert & Handoff |
| 97 | 33b | 33b-form-2848-education.html | Expert & Handoff |
| 98 | 34 | 34-expert-workspace.html | Expert & Handoff |
| 99 | 35 | 35-expert-chat.html | Expert & Handoff |
| 100 | EB | expert-bridge.html | Expert & Handoff |
| 101 | 48 | 48-handoff-intake.html | Expert & Handoff |
| 102 | 49 | 49-handoff-document-package.html | Expert & Handoff |
| 103 | 50 | 50-handoff-expert-review.html | Expert & Handoff |
| 104 | 51 | 51-expert-recommendation.html | Expert & Handoff |
| 105 | 52 | 52-handoff-acceptance.html | Expert & Handoff |
| 106 | 36 | 36-penalty-abatement.html | Penalty & Relief |
| 107 | 36b | 36b-form-8857.html | Penalty & Relief |
| 108 | 36c | 36c-form-12153.html | Penalty & Relief |
| 109 | 36d | 36d-penalty-statutory.html | Penalty & Relief |
| 110 | 36e | 36e-penalty-admin-waiver.html | Penalty & Relief |
| 111 | 36f | 36f-penalty-disaster.html | Penalty & Relief |
| 112 | 36g | 36g-penalty-combat-zone.html | Penalty & Relief |
| 113 | 36h | 36h-penalty-irs-error.html | Penalty & Relief |
| 114 | 37 | 37-other-relief.html | Penalty & Relief |
| 115 | 37b | 37b-cnc-guidance.html | Penalty & Relief |
| 116 | 76 | 76-csed-tolling-calc.html | Advanced Relief |
| 117 | 77 | 77-injured-spouse.html | Advanced Relief |
| 118 | 78 | 78-audit-recon.html | Advanced Relief |
| 119 | 79 | 79-amended-return.html | Advanced Relief |
| 120 | 80 | 80-lien-levy-release.html | Advanced Relief |
| 121 | 70 | 70-tfrp-detail.html | Edge Cases |
| 122 | 71 | 71-sfr-dispute.html | Edge Cases |
| 123 | 72 | 72-fbar-penalties.html | Edge Cases |
| 124 | 73 | 73-deceased-taxpayer.html | Edge Cases |
| 125 | 74 | 74-military-scra.html | Edge Cases |
| 126 | 75 | 75-revenue-officer.html | Edge Cases |
| 127 | 39 | 39-transcript-codes.html | Tools & Data |
| 128 | 81 | 81-passport-cert.html | Tools & Data |
| 129 | 38 | 38-plaid-link.html | Tools & Data |
| 130 | 60 | 60-post-submission-ia.html | Post-Submission |
| 131 | 61 | 61-post-submission-oic.html | Post-Submission |
| 132 | 62 | 62-failure-ia-default.html | Post-Submission |
| 133 | 63 | 63-failure-oic-rejection.html | Post-Submission |
| 134 | 64 | 64-post-submission-cnc.html | Post-Submission |
| 135 | 65 | 65-failure-cnc-removal.html | Post-Submission |
| 136 | 66 | 66-failure-penalty-denial.html | Post-Submission |

---

*End of Wireframe Specification — BlastTax v5.0 "Precision Trust"*
*136 screens documented across 15 sections*
*Generated from prototype source files: March 2026*
