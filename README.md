<p align="center">
  <img src="/public/favicon.svg" width="50" alt="Logo" />
</p>
<h1 align="center">Personal portfolio</h1>

![Site preview](/public/site-preview.png)

Portfolio site for Sobhana Susil, a MERN Stack Developer. Built with [Remix](https://remix.run/), [Three.js](https://threejs.org/), and [Framer Motion](https://www.framer.com/motion/).

## Install & run

Make sure you have nodejs `19.9.0` or higher and npm `9.6.3` or higher installed. Install dependencies with:

```bash
npm install
```

Once it's done start up a local server with:

```bash
npm run dev
```

To view the components storybook:

```bash
npm run dev:storybook
```

## Deployment

I've set up the site using Cloudflare for hosting. Deploy the site to Cloudflare Pages:

```bash
npm run deploy
```

## Notes

The contact form sends email through EmailJS. Its free plan currently includes 200 requests per month. To configure it:

1. Create a free account at [EmailJS](https://www.emailjs.com/) and connect your email service.
2. Keep your template's existing requirements variable (`message` or `notes`). The form sends the project requirements using both names, plus `name`, `email`, `reply_to`, and `phone`. Set the recipient to your email address and use `{{reply_to}}` for Reply-To.
3. Copy `.env.example` to `.env` and fill in the service ID, template ID, and public key for local builds.
4. Add the same three `VITE_EMAILJS_*` variables under Cloudflare Pages **Settings > Variables and Secrets** for Production and Preview. The contact route reads these at runtime, which also works with Direct Upload deployments. Redeploy after changing the variables or code.
5. In EmailJS, restrict allowed origins to your deployed site and local development origin. These values are public browser configuration; never put an EmailJS private key in the app.

## FAQs

<details>
  <summary>How do I change the color on the <code>DisplacementSphere</code> (blobby rotating thing in the background).</summary>
  
  Edit `app/routes/home/displacement-sphere-fragment.glsl`.
</details>
