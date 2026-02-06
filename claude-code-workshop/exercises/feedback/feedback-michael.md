# Website Redesign Feedback - Michael Torres, Head of Engineering

**Date:** October 20, 2024

## Technical Review

Reviewed staging site. Multiple issues need addressing before launch.

**Performance:**
- Homepage loads in 4.8s (target is <2s)
- 47 HTTP requests on initial load - way too many
- Images not optimized - some are 2-3MB uncompressed
- No lazy loading implemented
- JavaScript bundle is 850KB - needs code splitting
- Mobile performance score: 42/100 (unacceptable)

**Technical Debt:**
- Using 4 different JavaScript libraries for simple animations - massive overkill
- jQuery still in the codebase (we don't need this anymore)
- CSS isn't minified
- No CDN configured for static assets
- Missing HTTP/2 support

**Browser Compatibility:**
- Broken layout in Safari on older iOS (pre-iOS 14)
- Some animations janky in Firefox
- IE11 completely broken (okay maybe we don't care, but should document)

**Accessibility:**
- WCAG AA compliance questionable
- Keyboard navigation issues on several pages
- Color contrast fails on CTA buttons (tested with WebAIM tool)
- Screen reader support not tested

**Security:**
- Forms missing CSRF protection
- No rate limiting on contact form (spam risk)
- Some external scripts loaded over HTTP not HTTPS
- Content Security Policy not configured

**Infrastructure Concerns:**
- Current hosting won't handle the asset load
- Need to upgrade to tier 2 plan minimum ($180/mo vs current $45/mo)
- Database queries not optimized - seeing N+1 issues on blog pages
- No caching layer implemented

**Mobile Issues:**
- Images sized for desktop, not responsive
- Touch targets too small (buttons are 38px, should be 44px minimum)
- Viewport meta tag misconfigured
- Mobile hamburger menu has JS errors in console

## Visual Design Trade-offs

The design looks nice but it comes at a performance cost. All those animations and high-res images are killing load time. We need to find a balance between aesthetics and performance. Right now we're way too heavy on the visual side.

Also - we're adding complexity for features that 90% of users won't even notice. Do we really need parallax scrolling? It looks cool but adds 180KB of JS.

## Recommendation

Don't launch until we fix performance. Current site is faster than the new one. That's a problem. If we launch this as-is, bounce rate will increase. Guaranteed.

Minimum requirements before launch:
1. Get load time under 2.5s
2. Fix mobile performance (target 70+ score)
3. Reduce image sizes by 60%
4. Implement lazy loading
5. Remove unnecessary JS libraries

Timeline: 2-3 weeks of optimization work needed.
