# Brand ON portfolio

A portable static portfolio using HTML, CSS and vanilla JavaScript. No build tools or dependencies are required. Edit the files in `dist/` with VS Code. Project thumbnails are under `dist/assets/`.

## Deploy outside ChatGPT Sites

Create a new GitHub repository, commit this project, and connect that repository to a Netlify site or Cloudflare Pages. Set the publish directory to `dist` and leave the build command empty. The existing `.openai/` manifest is for ChatGPT Sites only and can be removed for independent deployment. The included Netlify configuration specifies the static directory.

## Update examples

The project galleries contain stills extracted from the supplied portfolio PDF. The Immersion Freediving, Winning The Away Game and Old Man Blue project cards link to owner-supplied published videos or profiles; playback opens on the relevant platform.

IEPA private video stills are intentionally excluded from the public site; use only approved public examples. The original sunlit underwater hero is generated decorative imagery, not client work.

Client logos: Immersion Freediving and Winning The Away Game from the supplied Canva portfolio PDF; Old Man Blue brand header from https://oldmanblue.com.au/. Logos identify existing client work.

## Contact form
The contact form is prepared for Netlify Forms using static HTML form detection and a honeypot. Enable form detection in Netlify before deploying, then configure a submission email notification to the portfolio owner's business email (confirm any notification verification email if requested). Submit a test enquiry after deployment, verify it appears in the dashboard and that email notification arrives. On hosts without Netlify form processing, the form clearly offers an email-app fallback rather than claiming to have sent a message. If hosting on Cloudflare Pages or another provider, replace that fallback with an approved form-handling service or endpoint.
