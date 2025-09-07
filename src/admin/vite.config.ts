import { mergeConfig, type UserConfig } from 'vite';

export default (config: UserConfig) =>
  mergeConfig(config, {
    // keep your existing alias override
    resolve: {
      alias: {
        '@': '/src',
      },
    },

    // allow your domain when running the Vite dev server (development only)
    server: {
      allowedHosts: ['cms.koriki.net'],

      // optional but helpful when accessing dev via a domain/reverse proxy
      host: true,
      // If HMR gives you trouble behind nginx, uncomment and adjust:
      // hmr: { host: 'cms.koriki.net', protocol: 'wss', port: 443 },
      // or, if you’re terminating TLS at nginx and proxying to Vite’s port:
      // hmr: { host: 'cms.koriki.net', clientPort: 443 },
    },
  });
