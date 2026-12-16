// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-network).
	base: '/learn-network',
	integrations: [
		starlight({
			title: 'Learn Network',
			description: 'Learn the basics of computer networking: the OSI and TCP/IP models, IP addresses, subnets, routing, TCP, UDP, DNS, and troubleshooting.',
			defaultLocale: 'root',
			locales: { root: { label: 'English', lang: 'en' } },
			lastUpdated: false,
			editLink: { baseUrl: 'https://github.com/ko-learn/learn-network/edit/main/' },
			customCss: ['./src/styles/fonts.css', './src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
				head: [{ tag: 'meta', attrs: { name: 'theme-color', content: 'hsl(178 70% 48%)' } }, { tag: 'meta', attrs: { property: 'og:image', content: 'https://ko-learn.github.io/learn-network/og.png' } }, { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ko-learn.github.io/learn-network/og.png' } }, { tag: 'script', content: "(function(){try{var f=localStorage.getItem('reading-font');if(f==='inter'||f==='plex'||f==='serif')document.documentElement.dataset.font=f;}catch(e){}})();" }, { tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Getting started', 'getting-started'),
				section('Network models', 'model'),
				section('Link and IP', 'ip'),
				section('Transport', 'transport'),
				section('Services', 'services'),
				section('Practice', 'practical'),
			],
		}),
	],
});
