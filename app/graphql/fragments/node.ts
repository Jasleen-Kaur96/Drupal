import { MediaImageFragment } from "@/graphql/fragments/media";
import { MetatagFragment } from "@/graphql/fragments/metatag";
import { UserFragment } from "@/graphql/fragments/user";
import { graphql } from "@/graphql/gql.tada";
import { ParagraphUnionFragment } from "./paragraph";

export const NodePageFragment = graphql(
  `
    fragment NodePageFragment on NodePage {
      __typename
      status
      id
      title
      showTitle
      summary
      image {
        ...MediaImageFragment
      }
      metatag {
        ...MetatagFragment
      }
      components {
        ...ParagraphUnionFragment
      }
    }
  `,
  [MediaImageFragment, MetatagFragment, ParagraphUnionFragment],
);

export const NodePropertyPageFragment = graphql(`
  fragment NodePropertyPageFragment on NodePropertypage {
    __typename
    id
    title
    path
    price
    location
    bedrooms
    bathrooms
    area
    propertyType
    featured
    description {
      value
      processed
    }
    propertyImage {
      ...MediaImageFragment
    }
    gallery {
      __typename
      ... on MediaImage {
        mediaImage {
          url
          alt
        }
      }
    }
  }
`);

export const NodeArticleFragment = graphql(
  `
    fragment NodeArticleFragment on NodeArticle {
      __typename
      id
      title
      summary
      path
      changed {
        timestamp
      }
      image {
        ...MediaImageFragment
      }
      author {
        ...UserFragment
      }
      metatag {
        ...MetatagFragment
      }
      body {
        processed
      }
    }
  `,
  [MediaImageFragment, UserFragment, MetatagFragment],
);

export const NodeArticleTeaserFragment = graphql(
  `
    fragment NodeArticleTeaserFragment on NodeArticle {
      __typename
      id
      title
      summary
      path
      image {
        ...MediaImageFragment
      }
      author {
        ...UserFragment
      }
    }
  `,
  [MediaImageFragment, UserFragment],
);
