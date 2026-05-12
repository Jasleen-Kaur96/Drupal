import { gql } from "@urql/core";
import { getClient } from "@/utils/client";
import { calculatePath } from "@/utils/routes";
import { NodeArticleFragment, NodePageFragment, NodePropertyPageFragment } from "@/graphql/fragments/node";

export async function getDrupalData({
  params,
  searchParams,
}: {
  params: { slug: string[] };
  searchParams: Record<string, string>;
}) {
  // const pathFromParams = params.slug ? `/${params.slug.join("/")}` : "/";
  const slug = params.slug?.join("/");

let pathFromParams = !slug ? "/" : `/${slug}`;

if (pathFromParams === "/home") {
  pathFromParams = "/";
}

  const client = await getClient();

  const { data, error } = await client.query(
    gql`${NodePageFragment},${NodeArticleFragment},${NodePropertyPageFragment}
      query getContentByPath($path: String!) {
        route(path: $path) {
        __typename
          ... on RouteInternal {
            entity {
              ... on NodeArticle {
                __typename
                title
                path
                image {
                  __typename
                  ... on MediaImage {
                    mediaImage {
                      url
                      width
                      height
                      alt
                    }
                  }
                }
                body {
                  value
                }
                ...NodeArticleFragment
              }
              ... on NodePropertypage {
                __typename
                title
                ...NodePropertyPageFragment
              }
              ... on NodePage {
                __typename
                title
                path
                image {
                  __typename
                  ... on MediaImage {
                    mediaImage {
                      url
                      width
                      height
                      alt
                    }
                  }
                }
                 ...NodePageFragment
              }
            }
          }
          ... on RouteRedirect {
            __typename
            url
          }
        }
      }
    `,
    {
      path: calculatePath({
        path: pathFromParams,
        token: searchParams?.token,
      }),
    }
  );

  if (error) {
    throw new Error("Error fetching Drupal data");
  }

  if (!data?.route) {
    throw new Error("No route found");
  }

  return data.route;
}