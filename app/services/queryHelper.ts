import { getClient } from "@/utils/client"
import { PathListQuery } from "./queries"

interface AllPagesDetailsProps {
  title: string
  type: string
  url: string
}

export async function getPathListData() {
const client = await getClient();
const result = await client.query(PathListQuery, {}).toPromise();


const data = result.data;
  return {
    data: (data?.allPagesDetails as any)
      ?.results as Array<AllPagesDetailsProps>,
  }
}