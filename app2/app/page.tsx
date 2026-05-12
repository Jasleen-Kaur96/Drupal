import { ArticleTeaser } from "@/components/drupal/ArticleTeaser"
import SearchBar from "@/components/drupal/SearchBar"
import { resolveComponents } from "@/components/resolver/components"
import Carousel from "@/components/ui/carousel"
import homeSlides from "@/constants/homeSlides"
import { drupal } from "@/lib/drupal"
import type { Metadata } from "next"
import type { DrupalNode } from "next-drupal"

export const metadata: Metadata = {
  description: "A Next.js site powered by a Drupal backend.",
}

export default async function Home() {
  const node = await drupal.getResourceByPath("/home", {
    params: {
      include:
        "field_components,field_components.field_image,field_components.field_image.field_media_image,field_components.field_items,field_components.field_items.field_image,field_components.field_items.field_image.field_media_image,field_components.field_items.field_path,field_components.field_author,field_components.field_author.field_image,field_components.field_author.field_image.field_media_image",
    },
  })
  const { showTitle, title, field_components } = node as DrupalNode
  const resolvedComponents = resolveComponents({ components: field_components })

  return (
    <>
      <>
        {showTitle && (
          <h1 className="container mx-auto text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl dark:text-gray-100">
            {title}
          </h1>
        )}
              <Carousel items={homeSlides} autoPlay />
              <SearchBar />
        {resolvedComponents}
      </>
    </>
  )
}
