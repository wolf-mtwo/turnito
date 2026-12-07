import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginSass } from '@rsbuild/plugin-sass';

// github pages serves the app from /<repo>/, set BASE_PATH there
const base_path = process.env.BASE_PATH || '/';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  html: {
    title: 'Turnito',
    meta: {
      description: 'Turnito: app para agendar citas y reservar turnos online. Calendario, recordatorios y gestión de horarios para barberías, clínicas, consultorios y salones. Open source.',
      keywords: 'turnito, agendar citas, turnos, reservas, agenda, calendario, recordatorios, barberías, clínicas, consultorios, salones',
      author: 'Turnito',
      robots: 'index, follow',
      'theme-color': '#004C53',
      'application-name': 'Turnito',
      'apple-mobile-web-app-title': 'Turnito',
      'og:type': { property: 'og:type', content: 'website' },
      'og:site_name': { property: 'og:site_name', content: 'Turnito' },
      'og:title': { property: 'og:title', content: 'Turnito' },
      'og:description': { property: 'og:description', content: 'App para agendar citas y reservar turnos online. Calendario, recordatorios y gestión de horarios para tu negocio.' },
      'og:locale': { property: 'og:locale', content: 'es_419' },
      'twitter:card': 'summary',
      'twitter:title': 'Turnito',
      'twitter:description': 'App para agendar citas y reservar turnos online. Calendario, recordatorios y gestión de horarios para tu negocio.',
    },
    favicon: './public/favicon.ico',
    tags: [
      { tag: 'link', attrs: { rel: 'manifest', href: 'manifest.json' } },
      { tag: 'link', attrs: { rel: 'apple-touch-icon', href: 'logo192.png' } },
    ],
  },
  plugins: [
    pluginReact(),
    pluginSass(),
  ],
  resolve: {
    alias: {
      'components': './src/components',
      'generics': './src/generics',
      'store': './src/store',
      'administrator': './src/administrator',
      'app': './src/app',
    },
  },
  server: {
    base: base_path,
    host: '0.0.0.0',
    port: 20020,
    historyApiFallback: true,
  },
});

// absolute imports rsbuild
