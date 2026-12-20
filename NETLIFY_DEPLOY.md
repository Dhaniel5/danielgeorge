# Host this site on Netlify

This project is configured for Netlify as a static Vite site. The Netlify settings are read from `netlify.toml`; the site builds with Bun into `dist`, and the rewrite keeps links such as `/blog` and `/edvanta` working when opened directly or refreshed.

## Deploy

1. Push or sync this project to a Git provider supported by Netlify.
2. In Netlify, choose **Add new site → Import an existing project** and connect that repository.
3. Keep the repository root as the base directory. Netlify reads the build command and publish directory from `netlify.toml`.
4. Add these build environment variables in the Netlify site settings, using the values already configured for this project:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
5. Trigger a deploy. Future pushes to the connected branch can deploy automatically.

These are public browser settings, not private server credentials. Never put a service-role key or other private credential in a `VITE_` variable.

## Keep sign-in and blog services connected

The site continues to use its existing Lovable Cloud backend; Netlify hosts the website files only. After Netlify assigns the site address, add `https://YOUR-NETLIFY-HOST/**` to the Lovable Cloud auth **Redirect URLs** so the private admin sign-in can return to the Netlify site.

If the Netlify address should be the preferred search and sharing address, update the canonical and Open Graph URL in `index.html` from the current Lovable-published address to the final Netlify address.