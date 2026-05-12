import { absoluteUrl } from "@/lib/utils"
import { ButtonProps, LinkProps } from "../primitives"
import { ResolvedImage } from "./ParagraphLogoGroupResolver"

export interface DrupalLinkProps {
  title: string
  uri: string
}

export type Link = {
  title: string;
  uri: string;
  internal?: boolean;
};

export const resolveLink = (id: string, link: DrupalLinkProps): LinkProps => {
  const { title, uri } = link

  if (!title || !uri) {
    return {} as LinkProps
  }

  return {
    id,
    text:title,
    href:uri,
  }
}

export interface MediaProps {
  alt: string
    src: string
    width?: number
    height?: number
}

type HeroAction = {
  text: string;
  href: string;
  variant?: 
    ButtonProps["variant"]
};

export const resolveMediaImage = (media:ResolvedImage):MediaProps => {
  if (!media) {
    return {} as MediaProps
  }

  const { field_media_image } = media
  if (!field_media_image) {
    return {} as MediaProps
  }

  const image = field_media_image
  if (!image) {
    return {} as MediaProps
  }
  return {
    alt: image.resourceIdObjMeta.alt || "",
    src: absoluteUrl(image.uri.url),
    width: image.resourceIdObjMeta.width,
    height: image.resourceIdObjMeta.height,
  }
}

export const resolveJsonApiLink = async (link: Link): Promise<HeroAction> => {
  const href = await resolveAlias(link.uri)
    return {
      text: link.title,
      href,
      variant: "default",
    }
  }
  export async function resolveAlias(path: string) {
    if (!path.startsWith("entity")) return path

  try {
    const id = path.split("/")[1]
      path=`/node/${id}`
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}/router/translate-path?path=${path}`
    )

    const data = await res.json()
    return data?.resolved || path
  } catch {
    return path
  }
}
