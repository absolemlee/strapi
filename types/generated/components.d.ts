import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsCta extends Struct.ComponentSchema {
  collectionName: 'components_sections_ctas';
  info: {
    displayName: 'CTA';
    icon: 'check';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
    ctaLabel: Schema.Attribute.String;
    ctaUrl: Schema.Attribute.String;
    heading: Schema.Attribute.String;
  };
}

export interface SectionsEventList extends Struct.ComponentSchema {
  collectionName: 'components_sections_event_lists';
  info: {
    displayName: 'EventList';
    icon: 'bulletList';
  };
  attributes: {
    embedHtml: Schema.Attribute.Text;
    sourceUrl: Schema.Attribute.String;
  };
}

export interface SectionsGallery extends Struct.ComponentSchema {
  collectionName: 'components_sections_galleries';
  info: {
    displayName: 'Gallery';
    icon: 'picture';
  };
  attributes: {
    images: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'Hero';
    icon: 'picture';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    primaryCtaLabel: Schema.Attribute.String;
    primaryCtaUrl: Schema.Attribute.String;
    secondaryCtaLabel: Schema.Attribute.String;
    secondaryCtaUrl: Schema.Attribute.String;
    subtitle: Schema.Attribute.Blocks;
    title: Schema.Attribute.String;
  };
}

export interface SectionsMap extends Struct.ComponentSchema {
  collectionName: 'components_sections_maps';
  info: {
    displayName: 'Map';
    icon: 'paperPlane';
  };
  attributes: {
    mapEmbedHtml: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsRichtext extends Struct.ComponentSchema {
  collectionName: 'components_sections_richtexts';
  info: {
    displayName: 'Richtext';
    icon: 'pencil';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
  };
}

export interface SectionsSeo extends Struct.ComponentSchema {
  collectionName: 'components_sections_seos';
  info: {
    displayName: 'SEO';
    icon: 'globe';
  };
  attributes: {};
}

export interface SharedHreflangLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_hreflang_links';
  info: {
    description: 'Alternate language URL';
    displayName: 'Hreflang Link';
  };
  attributes: {
    locale: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLinks extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'links';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Canonical & SEO fields';
    displayName: 'SEO';
  };
  attributes: {
    canonicalOverride: Schema.Attribute.String;
    computedCanonical: Schema.Attribute.String;
    hreflangs: Schema.Attribute.Component<'shared.hreflang-link', true>;
    metaDescription: Schema.Attribute.Text;
    nofollow: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    noindex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    ogDescription: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    twitterDescription: Schema.Attribute.Text;
    twitterImage: Schema.Attribute.Media<'images'>;
    twitterTitle: Schema.Attribute.String;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface TldDomain extends Struct.ComponentSchema {
  collectionName: 'components_tld_domains';
  info: {
    displayName: 'domain';
  };
  attributes: {};
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.cta': SectionsCta;
      'sections.event-list': SectionsEventList;
      'sections.gallery': SectionsGallery;
      'sections.hero': SectionsHero;
      'sections.map': SectionsMap;
      'sections.richtext': SectionsRichtext;
      'sections.seo': SectionsSeo;
      'shared.hreflang-link': SharedHreflangLink;
      'shared.links': SharedLinks;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'tld.domain': TldDomain;
    }
  }
}
