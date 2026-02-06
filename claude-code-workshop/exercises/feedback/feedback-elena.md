# Website Redesign Feedback - Elena Vasquez, Product Designer

**Date:** October 20, 2024

## Overview

I've spent the last three days really diving into the redesign prototype. Overall impression: strong aesthetic foundation, but some significant UX issues that need resolution before launch. I'm breaking this down by specific design considerations.

## Visual Design Assessment

**Typography**
The font choices are solid - Inter for UI elements and Merriweather for longform content works well. However, there are hierarchy issues. We're using too many font weights (6 different weights!) which creates visual noise rather than clarity. I'd recommend consolidating to 3 weights maximum: regular for body, semibold for subheadings, bold for headings.

Line height is too tight in several sections, particularly the feature comparison table. 1.4 minimum for body text, currently we're at 1.3 in places. This impacts readability significantly, especially for users with dyslexia or visual processing challenges.

**Color System**
Love the expanded color palette, but we need better definition of when to use each variant. Right now there's inconsistency - CTAs are using primary-600 on some pages, primary-700 on others. This erodes brand consistency and creates maintenance headaches. We need a documented color system with clear use cases.

Also concern about contrast ratios. I ran the palette through a contrast checker and several combinations fail WCAG AA standards. The light blue on white background tests at 3.2:1 (needs 4.5:1 minimum). This affects accessibility and could expose us to compliance issues.

**Spacing System**
The 8-point grid system is good in theory but not consistently applied. Some elements use 12px padding, others use 16px, some use 20px. This creates a subtle sense of "off-ness" that users won't consciously notice but will feel. We should strictly adhere to multiples of 8 (8, 16, 24, 32, 40, etc.).

## User Experience Concerns

**Information Architecture**
The navigation structure is cleaner than current site (good!) but we're still hiding important content too deep. The pricing page is 3 clicks from homepage - should be 1 click maximum. Customer stories are buried in a dropdown menu - these should be more prominent given how much they influence purchasing decisions.

Breadcrumb navigation is missing entirely. Users need orientation cues, especially on deeper pages. Without breadcrumbs, people feel lost and are more likely to bounce.

**Interaction Patterns**
Several inconsistencies in how interactive elements behave:
- Some buttons have hover states, others don't
- Link styles vary across sections (underlined vs. not underlined)
- Modal windows have different close behaviors (X button vs. click outside vs. ESC key - should support all three everywhere)
- Form validation feedback is inconsistent (some inline, some at top of form)

These inconsistencies create cognitive load. Users have to re-learn patterns on each page rather than building mental models.

**Mobile UX (Critical)**
This is my biggest concern. The mobile experience feels like a desktop site that was squeezed into a smaller viewport rather than a truly mobile-first design.

Specific issues:
- Touch targets are too small (many buttons are 36x36px, should be 44x44px minimum)
- Horizontal scrolling required on several components (big no-no)
- Navigation menu covers 70% of screen when opened, overwhelming
- Form inputs don't trigger appropriate mobile keyboards (numeric fields should show number pad, email should show @ symbol)
- Images load full desktop resolution then scale down, wasting bandwidth
- Tap interactions don't have visual feedback (no pressed state)

I tested on iPhone 12, Samsung Galaxy S21, and iPad. Problems exist across all devices. 71% of our traffic is mobile. We cannot launch with the mobile experience in this state.

**Accessibility (Urgent)**
Beyond color contrast issues mentioned above:

- No skip-to-main-content link for keyboard users
- Focus indicators are barely visible (2px outline isn't enough)
- Icon-only buttons lack aria-labels (screen readers can't interpret them)
- Dynamic content changes don't announce to screen readers
- Carousel auto-advances without pause button (WCAG violation)
- Video doesn't have captions
- Form error messages not associated with inputs programmatically

We could face legal issues if we launch without fixing these. More importantly, we're excluding users with disabilities from accessing our product.

**User Flow Friction**
I mapped the primary user journeys and found several friction points:

*Journey to Trial Signup:*
Homepage → Value Prop (good) → Features (okay) → Pricing (hidden!) → Signup Form (way too long) → Email Verification (breaks flow)

That's too many steps with too much friction. Compare to competitors who do: Homepage → CTA → Email + Password → In product. We're adding 3+ extra steps.

*Journey to Find Information:*
Search functionality is present but poorly executed. Tested 15 common queries, only 6 returned relevant results. Search should be AI-powered or at minimum have better indexing and relevance scoring.

## What's Working Well

Don't want to be all negative - several things are really strong:

- The homepage hero section is compelling and clear
- Customer logo bar adds instant credibility
- Feature illustrations are beautiful and explanatory
- Footer is well-organized and comprehensive
- Loading states and micro-interactions are thoughtful
- Error pages (404, 500) are friendly and helpful

## Recommendations

**Must Fix Before Launch:**
1. Mobile experience overhaul (2-3 week effort)
2. Accessibility compliance (1-2 week audit + fixes)
3. Contrast ratio corrections (2 days)
4. Consistent spacing system application (3-4 days)
5. Touch target size increases (1 day)

**Should Fix Before Launch:**
1. Typography hierarchy cleanup (2 days)
2. Interaction pattern consistency (3 days)
3. Navigation structure improvements (1 week)
4. Form flow simplification (3 days)

**Nice to Have (Post-Launch):**
1. Advanced search functionality
2. Personalized content based on user segment
3. Progressive disclosure for complex features
4. A/B testing framework for optimization

## Testing Recommendation

We need real user feedback before launch. I'd recommend:
- 5 moderated usability sessions with target users
- Accessibility audit by external firm
- Mobile-specific testing on various devices
- Heat mapping first 2 weeks post-launch to identify issues

Happy to lead these testing efforts if approved.

## Timeline Thoughts

Realistically, we need 4-6 weeks to address the must-fix items properly. I know there's pressure to launch quickly, but shipping something that frustrates users is worse than delaying. We only get one chance at a first impression with this redesign.

Let's do it right rather than fast.
