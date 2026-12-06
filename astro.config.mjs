// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

/** No-op so Starlight does not inject a public sitemap (default is internal/unlisted docs). */
function disableSitemap() {
	return {
		name: '@astrojs/sitemap',
		hooks: {},
	};
}

export default defineConfig({
	site: 'https://docs.example.com',
	integrations: [
		disableSitemap(),
		starlight({
			title: 'Your Docs',
			description: 'A documentation site. Replace this description with your own.',
			customCss: ['./src/styles/custom.css'],
			lastUpdated: true,
			credits: false,
			social: [],
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'robots',
						content: 'noindex, nofollow, noarchive, nosnippet, noimageindex',
					},
				},
			],
			sidebar: [
				{
					label: 'Start',
					items: [{ label: 'Overview', slug: 'index' }],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Overview', slug: 'guides' },
						{ label: 'Example how-to', slug: 'guides/example' },
					],
				},
			],
		}),
	],
});
