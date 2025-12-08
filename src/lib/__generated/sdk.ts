import { GraphQLClient } from 'graphql-request';
import * as Dom from 'graphql-request/dist/types.dom';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  DateTime: any;
  Dimension: any;
  HexColor: any;
  JSON: any;
  Quality: any;
};

/** Represents a binary file in a space. An asset can be any file type. */
export type Asset = {
  __typename?: 'Asset';
  contentType?: Maybe<Scalars['String']>;
  contentfulMetadata: ContentfulMetadata;
  description?: Maybe<Scalars['String']>;
  fileName?: Maybe<Scalars['String']>;
  height?: Maybe<Scalars['Int']>;
  linkedFrom?: Maybe<AssetLinkingCollections>;
  size?: Maybe<Scalars['Int']>;
  sys: Sys;
  title?: Maybe<Scalars['String']>;
  url?: Maybe<Scalars['String']>;
  width?: Maybe<Scalars['Int']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetContentTypeArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetDescriptionArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetFileNameArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetHeightArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetLinkedFromArgs = {
  allowedLocales?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetSizeArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetTitleArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetUrlArgs = {
  locale?: InputMaybe<Scalars['String']>;
  transform?: InputMaybe<ImageTransformOptions>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** Represents a binary file in a space. An asset can be any file type. */
export type AssetWidthArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};

export type AssetCollection = {
  __typename?: 'AssetCollection';
  items: Array<Maybe<Asset>>;
  limit: Scalars['Int'];
  skip: Scalars['Int'];
  total: Scalars['Int'];
};

export type AssetFilter = {
  AND?: InputMaybe<Array<InputMaybe<AssetFilter>>>;
  OR?: InputMaybe<Array<InputMaybe<AssetFilter>>>;
  contentType?: InputMaybe<Scalars['String']>;
  contentType_contains?: InputMaybe<Scalars['String']>;
  contentType_exists?: InputMaybe<Scalars['Boolean']>;
  contentType_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  contentType_not?: InputMaybe<Scalars['String']>;
  contentType_not_contains?: InputMaybe<Scalars['String']>;
  contentType_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  contentfulMetadata?: InputMaybe<ContentfulMetadataFilter>;
  description?: InputMaybe<Scalars['String']>;
  description_contains?: InputMaybe<Scalars['String']>;
  description_exists?: InputMaybe<Scalars['Boolean']>;
  description_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  description_not?: InputMaybe<Scalars['String']>;
  description_not_contains?: InputMaybe<Scalars['String']>;
  description_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  fileName?: InputMaybe<Scalars['String']>;
  fileName_contains?: InputMaybe<Scalars['String']>;
  fileName_exists?: InputMaybe<Scalars['Boolean']>;
  fileName_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  fileName_not?: InputMaybe<Scalars['String']>;
  fileName_not_contains?: InputMaybe<Scalars['String']>;
  fileName_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  height?: InputMaybe<Scalars['Int']>;
  height_exists?: InputMaybe<Scalars['Boolean']>;
  height_gt?: InputMaybe<Scalars['Int']>;
  height_gte?: InputMaybe<Scalars['Int']>;
  height_in?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  height_lt?: InputMaybe<Scalars['Int']>;
  height_lte?: InputMaybe<Scalars['Int']>;
  height_not?: InputMaybe<Scalars['Int']>;
  height_not_in?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  size?: InputMaybe<Scalars['Int']>;
  size_exists?: InputMaybe<Scalars['Boolean']>;
  size_gt?: InputMaybe<Scalars['Int']>;
  size_gte?: InputMaybe<Scalars['Int']>;
  size_in?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  size_lt?: InputMaybe<Scalars['Int']>;
  size_lte?: InputMaybe<Scalars['Int']>;
  size_not?: InputMaybe<Scalars['Int']>;
  size_not_in?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  sys?: InputMaybe<SysFilter>;
  title?: InputMaybe<Scalars['String']>;
  title_contains?: InputMaybe<Scalars['String']>;
  title_exists?: InputMaybe<Scalars['Boolean']>;
  title_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  title_not?: InputMaybe<Scalars['String']>;
  title_not_contains?: InputMaybe<Scalars['String']>;
  title_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  url?: InputMaybe<Scalars['String']>;
  url_contains?: InputMaybe<Scalars['String']>;
  url_exists?: InputMaybe<Scalars['Boolean']>;
  url_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  url_not?: InputMaybe<Scalars['String']>;
  url_not_contains?: InputMaybe<Scalars['String']>;
  url_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  width?: InputMaybe<Scalars['Int']>;
  width_exists?: InputMaybe<Scalars['Boolean']>;
  width_gt?: InputMaybe<Scalars['Int']>;
  width_gte?: InputMaybe<Scalars['Int']>;
  width_in?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
  width_lt?: InputMaybe<Scalars['Int']>;
  width_lte?: InputMaybe<Scalars['Int']>;
  width_not?: InputMaybe<Scalars['Int']>;
  width_not_in?: InputMaybe<Array<InputMaybe<Scalars['Int']>>>;
};

export type AssetLinkingCollections = {
  __typename?: 'AssetLinkingCollections';
  entryCollection?: Maybe<EntryCollection>;
  pageLandingCollection?: Maybe<PageLandingCollection>;
  productCollection?: Maybe<ProductCollection>;
};


export type AssetLinkingCollectionsEntryCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type AssetLinkingCollectionsPageLandingCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type AssetLinkingCollectionsProductCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};

export enum AssetOrder {
  ContentTypeAsc = 'contentType_ASC',
  ContentTypeDesc = 'contentType_DESC',
  FileNameAsc = 'fileName_ASC',
  FileNameDesc = 'fileName_DESC',
  HeightAsc = 'height_ASC',
  HeightDesc = 'height_DESC',
  SizeAsc = 'size_ASC',
  SizeDesc = 'size_DESC',
  SysFirstPublishedAtAsc = 'sys_firstPublishedAt_ASC',
  SysFirstPublishedAtDesc = 'sys_firstPublishedAt_DESC',
  SysIdAsc = 'sys_id_ASC',
  SysIdDesc = 'sys_id_DESC',
  SysPublishedAtAsc = 'sys_publishedAt_ASC',
  SysPublishedAtDesc = 'sys_publishedAt_DESC',
  SysPublishedVersionAsc = 'sys_publishedVersion_ASC',
  SysPublishedVersionDesc = 'sys_publishedVersion_DESC',
  UrlAsc = 'url_ASC',
  UrlDesc = 'url_DESC',
  WidthAsc = 'width_ASC',
  WidthDesc = 'width_DESC'
}

export type ContentfulMetadata = {
  __typename?: 'ContentfulMetadata';
  concepts: Array<Maybe<TaxonomyConcept>>;
  tags: Array<Maybe<ContentfulTag>>;
};

export type ContentfulMetadataConceptsDescendantsFilter = {
  id_contains_all?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  id_contains_none?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  id_contains_some?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ContentfulMetadataConceptsFilter = {
  descendants?: InputMaybe<ContentfulMetadataConceptsDescendantsFilter>;
  id_contains_all?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  id_contains_none?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  id_contains_some?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ContentfulMetadataFilter = {
  concepts?: InputMaybe<ContentfulMetadataConceptsFilter>;
  concepts_exists?: InputMaybe<Scalars['Boolean']>;
  tags?: InputMaybe<ContentfulMetadataTagsFilter>;
  tags_exists?: InputMaybe<Scalars['Boolean']>;
};

export type ContentfulMetadataTagsFilter = {
  id_contains_all?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  id_contains_none?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  id_contains_some?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

/**
 * Represents a tag entity for finding and organizing content easily.
 *       Find out more here: https://www.contentful.com/developers/docs/references/content-delivery-api/#/reference/content-tags
 */
export type ContentfulTag = {
  __typename?: 'ContentfulTag';
  id?: Maybe<Scalars['String']>;
  name?: Maybe<Scalars['String']>;
};

export type Entry = {
  contentfulMetadata: ContentfulMetadata;
  sys: Sys;
};

export type EntryCollection = {
  __typename?: 'EntryCollection';
  items: Array<Maybe<Entry>>;
  limit: Scalars['Int'];
  skip: Scalars['Int'];
  total: Scalars['Int'];
};

export type EntryFilter = {
  AND?: InputMaybe<Array<InputMaybe<EntryFilter>>>;
  OR?: InputMaybe<Array<InputMaybe<EntryFilter>>>;
  contentfulMetadata?: InputMaybe<ContentfulMetadataFilter>;
  sys?: InputMaybe<SysFilter>;
};

export enum EntryOrder {
  SysFirstPublishedAtAsc = 'sys_firstPublishedAt_ASC',
  SysFirstPublishedAtDesc = 'sys_firstPublishedAt_DESC',
  SysIdAsc = 'sys_id_ASC',
  SysIdDesc = 'sys_id_DESC',
  SysPublishedAtAsc = 'sys_publishedAt_ASC',
  SysPublishedAtDesc = 'sys_publishedAt_DESC',
  SysPublishedVersionAsc = 'sys_publishedVersion_ASC',
  SysPublishedVersionDesc = 'sys_publishedVersion_DESC'
}

export enum ImageFormat {
  /** AVIF image format. */
  Avif = 'AVIF',
  /** JPG image format. */
  Jpg = 'JPG',
  /**
   * Progressive JPG format stores multiple passes of an image in progressively higher detail.
   *         When a progressive image is loading, the viewer will first see a lower quality pixelated version which
   *         will gradually improve in detail, until the image is fully downloaded. This is to display an image as
   *         early as possible to make the layout look as designed.
   */
  JpgProgressive = 'JPG_PROGRESSIVE',
  /** PNG image format */
  Png = 'PNG',
  /**
   * 8-bit PNG images support up to 256 colors and weigh less than the standard 24-bit PNG equivalent.
   *         The 8-bit PNG format is mostly used for simple images, such as icons or logos.
   */
  Png8 = 'PNG8',
  /** WebP image format. */
  Webp = 'WEBP'
}

export enum ImageResizeFocus {
  /** Focus the resizing on the bottom. */
  Bottom = 'BOTTOM',
  /** Focus the resizing on the bottom left. */
  BottomLeft = 'BOTTOM_LEFT',
  /** Focus the resizing on the bottom right. */
  BottomRight = 'BOTTOM_RIGHT',
  /** Focus the resizing on the center. */
  Center = 'CENTER',
  /** Focus the resizing on the largest face. */
  Face = 'FACE',
  /** Focus the resizing on the area containing all the faces. */
  Faces = 'FACES',
  /** Focus the resizing on the left. */
  Left = 'LEFT',
  /** Focus the resizing on the right. */
  Right = 'RIGHT',
  /** Focus the resizing on the top. */
  Top = 'TOP',
  /** Focus the resizing on the top left. */
  TopLeft = 'TOP_LEFT',
  /** Focus the resizing on the top right. */
  TopRight = 'TOP_RIGHT'
}

export enum ImageResizeStrategy {
  /** Crops a part of the original image to fit into the specified dimensions. */
  Crop = 'CROP',
  /** Resizes the image to the specified dimensions, cropping the image if needed. */
  Fill = 'FILL',
  /** Resizes the image to fit into the specified dimensions. */
  Fit = 'FIT',
  /**
   * Resizes the image to the specified dimensions, padding the image if needed.
   *         Uses desired background color as padding color.
   */
  Pad = 'PAD',
  /** Resizes the image to the specified dimensions, changing the original aspect ratio if needed. */
  Scale = 'SCALE',
  /** Creates a thumbnail from the image. */
  Thumb = 'THUMB'
}

export type ImageTransformOptions = {
  /**
   * Desired background color, used with corner radius or `PAD` resize strategy.
   *         Defaults to transparent (for `PNG`, `PNG8` and `WEBP`) or white (for `JPG` and `JPG_PROGRESSIVE`).
   */
  backgroundColor?: InputMaybe<Scalars['HexColor']>;
  /**
   * Desired corner radius in pixels.
   *         Results in an image with rounded corners (pass `-1` for a full circle/ellipse).
   *         Defaults to `0`. Uses desired background color as padding color,
   *         unless the format is `JPG` or `JPG_PROGRESSIVE` and resize strategy is `PAD`, then defaults to white.
   */
  cornerRadius?: InputMaybe<Scalars['Int']>;
  /** Desired image format. Defaults to the original image format. */
  format?: InputMaybe<ImageFormat>;
  /** Desired height in pixels. Defaults to the original image height. */
  height?: InputMaybe<Scalars['Dimension']>;
  /**
   * Desired quality of the image in percents.
   *         Used for `PNG8`, `JPG`, `JPG_PROGRESSIVE` and `WEBP` formats.
   */
  quality?: InputMaybe<Scalars['Quality']>;
  /** Desired resize focus area. Defaults to `CENTER`. */
  resizeFocus?: InputMaybe<ImageResizeFocus>;
  /** Desired resize strategy. Defaults to `FIT`. */
  resizeStrategy?: InputMaybe<ImageResizeStrategy>;
  /** Desired width in pixels. Defaults to the original image width. */
  width?: InputMaybe<Scalars['Dimension']>;
};

/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLanding = Entry & _Node & {
  __typename?: 'PageLanding';
  _id: Scalars['ID'];
  aboutDescription?: Maybe<PageLandingAboutDescription>;
  aboutImage?: Maybe<Asset>;
  aboutImageCaption?: Maybe<Scalars['String']>;
  aboutQuoteSource?: Maybe<Scalars['String']>;
  aboutQuoteText?: Maybe<PageLandingAboutQuoteText>;
  contentfulMetadata: ContentfulMetadata;
  footerAddress?: Maybe<Scalars['String']>;
  footerBrandDescription?: Maybe<Scalars['String']>;
  footerBusinessHours?: Maybe<Scalars['String']>;
  footerEmail?: Maybe<Scalars['String']>;
  footerPhone?: Maybe<Scalars['String']>;
  founderBio?: Maybe<PageLandingFounderBio>;
  founderName?: Maybe<Scalars['String']>;
  founderPicture?: Maybe<Asset>;
  founderTitle?: Maybe<Scalars['String']>;
  internalName?: Maybe<Scalars['String']>;
  linkedFrom?: Maybe<PageLandingLinkingCollections>;
  productsArtifactCollection?: Maybe<PageLandingProductsArtifactCollection>;
  productsCategory?: Maybe<Array<Maybe<Scalars['String']>>>;
  productsDescription?: Maybe<PageLandingProductsDescription>;
  productsPlantCollection?: Maybe<PageLandingProductsPlantCollection>;
  productsTitle?: Maybe<Scalars['String']>;
  sys: Sys;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingAboutDescriptionArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingAboutImageArgs = {
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingAboutImageCaptionArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingAboutQuoteSourceArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingAboutQuoteTextArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFooterAddressArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFooterBrandDescriptionArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFooterBusinessHoursArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFooterEmailArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFooterPhoneArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFounderBioArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFounderNameArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFounderPictureArgs = {
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingFounderTitleArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingInternalNameArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingLinkedFromArgs = {
  allowedLocales?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingProductsArtifactCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Array<InputMaybe<PageLandingProductsArtifactCollectionOrder>>>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
  where?: InputMaybe<ProductFilter>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingProductsCategoryArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingProductsDescriptionArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingProductsPlantCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Array<InputMaybe<PageLandingProductsPlantCollectionOrder>>>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
  where?: InputMaybe<ProductFilter>;
};


/** 首页配置 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/pageLanding) */
export type PageLandingProductsTitleArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};

export type PageLandingAboutDescription = {
  __typename?: 'PageLandingAboutDescription';
  json: Scalars['JSON'];
  links: PageLandingAboutDescriptionLinks;
};

export type PageLandingAboutDescriptionAssets = {
  __typename?: 'PageLandingAboutDescriptionAssets';
  block: Array<Maybe<Asset>>;
  hyperlink: Array<Maybe<Asset>>;
};

export type PageLandingAboutDescriptionEntries = {
  __typename?: 'PageLandingAboutDescriptionEntries';
  block: Array<Maybe<Entry>>;
  hyperlink: Array<Maybe<Entry>>;
  inline: Array<Maybe<Entry>>;
};

export type PageLandingAboutDescriptionLinks = {
  __typename?: 'PageLandingAboutDescriptionLinks';
  assets: PageLandingAboutDescriptionAssets;
  entries: PageLandingAboutDescriptionEntries;
  resources: PageLandingAboutDescriptionResources;
};

export type PageLandingAboutDescriptionResources = {
  __typename?: 'PageLandingAboutDescriptionResources';
  block: Array<PageLandingAboutDescriptionResourcesBlock>;
  hyperlink: Array<PageLandingAboutDescriptionResourcesHyperlink>;
  inline: Array<PageLandingAboutDescriptionResourcesInline>;
};

export type PageLandingAboutDescriptionResourcesBlock = ResourceLink & {
  __typename?: 'PageLandingAboutDescriptionResourcesBlock';
  sys: ResourceSys;
};

export type PageLandingAboutDescriptionResourcesHyperlink = ResourceLink & {
  __typename?: 'PageLandingAboutDescriptionResourcesHyperlink';
  sys: ResourceSys;
};

export type PageLandingAboutDescriptionResourcesInline = ResourceLink & {
  __typename?: 'PageLandingAboutDescriptionResourcesInline';
  sys: ResourceSys;
};

export type PageLandingAboutQuoteText = {
  __typename?: 'PageLandingAboutQuoteText';
  json: Scalars['JSON'];
  links: PageLandingAboutQuoteTextLinks;
};

export type PageLandingAboutQuoteTextAssets = {
  __typename?: 'PageLandingAboutQuoteTextAssets';
  block: Array<Maybe<Asset>>;
  hyperlink: Array<Maybe<Asset>>;
};

export type PageLandingAboutQuoteTextEntries = {
  __typename?: 'PageLandingAboutQuoteTextEntries';
  block: Array<Maybe<Entry>>;
  hyperlink: Array<Maybe<Entry>>;
  inline: Array<Maybe<Entry>>;
};

export type PageLandingAboutQuoteTextLinks = {
  __typename?: 'PageLandingAboutQuoteTextLinks';
  assets: PageLandingAboutQuoteTextAssets;
  entries: PageLandingAboutQuoteTextEntries;
  resources: PageLandingAboutQuoteTextResources;
};

export type PageLandingAboutQuoteTextResources = {
  __typename?: 'PageLandingAboutQuoteTextResources';
  block: Array<PageLandingAboutQuoteTextResourcesBlock>;
  hyperlink: Array<PageLandingAboutQuoteTextResourcesHyperlink>;
  inline: Array<PageLandingAboutQuoteTextResourcesInline>;
};

export type PageLandingAboutQuoteTextResourcesBlock = ResourceLink & {
  __typename?: 'PageLandingAboutQuoteTextResourcesBlock';
  sys: ResourceSys;
};

export type PageLandingAboutQuoteTextResourcesHyperlink = ResourceLink & {
  __typename?: 'PageLandingAboutQuoteTextResourcesHyperlink';
  sys: ResourceSys;
};

export type PageLandingAboutQuoteTextResourcesInline = ResourceLink & {
  __typename?: 'PageLandingAboutQuoteTextResourcesInline';
  sys: ResourceSys;
};

export type PageLandingCollection = {
  __typename?: 'PageLandingCollection';
  items: Array<Maybe<PageLanding>>;
  limit: Scalars['Int'];
  skip: Scalars['Int'];
  total: Scalars['Int'];
};

export type PageLandingFilter = {
  AND?: InputMaybe<Array<InputMaybe<PageLandingFilter>>>;
  OR?: InputMaybe<Array<InputMaybe<PageLandingFilter>>>;
  aboutDescription_contains?: InputMaybe<Scalars['String']>;
  aboutDescription_exists?: InputMaybe<Scalars['Boolean']>;
  aboutDescription_not_contains?: InputMaybe<Scalars['String']>;
  aboutImageCaption?: InputMaybe<Scalars['String']>;
  aboutImageCaption_contains?: InputMaybe<Scalars['String']>;
  aboutImageCaption_exists?: InputMaybe<Scalars['Boolean']>;
  aboutImageCaption_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  aboutImageCaption_not?: InputMaybe<Scalars['String']>;
  aboutImageCaption_not_contains?: InputMaybe<Scalars['String']>;
  aboutImageCaption_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  aboutImage_exists?: InputMaybe<Scalars['Boolean']>;
  aboutQuoteSource?: InputMaybe<Scalars['String']>;
  aboutQuoteSource_contains?: InputMaybe<Scalars['String']>;
  aboutQuoteSource_exists?: InputMaybe<Scalars['Boolean']>;
  aboutQuoteSource_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  aboutQuoteSource_not?: InputMaybe<Scalars['String']>;
  aboutQuoteSource_not_contains?: InputMaybe<Scalars['String']>;
  aboutQuoteSource_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  aboutQuoteText_contains?: InputMaybe<Scalars['String']>;
  aboutQuoteText_exists?: InputMaybe<Scalars['Boolean']>;
  aboutQuoteText_not_contains?: InputMaybe<Scalars['String']>;
  contentfulMetadata?: InputMaybe<ContentfulMetadataFilter>;
  footerAddress?: InputMaybe<Scalars['String']>;
  footerAddress_contains?: InputMaybe<Scalars['String']>;
  footerAddress_exists?: InputMaybe<Scalars['Boolean']>;
  footerAddress_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerAddress_not?: InputMaybe<Scalars['String']>;
  footerAddress_not_contains?: InputMaybe<Scalars['String']>;
  footerAddress_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerBrandDescription?: InputMaybe<Scalars['String']>;
  footerBrandDescription_contains?: InputMaybe<Scalars['String']>;
  footerBrandDescription_exists?: InputMaybe<Scalars['Boolean']>;
  footerBrandDescription_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerBrandDescription_not?: InputMaybe<Scalars['String']>;
  footerBrandDescription_not_contains?: InputMaybe<Scalars['String']>;
  footerBrandDescription_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerBusinessHours?: InputMaybe<Scalars['String']>;
  footerBusinessHours_contains?: InputMaybe<Scalars['String']>;
  footerBusinessHours_exists?: InputMaybe<Scalars['Boolean']>;
  footerBusinessHours_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerBusinessHours_not?: InputMaybe<Scalars['String']>;
  footerBusinessHours_not_contains?: InputMaybe<Scalars['String']>;
  footerBusinessHours_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerEmail?: InputMaybe<Scalars['String']>;
  footerEmail_contains?: InputMaybe<Scalars['String']>;
  footerEmail_exists?: InputMaybe<Scalars['Boolean']>;
  footerEmail_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerEmail_not?: InputMaybe<Scalars['String']>;
  footerEmail_not_contains?: InputMaybe<Scalars['String']>;
  footerEmail_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerPhone?: InputMaybe<Scalars['String']>;
  footerPhone_contains?: InputMaybe<Scalars['String']>;
  footerPhone_exists?: InputMaybe<Scalars['Boolean']>;
  footerPhone_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  footerPhone_not?: InputMaybe<Scalars['String']>;
  footerPhone_not_contains?: InputMaybe<Scalars['String']>;
  footerPhone_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  founderBio_contains?: InputMaybe<Scalars['String']>;
  founderBio_exists?: InputMaybe<Scalars['Boolean']>;
  founderBio_not_contains?: InputMaybe<Scalars['String']>;
  founderName?: InputMaybe<Scalars['String']>;
  founderName_contains?: InputMaybe<Scalars['String']>;
  founderName_exists?: InputMaybe<Scalars['Boolean']>;
  founderName_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  founderName_not?: InputMaybe<Scalars['String']>;
  founderName_not_contains?: InputMaybe<Scalars['String']>;
  founderName_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  founderPicture_exists?: InputMaybe<Scalars['Boolean']>;
  founderTitle?: InputMaybe<Scalars['String']>;
  founderTitle_contains?: InputMaybe<Scalars['String']>;
  founderTitle_exists?: InputMaybe<Scalars['Boolean']>;
  founderTitle_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  founderTitle_not?: InputMaybe<Scalars['String']>;
  founderTitle_not_contains?: InputMaybe<Scalars['String']>;
  founderTitle_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  internalName?: InputMaybe<Scalars['String']>;
  internalName_contains?: InputMaybe<Scalars['String']>;
  internalName_exists?: InputMaybe<Scalars['Boolean']>;
  internalName_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  internalName_not?: InputMaybe<Scalars['String']>;
  internalName_not_contains?: InputMaybe<Scalars['String']>;
  internalName_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  productsArtifact?: InputMaybe<CfProductNestedFilter>;
  productsArtifactCollection_exists?: InputMaybe<Scalars['Boolean']>;
  productsCategory_contains_all?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  productsCategory_contains_none?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  productsCategory_contains_some?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  productsCategory_exists?: InputMaybe<Scalars['Boolean']>;
  productsDescription_contains?: InputMaybe<Scalars['String']>;
  productsDescription_exists?: InputMaybe<Scalars['Boolean']>;
  productsDescription_not_contains?: InputMaybe<Scalars['String']>;
  productsPlant?: InputMaybe<CfProductNestedFilter>;
  productsPlantCollection_exists?: InputMaybe<Scalars['Boolean']>;
  productsTitle?: InputMaybe<Scalars['String']>;
  productsTitle_contains?: InputMaybe<Scalars['String']>;
  productsTitle_exists?: InputMaybe<Scalars['Boolean']>;
  productsTitle_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  productsTitle_not?: InputMaybe<Scalars['String']>;
  productsTitle_not_contains?: InputMaybe<Scalars['String']>;
  productsTitle_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  sys?: InputMaybe<SysFilter>;
};

export type PageLandingFounderBio = {
  __typename?: 'PageLandingFounderBio';
  json: Scalars['JSON'];
  links: PageLandingFounderBioLinks;
};

export type PageLandingFounderBioAssets = {
  __typename?: 'PageLandingFounderBioAssets';
  block: Array<Maybe<Asset>>;
  hyperlink: Array<Maybe<Asset>>;
};

export type PageLandingFounderBioEntries = {
  __typename?: 'PageLandingFounderBioEntries';
  block: Array<Maybe<Entry>>;
  hyperlink: Array<Maybe<Entry>>;
  inline: Array<Maybe<Entry>>;
};

export type PageLandingFounderBioLinks = {
  __typename?: 'PageLandingFounderBioLinks';
  assets: PageLandingFounderBioAssets;
  entries: PageLandingFounderBioEntries;
  resources: PageLandingFounderBioResources;
};

export type PageLandingFounderBioResources = {
  __typename?: 'PageLandingFounderBioResources';
  block: Array<PageLandingFounderBioResourcesBlock>;
  hyperlink: Array<PageLandingFounderBioResourcesHyperlink>;
  inline: Array<PageLandingFounderBioResourcesInline>;
};

export type PageLandingFounderBioResourcesBlock = ResourceLink & {
  __typename?: 'PageLandingFounderBioResourcesBlock';
  sys: ResourceSys;
};

export type PageLandingFounderBioResourcesHyperlink = ResourceLink & {
  __typename?: 'PageLandingFounderBioResourcesHyperlink';
  sys: ResourceSys;
};

export type PageLandingFounderBioResourcesInline = ResourceLink & {
  __typename?: 'PageLandingFounderBioResourcesInline';
  sys: ResourceSys;
};

export type PageLandingLinkingCollections = {
  __typename?: 'PageLandingLinkingCollections';
  entryCollection?: Maybe<EntryCollection>;
};


export type PageLandingLinkingCollectionsEntryCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};

export enum PageLandingOrder {
  AboutImageCaptionAsc = 'aboutImageCaption_ASC',
  AboutImageCaptionDesc = 'aboutImageCaption_DESC',
  AboutQuoteSourceAsc = 'aboutQuoteSource_ASC',
  AboutQuoteSourceDesc = 'aboutQuoteSource_DESC',
  FooterAddressAsc = 'footerAddress_ASC',
  FooterAddressDesc = 'footerAddress_DESC',
  FooterBrandDescriptionAsc = 'footerBrandDescription_ASC',
  FooterBrandDescriptionDesc = 'footerBrandDescription_DESC',
  FooterBusinessHoursAsc = 'footerBusinessHours_ASC',
  FooterBusinessHoursDesc = 'footerBusinessHours_DESC',
  FooterEmailAsc = 'footerEmail_ASC',
  FooterEmailDesc = 'footerEmail_DESC',
  FooterPhoneAsc = 'footerPhone_ASC',
  FooterPhoneDesc = 'footerPhone_DESC',
  FounderNameAsc = 'founderName_ASC',
  FounderNameDesc = 'founderName_DESC',
  FounderTitleAsc = 'founderTitle_ASC',
  FounderTitleDesc = 'founderTitle_DESC',
  InternalNameAsc = 'internalName_ASC',
  InternalNameDesc = 'internalName_DESC',
  ProductsTitleAsc = 'productsTitle_ASC',
  ProductsTitleDesc = 'productsTitle_DESC',
  SysFirstPublishedAtAsc = 'sys_firstPublishedAt_ASC',
  SysFirstPublishedAtDesc = 'sys_firstPublishedAt_DESC',
  SysIdAsc = 'sys_id_ASC',
  SysIdDesc = 'sys_id_DESC',
  SysPublishedAtAsc = 'sys_publishedAt_ASC',
  SysPublishedAtDesc = 'sys_publishedAt_DESC',
  SysPublishedVersionAsc = 'sys_publishedVersion_ASC',
  SysPublishedVersionDesc = 'sys_publishedVersion_DESC'
}

export type PageLandingProductsArtifactCollection = {
  __typename?: 'PageLandingProductsArtifactCollection';
  items: Array<Maybe<Product>>;
  limit: Scalars['Int'];
  skip: Scalars['Int'];
  total: Scalars['Int'];
};

export enum PageLandingProductsArtifactCollectionOrder {
  InternalNameAsc = 'internalName_ASC',
  InternalNameDesc = 'internalName_DESC',
  IsSellableAsc = 'isSellable_ASC',
  IsSellableDesc = 'isSellable_DESC',
  PriceAsc = 'price_ASC',
  PriceDesc = 'price_DESC',
  SubTitleAsc = 'subTitle_ASC',
  SubTitleDesc = 'subTitle_DESC',
  SysFirstPublishedAtAsc = 'sys_firstPublishedAt_ASC',
  SysFirstPublishedAtDesc = 'sys_firstPublishedAt_DESC',
  SysIdAsc = 'sys_id_ASC',
  SysIdDesc = 'sys_id_DESC',
  SysPublishedAtAsc = 'sys_publishedAt_ASC',
  SysPublishedAtDesc = 'sys_publishedAt_DESC',
  SysPublishedVersionAsc = 'sys_publishedVersion_ASC',
  SysPublishedVersionDesc = 'sys_publishedVersion_DESC',
  TitleAsc = 'title_ASC',
  TitleDesc = 'title_DESC'
}

export type PageLandingProductsDescription = {
  __typename?: 'PageLandingProductsDescription';
  json: Scalars['JSON'];
  links: PageLandingProductsDescriptionLinks;
};

export type PageLandingProductsDescriptionAssets = {
  __typename?: 'PageLandingProductsDescriptionAssets';
  block: Array<Maybe<Asset>>;
  hyperlink: Array<Maybe<Asset>>;
};

export type PageLandingProductsDescriptionEntries = {
  __typename?: 'PageLandingProductsDescriptionEntries';
  block: Array<Maybe<Entry>>;
  hyperlink: Array<Maybe<Entry>>;
  inline: Array<Maybe<Entry>>;
};

export type PageLandingProductsDescriptionLinks = {
  __typename?: 'PageLandingProductsDescriptionLinks';
  assets: PageLandingProductsDescriptionAssets;
  entries: PageLandingProductsDescriptionEntries;
  resources: PageLandingProductsDescriptionResources;
};

export type PageLandingProductsDescriptionResources = {
  __typename?: 'PageLandingProductsDescriptionResources';
  block: Array<PageLandingProductsDescriptionResourcesBlock>;
  hyperlink: Array<PageLandingProductsDescriptionResourcesHyperlink>;
  inline: Array<PageLandingProductsDescriptionResourcesInline>;
};

export type PageLandingProductsDescriptionResourcesBlock = ResourceLink & {
  __typename?: 'PageLandingProductsDescriptionResourcesBlock';
  sys: ResourceSys;
};

export type PageLandingProductsDescriptionResourcesHyperlink = ResourceLink & {
  __typename?: 'PageLandingProductsDescriptionResourcesHyperlink';
  sys: ResourceSys;
};

export type PageLandingProductsDescriptionResourcesInline = ResourceLink & {
  __typename?: 'PageLandingProductsDescriptionResourcesInline';
  sys: ResourceSys;
};

export type PageLandingProductsPlantCollection = {
  __typename?: 'PageLandingProductsPlantCollection';
  items: Array<Maybe<Product>>;
  limit: Scalars['Int'];
  skip: Scalars['Int'];
  total: Scalars['Int'];
};

export enum PageLandingProductsPlantCollectionOrder {
  InternalNameAsc = 'internalName_ASC',
  InternalNameDesc = 'internalName_DESC',
  IsSellableAsc = 'isSellable_ASC',
  IsSellableDesc = 'isSellable_DESC',
  PriceAsc = 'price_ASC',
  PriceDesc = 'price_DESC',
  SubTitleAsc = 'subTitle_ASC',
  SubTitleDesc = 'subTitle_DESC',
  SysFirstPublishedAtAsc = 'sys_firstPublishedAt_ASC',
  SysFirstPublishedAtDesc = 'sys_firstPublishedAt_DESC',
  SysIdAsc = 'sys_id_ASC',
  SysIdDesc = 'sys_id_DESC',
  SysPublishedAtAsc = 'sys_publishedAt_ASC',
  SysPublishedAtDesc = 'sys_publishedAt_DESC',
  SysPublishedVersionAsc = 'sys_publishedVersion_ASC',
  SysPublishedVersionDesc = 'sys_publishedVersion_DESC',
  TitleAsc = 'title_ASC',
  TitleDesc = 'title_DESC'
}

/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type Product = Entry & _Node & {
  __typename?: 'Product';
  _id: Scalars['ID'];
  contentfulMetadata: ContentfulMetadata;
  coverImage?: Maybe<Asset>;
  detailImagesCollection?: Maybe<AssetCollection>;
  internalName?: Maybe<Scalars['String']>;
  isSellable?: Maybe<Scalars['Boolean']>;
  linkedFrom?: Maybe<ProductLinkingCollections>;
  price?: Maybe<Scalars['Float']>;
  subTitle?: Maybe<Scalars['String']>;
  sys: Sys;
  title?: Maybe<Scalars['String']>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductCoverImageArgs = {
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductDetailImagesCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductInternalNameArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductIsSellableArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductLinkedFromArgs = {
  allowedLocales?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductPriceArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductSubTitleArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


/** 商品 [See type definition](https://app.contentful.com/spaces/qq471uaxrebd/content_types/product) */
export type ProductTitleArgs = {
  locale?: InputMaybe<Scalars['String']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};

export type ProductCollection = {
  __typename?: 'ProductCollection';
  items: Array<Maybe<Product>>;
  limit: Scalars['Int'];
  skip: Scalars['Int'];
  total: Scalars['Int'];
};

export type ProductFilter = {
  AND?: InputMaybe<Array<InputMaybe<ProductFilter>>>;
  OR?: InputMaybe<Array<InputMaybe<ProductFilter>>>;
  contentfulMetadata?: InputMaybe<ContentfulMetadataFilter>;
  coverImage_exists?: InputMaybe<Scalars['Boolean']>;
  detailImagesCollection_exists?: InputMaybe<Scalars['Boolean']>;
  internalName?: InputMaybe<Scalars['String']>;
  internalName_contains?: InputMaybe<Scalars['String']>;
  internalName_exists?: InputMaybe<Scalars['Boolean']>;
  internalName_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  internalName_not?: InputMaybe<Scalars['String']>;
  internalName_not_contains?: InputMaybe<Scalars['String']>;
  internalName_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  isSellable?: InputMaybe<Scalars['Boolean']>;
  isSellable_exists?: InputMaybe<Scalars['Boolean']>;
  isSellable_not?: InputMaybe<Scalars['Boolean']>;
  price?: InputMaybe<Scalars['Float']>;
  price_exists?: InputMaybe<Scalars['Boolean']>;
  price_gt?: InputMaybe<Scalars['Float']>;
  price_gte?: InputMaybe<Scalars['Float']>;
  price_in?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  price_lt?: InputMaybe<Scalars['Float']>;
  price_lte?: InputMaybe<Scalars['Float']>;
  price_not?: InputMaybe<Scalars['Float']>;
  price_not_in?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  subTitle?: InputMaybe<Scalars['String']>;
  subTitle_contains?: InputMaybe<Scalars['String']>;
  subTitle_exists?: InputMaybe<Scalars['Boolean']>;
  subTitle_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  subTitle_not?: InputMaybe<Scalars['String']>;
  subTitle_not_contains?: InputMaybe<Scalars['String']>;
  subTitle_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  sys?: InputMaybe<SysFilter>;
  title?: InputMaybe<Scalars['String']>;
  title_contains?: InputMaybe<Scalars['String']>;
  title_exists?: InputMaybe<Scalars['Boolean']>;
  title_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  title_not?: InputMaybe<Scalars['String']>;
  title_not_contains?: InputMaybe<Scalars['String']>;
  title_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ProductLinkingCollections = {
  __typename?: 'ProductLinkingCollections';
  entryCollection?: Maybe<EntryCollection>;
  pageLandingCollection?: Maybe<PageLandingCollection>;
};


export type ProductLinkingCollectionsEntryCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type ProductLinkingCollectionsPageLandingCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Array<InputMaybe<ProductLinkingCollectionsPageLandingCollectionOrder>>>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};

export enum ProductLinkingCollectionsPageLandingCollectionOrder {
  AboutImageCaptionAsc = 'aboutImageCaption_ASC',
  AboutImageCaptionDesc = 'aboutImageCaption_DESC',
  AboutQuoteSourceAsc = 'aboutQuoteSource_ASC',
  AboutQuoteSourceDesc = 'aboutQuoteSource_DESC',
  FooterAddressAsc = 'footerAddress_ASC',
  FooterAddressDesc = 'footerAddress_DESC',
  FooterBrandDescriptionAsc = 'footerBrandDescription_ASC',
  FooterBrandDescriptionDesc = 'footerBrandDescription_DESC',
  FooterBusinessHoursAsc = 'footerBusinessHours_ASC',
  FooterBusinessHoursDesc = 'footerBusinessHours_DESC',
  FooterEmailAsc = 'footerEmail_ASC',
  FooterEmailDesc = 'footerEmail_DESC',
  FooterPhoneAsc = 'footerPhone_ASC',
  FooterPhoneDesc = 'footerPhone_DESC',
  FounderNameAsc = 'founderName_ASC',
  FounderNameDesc = 'founderName_DESC',
  FounderTitleAsc = 'founderTitle_ASC',
  FounderTitleDesc = 'founderTitle_DESC',
  InternalNameAsc = 'internalName_ASC',
  InternalNameDesc = 'internalName_DESC',
  ProductsTitleAsc = 'productsTitle_ASC',
  ProductsTitleDesc = 'productsTitle_DESC',
  SysFirstPublishedAtAsc = 'sys_firstPublishedAt_ASC',
  SysFirstPublishedAtDesc = 'sys_firstPublishedAt_DESC',
  SysIdAsc = 'sys_id_ASC',
  SysIdDesc = 'sys_id_DESC',
  SysPublishedAtAsc = 'sys_publishedAt_ASC',
  SysPublishedAtDesc = 'sys_publishedAt_DESC',
  SysPublishedVersionAsc = 'sys_publishedVersion_ASC',
  SysPublishedVersionDesc = 'sys_publishedVersion_DESC'
}

export enum ProductOrder {
  InternalNameAsc = 'internalName_ASC',
  InternalNameDesc = 'internalName_DESC',
  IsSellableAsc = 'isSellable_ASC',
  IsSellableDesc = 'isSellable_DESC',
  PriceAsc = 'price_ASC',
  PriceDesc = 'price_DESC',
  SubTitleAsc = 'subTitle_ASC',
  SubTitleDesc = 'subTitle_DESC',
  SysFirstPublishedAtAsc = 'sys_firstPublishedAt_ASC',
  SysFirstPublishedAtDesc = 'sys_firstPublishedAt_DESC',
  SysIdAsc = 'sys_id_ASC',
  SysIdDesc = 'sys_id_DESC',
  SysPublishedAtAsc = 'sys_publishedAt_ASC',
  SysPublishedAtDesc = 'sys_publishedAt_DESC',
  SysPublishedVersionAsc = 'sys_publishedVersion_ASC',
  SysPublishedVersionDesc = 'sys_publishedVersion_DESC',
  TitleAsc = 'title_ASC',
  TitleDesc = 'title_DESC'
}

export type Query = {
  __typename?: 'Query';
  _node?: Maybe<_Node>;
  _nodes: Array<Maybe<_Node>>;
  asset?: Maybe<Asset>;
  assetCollection?: Maybe<AssetCollection>;
  entryCollection?: Maybe<EntryCollection>;
  pageLanding?: Maybe<PageLanding>;
  pageLandingCollection?: Maybe<PageLandingCollection>;
  product?: Maybe<Product>;
  productCollection?: Maybe<ProductCollection>;
};


export type Query_NodeArgs = {
  id: Scalars['ID'];
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type Query_NodesArgs = {
  ids: Array<Scalars['ID']>;
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type QueryAssetArgs = {
  id: Scalars['String'];
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type QueryAssetCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Array<InputMaybe<AssetOrder>>>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
  where?: InputMaybe<AssetFilter>;
};


export type QueryEntryCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Array<InputMaybe<EntryOrder>>>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
  where?: InputMaybe<EntryFilter>;
};


export type QueryPageLandingArgs = {
  id: Scalars['String'];
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type QueryPageLandingCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Array<InputMaybe<PageLandingOrder>>>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
  where?: InputMaybe<PageLandingFilter>;
};


export type QueryProductArgs = {
  id: Scalars['String'];
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
};


export type QueryProductCollectionArgs = {
  limit?: InputMaybe<Scalars['Int']>;
  locale?: InputMaybe<Scalars['String']>;
  order?: InputMaybe<Array<InputMaybe<ProductOrder>>>;
  preview?: InputMaybe<Scalars['Boolean']>;
  skip?: InputMaybe<Scalars['Int']>;
  useFallbackLocale?: InputMaybe<Scalars['Boolean']>;
  where?: InputMaybe<ProductFilter>;
};

export type ResourceLink = {
  sys: ResourceSys;
};

export type ResourceSys = {
  __typename?: 'ResourceSys';
  linkType: Scalars['String'];
  urn: Scalars['String'];
};

export type Sys = {
  __typename?: 'Sys';
  environmentId: Scalars['String'];
  firstPublishedAt?: Maybe<Scalars['DateTime']>;
  id: Scalars['String'];
  /** The locale that was requested. */
  locale?: Maybe<Scalars['String']>;
  publishedAt?: Maybe<Scalars['DateTime']>;
  publishedVersion?: Maybe<Scalars['Int']>;
  spaceId: Scalars['String'];
};

export type SysFilter = {
  firstPublishedAt?: InputMaybe<Scalars['DateTime']>;
  firstPublishedAt_exists?: InputMaybe<Scalars['Boolean']>;
  firstPublishedAt_gt?: InputMaybe<Scalars['DateTime']>;
  firstPublishedAt_gte?: InputMaybe<Scalars['DateTime']>;
  firstPublishedAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  firstPublishedAt_lt?: InputMaybe<Scalars['DateTime']>;
  firstPublishedAt_lte?: InputMaybe<Scalars['DateTime']>;
  firstPublishedAt_not?: InputMaybe<Scalars['DateTime']>;
  firstPublishedAt_not_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  id?: InputMaybe<Scalars['String']>;
  id_contains?: InputMaybe<Scalars['String']>;
  id_exists?: InputMaybe<Scalars['Boolean']>;
  id_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  id_not?: InputMaybe<Scalars['String']>;
  id_not_contains?: InputMaybe<Scalars['String']>;
  id_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  publishedAt?: InputMaybe<Scalars['DateTime']>;
  publishedAt_exists?: InputMaybe<Scalars['Boolean']>;
  publishedAt_gt?: InputMaybe<Scalars['DateTime']>;
  publishedAt_gte?: InputMaybe<Scalars['DateTime']>;
  publishedAt_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  publishedAt_lt?: InputMaybe<Scalars['DateTime']>;
  publishedAt_lte?: InputMaybe<Scalars['DateTime']>;
  publishedAt_not?: InputMaybe<Scalars['DateTime']>;
  publishedAt_not_in?: InputMaybe<Array<InputMaybe<Scalars['DateTime']>>>;
  publishedVersion?: InputMaybe<Scalars['Float']>;
  publishedVersion_exists?: InputMaybe<Scalars['Boolean']>;
  publishedVersion_gt?: InputMaybe<Scalars['Float']>;
  publishedVersion_gte?: InputMaybe<Scalars['Float']>;
  publishedVersion_in?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  publishedVersion_lt?: InputMaybe<Scalars['Float']>;
  publishedVersion_lte?: InputMaybe<Scalars['Float']>;
  publishedVersion_not?: InputMaybe<Scalars['Float']>;
  publishedVersion_not_in?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
};

/**
 * Represents a taxonomy concept entity for finding and organizing content easily.
 *         Find out more here: https://www.contentful.com/developers/docs/references/content-delivery-api/#/reference/content-concepts
 */
export type TaxonomyConcept = {
  __typename?: 'TaxonomyConcept';
  id?: Maybe<Scalars['String']>;
};

export type TimelineFilterInput = {
  /** Preview content starting from a given release date */
  release_lte?: InputMaybe<Scalars['String']>;
  /** Preview content starting from a given timestamp */
  timestamp_lte?: InputMaybe<Scalars['DateTime']>;
};

export type _Node = {
  _id: Scalars['ID'];
};

export type CfProductNestedFilter = {
  AND?: InputMaybe<Array<InputMaybe<CfProductNestedFilter>>>;
  OR?: InputMaybe<Array<InputMaybe<CfProductNestedFilter>>>;
  contentfulMetadata?: InputMaybe<ContentfulMetadataFilter>;
  coverImage_exists?: InputMaybe<Scalars['Boolean']>;
  detailImagesCollection_exists?: InputMaybe<Scalars['Boolean']>;
  internalName?: InputMaybe<Scalars['String']>;
  internalName_contains?: InputMaybe<Scalars['String']>;
  internalName_exists?: InputMaybe<Scalars['Boolean']>;
  internalName_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  internalName_not?: InputMaybe<Scalars['String']>;
  internalName_not_contains?: InputMaybe<Scalars['String']>;
  internalName_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  isSellable?: InputMaybe<Scalars['Boolean']>;
  isSellable_exists?: InputMaybe<Scalars['Boolean']>;
  isSellable_not?: InputMaybe<Scalars['Boolean']>;
  price?: InputMaybe<Scalars['Float']>;
  price_exists?: InputMaybe<Scalars['Boolean']>;
  price_gt?: InputMaybe<Scalars['Float']>;
  price_gte?: InputMaybe<Scalars['Float']>;
  price_in?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  price_lt?: InputMaybe<Scalars['Float']>;
  price_lte?: InputMaybe<Scalars['Float']>;
  price_not?: InputMaybe<Scalars['Float']>;
  price_not_in?: InputMaybe<Array<InputMaybe<Scalars['Float']>>>;
  subTitle?: InputMaybe<Scalars['String']>;
  subTitle_contains?: InputMaybe<Scalars['String']>;
  subTitle_exists?: InputMaybe<Scalars['Boolean']>;
  subTitle_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  subTitle_not?: InputMaybe<Scalars['String']>;
  subTitle_not_contains?: InputMaybe<Scalars['String']>;
  subTitle_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  sys?: InputMaybe<SysFilter>;
  title?: InputMaybe<Scalars['String']>;
  title_contains?: InputMaybe<Scalars['String']>;
  title_exists?: InputMaybe<Scalars['Boolean']>;
  title_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
  title_not?: InputMaybe<Scalars['String']>;
  title_not_contains?: InputMaybe<Scalars['String']>;
  title_not_in?: InputMaybe<Array<InputMaybe<Scalars['String']>>>;
};

export type ImageFieldsFragment = { __typename: 'Asset', title?: string | null, description?: string | null, width?: number | null, height?: number | null, url?: string | null, contentType?: string | null, sys: { __typename?: 'Sys', id: string } };

export type ProductFieldsFragment = { __typename: 'Product', title?: string | null, internalName?: string | null, subTitle?: string | null, price?: number | null, isSellable?: boolean | null, sys: { __typename?: 'Sys', id: string }, coverImage?: (
    { __typename?: 'Asset' }
    & ImageFieldsFragment
  ) | null };

export type PageLandingFieldsFragment = { __typename: 'PageLanding', internalName?: string | null, aboutQuoteSource?: string | null, aboutImageCaption?: string | null, productsTitle?: string | null, productsCategory?: Array<string | null> | null, founderName?: string | null, founderTitle?: string | null, footerAddress?: string | null, footerEmail?: string | null, footerPhone?: string | null, footerBusinessHours?: string | null, footerBrandDescription?: string | null, sys: { __typename?: 'Sys', id: string }, aboutQuoteText?: { __typename?: 'PageLandingAboutQuoteText', json: any } | null, aboutDescription?: { __typename?: 'PageLandingAboutDescription', json: any } | null, aboutImage?: (
    { __typename?: 'Asset' }
    & ImageFieldsFragment
  ) | null, productsDescription?: { __typename?: 'PageLandingProductsDescription', json: any } | null, productsArtifactCollection?: { __typename?: 'PageLandingProductsArtifactCollection', items: Array<(
      { __typename?: 'Product' }
      & ProductFieldsFragment
    ) | null> } | null, productsPlantCollection?: { __typename?: 'PageLandingProductsPlantCollection', items: Array<(
      { __typename?: 'Product' }
      & ProductFieldsFragment
    ) | null> } | null, founderBio?: { __typename?: 'PageLandingFounderBio', json: any } | null, founderPicture?: (
    { __typename?: 'Asset' }
    & ImageFieldsFragment
  ) | null };

export type PageLandingQueryVariables = Exact<{
  locale?: InputMaybe<Scalars['String']>;
  preview?: InputMaybe<Scalars['Boolean']>;
}>;


export type PageLandingQuery = { __typename?: 'Query', pageLandingCollection?: { __typename?: 'PageLandingCollection', items: Array<(
      { __typename?: 'PageLanding' }
      & PageLandingFieldsFragment
    ) | null> } | null };

export const ImageFieldsFragmentDoc = gql`
    fragment ImageFields on Asset {
  __typename
  sys {
    id
  }
  title
  description
  width
  height
  url
  contentType
}
    `;
export const ProductFieldsFragmentDoc = gql`
    fragment ProductFields on Product {
  __typename
  sys {
    id
  }
  title
  internalName
  subTitle
  price
  isSellable
  coverImage {
    ...ImageFields
  }
}
    `;
export const PageLandingFieldsFragmentDoc = gql`
    fragment PageLandingFields on PageLanding {
  __typename
  sys {
    id
  }
  internalName
  aboutQuoteText {
    json
  }
  aboutQuoteSource
  aboutDescription {
    json
  }
  aboutImage {
    ...ImageFields
  }
  aboutImageCaption
  productsTitle
  productsDescription {
    json
  }
  productsCategory
  productsArtifactCollection(limit: 10) {
    items {
      ...ProductFields
    }
  }
  productsPlantCollection(limit: 10) {
    items {
      ...ProductFields
    }
  }
  founderName
  founderTitle
  founderBio {
    json
  }
  founderPicture {
    ...ImageFields
  }
  footerAddress
  footerEmail
  footerPhone
  footerBusinessHours
  footerBrandDescription
}
    `;
export const PageLandingDocument = gql`
    query pageLanding($locale: String, $preview: Boolean) {
  pageLandingCollection(limit: 1, locale: $locale, preview: $preview) {
    items {
      ...PageLandingFields
    }
  }
}
    ${PageLandingFieldsFragmentDoc}
${ImageFieldsFragmentDoc}
${ProductFieldsFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType) => action();

export function pageLandingQuerySdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    pageLanding(variables?: PageLandingQueryVariables, requestHeaders?: Dom.RequestInit["headers"]): Promise<PageLandingQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<PageLandingQuery>(PageLandingDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'pageLanding', 'query');
    }
  };
}
export type Sdk = ReturnType<typeof pageLandingQuerySdk>;