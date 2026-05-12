import { graphql } from "gql.tada";

export const PathListQuery = graphql(
 `query GetAllPaths {
  nodePages(first: 100) {
    edges {
      node {
        path
      }
    }
  }
  nodeArticles(first: 100) {
    edges {
      node {
        path
      }
    }
  }
  nodePropertypages(first: 100) {
    edges {
      node {
        path
      }
    }
  }
} 
  `)