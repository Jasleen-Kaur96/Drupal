import { Suspense } from "react";
import SearchClient from "./SearchClient";
export const dynamic = "force-static";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading search...</div>}>
      <SearchClient />
    </Suspense>
  );
}
