# Security & Technical Vulnerabilities Audit

**Date:** July 6, 2026  
**Site:** retiringinthailand.com (Static HTML)

---

## CRITICAL ISSUES (Fix Immediately)

### 1. ⚠️ FORMSPREE FORM NOT CONFIGURED

**Severity:** HIGH  
**File:** `contact.html` (Line 263)  
**Issue:**

```html
action="https://formspree.io/f/YOUR_FORM_ID"
<!-- ❌ PLACEHOLDER NOT REPLACED -->
```

**Impact:**

- Contact form doesn't work
- Users can't send messages
- Lost business inquiries

**Fix:**

1. Sign up at https://formspree.io (free tier available)
2. Create a new form
3. Copy your form ID (e.g., `mzyxqkzo`)
4. Replace `YOUR_FORM_ID` with your actual ID

**Example:**

```html
action="https://formspree.io/f/mzyxqkzo"
```

---

### 2. ⚠️ ADSENSE SLOT IDS NOT CONFIGURED

**Severity:** HIGH  
**Files:**

- `visa.html` (Line 481)
- `locations.html` (Line 626)
- `why-thailand.html` (Line 451)
- `tools/cost-calculator.html` (Line ???)
- `tools/hospital-directory.html` (Line ???)

**Issue:**

```html
<div class="adsbygoogle" data-ad-slot="XXXXXXXXXX"></div>
<!-- ❌ PLACEHOLDER -->
```

**Impact:**

- AdSense ads don't display
- No ad revenue generated
- Wasted monetization opportunity

**Fix:**

1. Go to Google AdSense account
2. Find your ad unit slot IDs (each ad should have unique ID)
3. Replace `XXXXXXXXXX` with actual slot IDs (typically numeric: `1234567890`)

**Example:**

```html
<div class="adsbygoogle" data-ad-slot="1234567890"></div>
```

---

## HIGH PRIORITY ISSUES

### 3. 🔗 INTERNAL LINKS TO VISA.HTML (Requested Removal)

**Severity:** HIGH  
**Files affected:** 11 pages

**Issue:** Site navigation and internal links reference visa.html across:

- Navigation menus (all pages)
- Homepage hero CTA
- Blog post links
- Guide pages

**Files with visa.html links:**

1. `index.html` - Multiple references in hero, features, schema
2. `about.html` - Navigation link
3. `blog.html` - Navigation link
4. `contact.html` - Navigation link + form
5. `hub.html` - Navigation link
6. `why-thailand.html` - Navigation link
7. `locations.html` - Navigation link
8. `privacy.html` - Navigation link
9. `terms.html` - Navigation link
10. `guides/healthcare-thailand.html` - Navigation link
11. `tools/cost-calculator.html` - Navigation link
12. `tools/hospital-directory.html` - Navigation link

**Impact:**

- 404 errors for users clicking visa links
- Poor user experience
- SEO impact (broken internal links)
- Sitemap.xml includes dead page

**Fix:** Remove all references (see IMPLEMENTATION below)

---

### 4. 📄 SITEMAP.XML INCLUDES VISA.HTML

**Severity:** HIGH  
**File:** `sitemap.xml` (Line 35-40)

**Issue:**

```xml
<url>
  <loc>https://retiringinthailand.com/visa.html</loc>
  <lastmod>2026-02-02</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.9</priority>
</url>
```

**Impact:**

- Search engines crawl non-existent page
- 404 errors in Google Search Console
- SEO penalties for crawl waste

**Fix:** Remove visa.html entry from sitemap

---

### 5. 🔍 META TAGS & KEYWORDS REFERENCE VISA

**Severity:** MEDIUM-HIGH  
**Files:** index.html and others

**Issue:**

- Title tags mention "Visas"
- Meta descriptions mention "visas"
- Keywords include "Thailand retirement visa", "O-A visa", etc.

**Example from index.html:**

```html
<meta name="description" content="...covering visas, healthcare..." />
<meta name="keywords" content="...Thailand retirement visa, O-A visa..." />
```

**Impact:**

- Users search for visa content and find broken page
- SEO confusion (meta says visa content exists)
- User frustration

**Fix:** Update meta tags to remove visa references

---

## MEDIUM PRIORITY ISSUES

### 6. 🗂️ VISA.HTML FILE EXISTS BUT UNUSED

**Severity:** MEDIUM  
**File:** `visa.html` (entire file ~500+ lines)

**Issue:** File still exists on server after removal from navigation

**Impact:**

- Dead weight (bandwidth, storage)
- Could be accidentally linked
- Maintenance burden

**Fix:** Delete `visa.html` after all references removed

---

### 7. 📱 MISSING SECURITY HEADERS (Server-side)

**Severity:** MEDIUM  
**Issue:** Static site lacks security headers

**Missing Headers:**

- `X-Content-Type-Options: nosniff` (prevent MIME-type sniffing)
- `X-Frame-Options: DENY` (clickjacking protection)
- `X-XSS-Protection: 1; mode=block` (legacy XSS protection)
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` (formerly Feature-Policy)
- `Content-Security-Policy` (CSP)
- `Strict-Transport-Security` (HSTS)

**Fix (if using GitHub Pages/Netlify):**
Create `_headers` file or configure in hosting platform:

```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' *.googletagmanager.com www.googletagmanager.com; img-src 'self' *.unsplash.com images.unsplash.com *.gstatic.com *.googleapis.com;
```

---

### 8. 🔐 NO HTTPS ENFORCEMENT

**Severity:** MEDIUM  
**Issue:** No redirect from HTTP to HTTPS (if applicable)

**Fix:** Ensure hosting forces HTTPS. If using GitHub Pages or Netlify, this is automatic. Verify in hosting settings.

---

### 9. 📊 GOOGLE ANALYTICS UNVERIFIED

**Severity:** MEDIUM  
**Issue:** GA4 property ID may not be verified in Google Search Console

**ID:** `G-MQD603YK7V`

**Fix:**

1. Go to Google Search Console
2. Verify property with GA4 ID
3. Ensure data collection working

---

### 10. 🖼️ EXTERNAL IMAGE DEPENDENCIES

**Severity:** MEDIUM  
**Issue:** Site relies on Unsplash images (third-party CDN)

**Impact:**

- Image load failures if Unsplash down
- Dependency on external service
- No owned assets
- Potential CDN limits

**Fix:** Eventually host images locally (not urgent)

---

## LOW PRIORITY ISSUES

### 11. ✉️ CONTACT FORM HONEYPOT INCOMPLETE

**Severity:** LOW  
**File:** `contact.html`  
**Issue:** Honeypot field `_gotcha` present but not fully optimized

**Current:**

```html
<input
  type="hidden"
  name="_gotcha"
  style="display: none"
  tabindex="-1"
  autocomplete="off"
/>
```

**Fix:** Add better anti-spam measures (already partially implemented)

---

### 12. 📝 NO ROBOTS.TXT FOR VISA PAGE DISALLOW

**Severity:** LOW  
**File:** `robots.txt`

**Issue:** robots.txt doesn't explicitly disallow deleted visa.html

**Fix:** Add to robots.txt (optional after deletion):

```
Disallow: /visa.html
Disallow: /old-visa-pages/
```

---

### 13. 🔗 NO REDIRECT FOR VISA.HTML

**Severity:** LOW  
**Issue:** Old visa.html links will result in 404 (not redirect)

**Fix:** If users have bookmarked or linked to visa page:

- Option A: Create 301 redirect to `/locations.html` or `/why-thailand.html`
- Option B: Keep 404 (recommended for clean removal)

**To implement .htaccess redirect (if Apache):**

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteRule ^visa\.html$ /locations.html [R=301,L]
</IfModule>
```

**Or in Netlify \_redirects:**

```
/visa.html  /locations.html  301
```

---

### 14. 🛡️ NO CSP HEADER

**Severity:** LOW  
**Issue:** No Content Security Policy

**Recommended CSP:**

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' *.googletagmanager.com www.googletagmanager.com 'unsafe-inline';
  img-src 'self' *.unsplash.com images.unsplash.com *.gstatic.com *.googleapis.com data:;
  style-src 'self' fonts.googleapis.com 'unsafe-inline';
  font-src 'self' fonts.gstatic.com;
  connect-src 'self' *.google-analytics.com *.googletagmanager.com;
  frame-ancestors 'none';
```

---

## SUMMARY TABLE

| #   | Issue                       | Severity    | File(s)             | Fix Time       |
| --- | --------------------------- | ----------- | ------------------- | -------------- |
| 1   | Formspree not configured    | 🔴 CRITICAL | contact.html        | 5 min          |
| 2   | AdSense placeholders        | 🔴 CRITICAL | 5 files             | 10 min         |
| 3   | Visa links throughout site  | 🟠 HIGH     | 11+ files           | 30 min         |
| 4   | Sitemap includes visa.html  | 🟠 HIGH     | sitemap.xml         | 2 min          |
| 5   | Meta tags mention visas     | 🟠 HIGH     | index.html + others | 15 min         |
| 6   | visa.html file still exists | 🟠 HIGH     | visa.html           | 1 min (delete) |
| 7   | Missing security headers    | 🟡 MEDIUM   | Server config       | 10 min         |
| 8   | No HTTPS redirect           | 🟡 MEDIUM   | Server config       | 5 min          |
| 9   | GA4 unverified              | 🟡 MEDIUM   | GSC                 | 5 min          |
| 10  | External images             | 🟡 MEDIUM   | Multiple            | 2+ hours       |
| 11  | Incomplete honeypot         | 🟢 LOW      | contact.html        | 10 min         |
| 12  | robots.txt incomplete       | 🟢 LOW      | robots.txt          | 2 min          |
| 13  | No visa redirect            | 🟢 LOW      | Server config       | 5 min          |
| 14  | No CSP header               | 🟢 LOW      | Server config       | 10 min         |

---

## RECOMMENDED ACTION PLAN

### Phase 1: IMMEDIATE (Next 30 minutes)

1. ✅ Remove all visa.html links from navigation (11+ pages)
2. ✅ Update meta tags/keywords to remove visa references
3. ✅ Remove visa.html entry from sitemap.xml
4. ✅ Delete visa.html file

### Phase 2: URGENT (Next 24 hours)

1. Configure Formspree form ID
2. Configure AdSense slot IDs
3. Test contact form
4. Test ad display

### Phase 3: IMPORTANT (This week)

1. Configure security headers on hosting platform
2. Verify HTTPS enforcement
3. Verify GA4 in Google Search Console
4. Submit updated sitemap.xml

### Phase 4: OPTIMAL (This month)

1. Set up 301 redirect for visa.html (if needed)
2. Update robots.txt
3. Add CSP header
4. Implement local image hosting

---

## NOTES

- **No SQL injection vulnerability found** (static HTML only)
- **No eval() or unsafe JavaScript** (using standard DOM methods)
- **No hardcoded credentials exposed** (only config placeholders)
- **No personally identifiable information (PII) leaks** detected
- **GDPR compliance:** Site uses GA4 (requires cookie banner - not present, LOW RISK for static content)

---

## FILES TO MODIFY (PHASE 1)

The following files need visa.html reference removal:

1. index.html (4+ references)
2. about.html (1+ link)
3. blog.html (1+ link)
4. contact.html (1+ link + form)
5. hub.html (1+ link)
6. why-thailand.html (1+ link)
7. locations.html (1+ link)
8. privacy.html (1+ link)
9. terms.html (1+ link)
10. guides/healthcare-thailand.html (1+ link)
11. tools/cost-calculator.html (1+ link)
12. tools/hospital-directory.html (1+ link)
13. sitemap.xml (1 entry)

**Total changes needed:** ~20-30 replacements across 13 files

---

**Report compiled:** July 6, 2026  
**Next review:** August 6, 2026
