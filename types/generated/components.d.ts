import type { Schema, Struct } from '@strapi/strapi';

export interface SeoSeos extends Struct.ComponentSchema {
  collectionName: 'components_seo_seoses';
  info: {
    displayName: 'seo';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SpecificationSpecificationses extends Struct.ComponentSchema {
  collectionName: 'components_specification_specificationseses';
  info: {
    displayName: 'specification';
  };
  attributes: {
    dimensions: Schema.Attribute.String;
    material: Schema.Attribute.String;
    weight: Schema.Attribute.String;
  };
}

export interface TagTagses extends Struct.ComponentSchema {
  collectionName: 'components_tag_tagseses';
  info: {
    displayName: 'tag';
  };
  attributes: {
    name: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'seo.seos': SeoSeos;
      'specification.specificationses': SpecificationSpecificationses;
      'tag.tagses': TagTagses;
    }
  }
}
