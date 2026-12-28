import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ADSENSE_CLIENT, ADSENSE_FULLSCREEN, ADSENSE_TEST_MODE } from './src/site/ads.js'

const adsense = {
  name: 'adsense-script',
  transformIndexHtml: () =>
    ADSENSE_CLIENT
      ? [
          {
            tag: 'script',
            attrs: {
              async: true,
              src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`,
              crossorigin: 'anonymous',
              onload: 'window.adsReady=true',
              ...(ADSENSE_FULLSCREEN && { 'data-ad-frequency-hint': '120s' }),
              ...(ADSENSE_TEST_MODE && { 'data-adbreak-test': 'on' }),
            },
            injectTo: 'head',
          },
        ]
      : [],
}

const basePath = process.env.BASE_PATH?.replace(/\/*$/, '/') || '/'

export default defineConfig({
  base: basePath,
  plugins: [react(), adsense],
})
