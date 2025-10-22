import type { Core } from '@strapi/strapi';
import { buildCanonical, slugify } from './utils/seo';

// Content types we want to apply defaults to
const APPLY_TO = [
  'api::page.page',
  'api::article.article',
  // add more UIDs here
];

type DSContext = {
  uid: string;
  action: 'create' | 'update' | string;
  params: any;
  contentType: any;
};

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    // Strapi v5 Document Service middleware
    strapi.documents.use(async (context: DSContext, next) => {
      if (!APPLY_TO.includes(context.uid)) return next();

      if (context.action === 'create' || context.action === 'update') {
        const data = context.params?.data ?? {};

        // 1) slug
        if (!data.slug && data.title) {
          data.slug = slugify(data.title);
        }

        // 2) resolve site documentId
        let siteDocId: string | undefined =
          data.site?.connect ?? data.site?.documentId ?? data.site;

        if (!siteDocId && context.action === 'update' && context.params?.documentId) {
          // TS in @strapi/types requires a ContentType schema; use 'any' to match runtime
          const existing: any = await (strapi as any)
            .documents(context.uid as any)
            .findOne({
              documentId: context.params.documentId,
              // keep populate simple to satisfy types
              populate: ['site'],
            });

          siteDocId = existing?.site?.documentId;
        }

        if (siteDocId && data.slug && !data.seo?.canonicalOverride) {
          // Fetch Site without 'fields' typing friction
          const site: any = await (strapi as any)
            .documents('api::site.site' as any)
            .findOne({
              documentId: siteDocId,
            });

          data.seo ??= {};
          if (data.seo.noindex == null)  data.seo.noindex  = !!site?.robotsDefaultNoindex;
          if (data.seo.nofollow == null) data.seo.nofollow = !!site?.robotsDefaultNofollow;

          if (site?.baseUrl) {
            const canonical = buildCanonical({
              baseUrl: site.baseUrl,
              trailingSlash: site.trailingSlash ?? 'keep',
              defaultLocale: site.defaultLocale ?? 'en',
              locale: data.locale ?? site.defaultLocale ?? 'en',
              localeStrategy: site.localePrefixStrategy ?? 'prefix-default',
              slug: data.slug,
            });
            data.seo.computedCanonical = canonical;
          }
        }

        context.params.data = data;
      }

      return await next();
    });
  },
};
