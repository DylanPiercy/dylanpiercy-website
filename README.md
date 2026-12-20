# Dylan Piercy Website

Temporary personal portfolio at https://dylanpiercy.co.uk. A dependency-free static site using Node.js build scripts, JSON content and reusable HTML templates, following the structure of the LifeLoom website.

## Structure

```text
assets/                 Source media for future portfolio content
config/                 Local Firebase project configuration
scripts/                Node.js build scripts
  lib/                  Shared template rendering utilities
src/
  content/              Site and page content (JSON)
  templates/            Page templates and reusable partials
    partials/
  css/                  Stylesheets
  js/                   Browser JavaScript
  static/               Files copied directly to the public root
public/                 Generated Firebase Hosting output (ignored by Git)
firebase.json           Firebase Hosting configuration
```

Edit source files, not the generated `public/` directory.

## Setup

Install a current Node.js LTS release and the Firebase CLI if you do not already have them.

```bash
npm install -g firebase-tools
firebase login
```

1. Create a separate Firebase project in the [Firebase console](https://console.firebase.google.com/) for the portfolio. Use its actual project ID, not its display name.
2. In the repository root, run:

```bash
cp config/site.example.json config/site.local.json
```

3. Edit `config/site.local.json` and replace `YOUR_FIREBASE_PROJECT_ID` with your project ID.
4. Run:

```bash
npm install
npm run serve
```

The install runs the prepare script automatically, which builds the site and generates `.firebaserc` if a project ID is set. The local Hosting emulator uses a demo project and does not require a production configuration.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run build` | Rebuild the static site into `public/`. |
| `npm run prepare` | Build and generate the Firebase project configuration. |
| `npm run serve` | Build and serve the site using a local Firebase Hosting emulator. |
| `npm run deploy` | Build, validate the local Firebase project configuration and deploy Hosting. |

No application packages or Firebase browser SDK are required. The Firebase CLI is required only to preview with the emulator or deploy.

## Deploy

Confirm that `config/site.local.json` contains the portfolio project's ID, not LifeLoom's. Then run:

```bash
npm run deploy
```

The script will stop if the local project ID is missing or invalid. Deployment requires an authenticated Firebase account with access to the project. The bundled `firebase.json` already configures the Hosting public directory; there is no need to overwrite it with `firebase init`.

## Connect dylanpiercy.co.uk

1. In the portfolio project's Firebase console, open **Hosting** and choose **Add custom domain**.
2. Enter `dylanpiercy.co.uk`.
3. Add the DNS records exactly as supplied by Firebase at your domain registrar/DNS provider. Complete verification and wait for the HTTPS certificate to become active.
4. Optionally connect `www.dylanpiercy.co.uk` and configure it to redirect to `dylanpiercy.co.uk` through the Hosting console.

See [Firebase's custom domain guide](https://firebase.google.com/docs/hosting/custom-domain).

## Editing the placeholder

- Site name, role and domain: `src/content/site.json`.
- Homepage copy and SEO metadata: `src/content/home.json`.
- Error page: `src/content/404.json`.
- Layout and reusable markup: `src/templates/`.
- Styles: `src/css/style.css`.

The temporary homepage displays only your name, role and a coming-soon message. The site has no analytics, forms, backend, forced domain redirects or application-specific code. All generated assets are revalidated rather than cached immutably, so there is no build-version machinery yet.
