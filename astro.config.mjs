import { defineConfig } from 'astro/config';

// https://astro.build/config
const siteUrl = process.env.SITE_URL || 'https://suleymandevbro.github.io';

export default defineConfig({
    site: siteUrl,
    base: '/portfolio',
    outDir: 'public',
    publicDir: 'static',
});
