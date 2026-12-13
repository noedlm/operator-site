# operator-site

Landing page for Operator, missed-call text-back for home-services businesses
(HVAC, plumbing, electrical, roofing and similar), starting in Austin, Texas.

It's a single static page: plain HTML and CSS with a small amount of vanilla
JavaScript. There is no framework, no dependencies and no build step.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The landing page: hero, problem, how it works, pricing, FAQ and the pilot sign-up form |
| `styles.css` | All styles (mobile-first) |
| `main.js` | Submits the sign-up form in the background and shows an inline thank-you message |
| `thanks.html` | Thank-you page for visitors without JavaScript (see "No-JavaScript fallback" below) |
| `404.html` | Not-found page (Cloudflare Pages serves it automatically) |
| `og-image.png` | 1200x630 image used when the link is shared on social media and in messages |
| `_headers` | Basic security headers for Cloudflare Pages |

## Preview locally

From the repo root, start any static file server, for example:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>. You can also open `index.html` directly in
a browser, although `404.html` only renders correctly when served.

## Set the Formspree form ID

The sign-up form posts to [Formspree](https://formspree.io). The form ID is a
placeholder until you create the form:

1. Create a free Formspree account and a new form. Formspree emails new
   submissions to the address on your account.
2. Copy the form ID, the part after `/f/` in the form's endpoint
   (`https://formspree.io/f/<id>`).
3. In `index.html`, find the single placeholder `FORMSPREE_ID` in the form's
   `action` attribute and replace it with your ID:

   ```html
   <form id="pilot-form" ... action="https://formspree.io/f/FORMSPREE_ID" method="POST">
   ```

4. Commit and push. Cloudflare Pages redeploys automatically.

Until the ID is set, submitting the form shows an error message.

The form sends `name`, `business`, `trade`, `email`, `phone` (optional) and
`message` (optional), plus a `_subject` line for the notification email. The
hidden `_gotcha` field is a honeypot. Real visitors never see it, and Formspree
silently drops submissions where a bot filled it in.

### No-JavaScript fallback

With JavaScript on (nearly all visitors), the form is sent in the background
and an inline thank-you message replaces it. Without JavaScript, the browser
posts the form directly to Formspree, which shows its own confirmation page.
To send those visitors to `thanks.html` instead, set the form's redirect URL to
`https://<your-domain>/thanks.html` in the Formspree dashboard, or add
`<input type="hidden" name="_next" value="https://<your-domain>/thanks.html">`
to the form. Custom redirects may require a paid Formspree plan.

## Deploy on Cloudflare Pages

1. In the Cloudflare dashboard, go to **Workers & Pages**, click **Create**,
   choose **Pages**, then **Connect to Git**.
2. Select the `operator-site` repository and the `main` branch.
3. Build settings:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: `/`
4. Click **Save and Deploy**. The site goes live at `<project>.pages.dev`, and
   every push to `main` redeploys it. Pull requests get preview URLs.
5. Optional: add a custom domain under the project's **Custom domains** tab.

## After choosing a domain

Some social networks need absolute URLs for link previews. Once the domain is
set, update the `<head>` of `index.html`:

- Change `og:image` to the full URL, for example
  `https://<your-domain>/og-image.png`.
- Add `<meta property="og:url" content="https://<your-domain>/">` and
  `<link rel="canonical" href="https://<your-domain>/">`.
