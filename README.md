# begin:begin

> [https://beginbegin.co.uk/](https://beginbegin.co.uk/)

## Under the Hood

- Sanity.io - CMS
- Astro - Static Site Generator
- Netlify - CI and Hosting

## Running in development

The site lives in `web/`. It reads its content from Sanity at build time, so publishing a change in the CMS needs a new deploy.

```bash
cd web
npm install
npm start
```
