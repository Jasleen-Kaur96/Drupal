import { LogoGroup } from "../drupal/ParagraphLogoGroup"
import { DrupalLinkProps, resolveLink, resolveMediaImage } from "./helpers"


type LogoProps = {
  id: string
  field_image: ResolvedImage
  field_link: DrupalLinkProps
}

interface ParagraphLogoGroupResolverProps {
  heading: string
  items: LogoProps[]
}

export type ResolvedImage = {
  field_media_image: {
    resourceIdObjMeta:{
      alt: string
      width: number
      height: number
    }
    uri: {
      url: string
    }
  }
}

export default function ParagraphLogoGroupResolver({
  heading,
  items,
}: ParagraphLogoGroupResolverProps) {
  const logos = items
    ? items.map((item) => {
        const { id, field_link: linkData, field_image: image } = item
        const link = linkData ? resolveLink(id, linkData) : undefined

        return {
          id,
          image: {
            ...resolveMediaImage(image),
            className: "h-12",
          },
          link,
        }
      })
    : []
  return <LogoGroup heading={heading} logos={logos} />
}
