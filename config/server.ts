export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),

  // Public URL of your backend (enables correct absolute URLs & proxy awareness)
  url: env('PUBLIC_URL', 'https://cms.koriki.net'),

  // Trust X-Forwarded-* headers from Nginx
  proxy: {
    koa: true,
  },

  app: { keys: env.array('APP_KEYS') },
});
