import type { Metadata } from "next";
import { calculateMetaTags } from "@/utils/metatags";
import { getDrupalData } from "@/lib/drupal/getDrupalData";
import NodePageComponent from "@/integration/node/NodePage";
import NodeArticleComponent from "@/integration/node/NodeArticle";
import SearchBar from "@/components/blocks/SearchBar/page";
import Carousel from "@/components/ui/carousel";
import homeSlides from "@/constants/homeSlides";
import NodePropertyComponent from "@/integration/node/NodeProperty";
import { getPathListData } from "@/services/queryHelper";

export const dynamic = "force-static";

export async function generateStaticParams() {
 
  const { data }: { data: any } = await getPathListData()

  const extract = (collection?: any) =>
    collection?.edges?.map((e: any) => e.node.path) || [];

  const paths = [
    ...extract(data?.nodePages),
    ...extract(data?.nodeArticles),
    ...extract(data?.nodePropertypages),
  ];

  return paths
    .filter(Boolean)
    .map((path: string) => ({
      slug: path.split("/").filter(Boolean),
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string>>;
}): Promise<Metadata> {
  const { node } = await getDrupalData({
    params: await params,
    searchParams: {},
  });

  return calculateMetaTags(node?.__typename, node);
}

export default async function Page({params, searchParams}:{
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string>>;
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const route = await getDrupalData({
    params: resolvedParams,
    searchParams: resolvedSearchParams,
  });
  

  if (route.__typename === "RouteRedirect") {
    return null;
  }

  const node = route.entity;

  if (!node) {
    return <div>No content found</div>;
  }

  return (
    <>
      {node.__typename == "NodeArticle" && <NodeArticleComponent node={node} />}
      {node.__typename == "NodePage" && (
        <>
          {node?.path == "/" || node?.path == "/home" ? (
            <>
              <Carousel items={homeSlides} autoPlay />
              <SearchBar />
            </>
          ) : null}
          <NodePageComponent node={node} />
        </>
      )}
      {node.__typename == "NodePropertypage" && (
        <>
          <NodePropertyComponent node={node} />
        </>
      )}
    </>
  );
}
