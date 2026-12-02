# Hosting Configuration Notes for 404 Status Codes

## Problem

As a Single Page Application (SPA), unknown routes currently return HTTP 200 with the homepage content instead of proper 404 status codes. This creates "soft 404s" that confuse search engines.

## Solution

The build process now generates a `404.html` file, but the hosting platform must be configured to:

1. **Serve 404.html with HTTP 404 status** for unknown routes
2. **Serve index.html with HTTP 200** only for known application routes

## Hosting-Specific Configuration

### Netlify

Add to `netlify.toml` or configure in Netlify UI:

```toml
[[redirects]]
  from = "/prism/entreprise"
  to = "/entreprise"
  status = 301

[[redirects]]
  from = "/prism"
  to = "/"
  status = 301

[[redirects]]
  from = "/appsumo"
  to = "/redeem"
  status = 301

[[redirects]]
  from = "/newsletter/*"
  to = "/"
  status = 301

# SPA fallback for valid routes
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
  
# Note: Netlify doesn't natively support returning 404.html with 404 status for SPAs
# The app's client-side routing (PublicUnknownPathGuard) handles showing the 404 page
```

### Vercel

Add to `vercel.json`:

```json
{
  "redirects": [
    { "source": "/prism/entreprise", "destination": "/entreprise", "permanent": true },
    { "source": "/prism", "destination": "/", "permanent": true },
    { "source": "/appsumo", "destination": "/redeem", "permanent": true },
    { "source": "/newsletter/:path*", "destination": "/", "permanent": true }
  ],
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Apache (.htaccess)

```apache
RewriteEngine On

# 301 redirects
RewriteRule ^prism/entreprise$ /entreprise [R=301,L]
RewriteRule ^prism$ / [R=301,L]
RewriteRule ^appsumo$ /redeem [R=301,L]
RewriteRule ^newsletter/ / [R=301,L]

# SPA fallback
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

### Nginx

```nginx
location /prism/entreprise {
    return 301 /entreprise;
}

location /prism {
    return 301 /;
}

location /appsumo {
    return 301 /redeem;
}

location ~ ^/newsletter/ {
    return 301 /;
}

location / {
    try_files $uri $uri/ /index.html;
}
```

## Current Behavior

- The app uses `PublicUnknownPathGuard` component to show 404 page for unknown routes
- The build generates `/404.html` for hosting platforms that support custom 404 pages
- Known routes are defined in `src/seo/memberAppPathPrefixes.ts` and `src/App.tsx`

## Limitation

For SPAs, it's technically challenging to return proper 404 status codes without server-side logic, because:
1. All routes initially need to return 200 to load the React app
2. Only after JavaScript runs can the app determine if a route is valid
3. By then, the HTTP status has already been sent

The best practice is to ensure the 404 page is properly indexed as "noindex, follow" (which it is), and the client-side routing correctly identifies unknown paths.
