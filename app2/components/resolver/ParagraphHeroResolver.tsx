import { ParagraphHero } from "../drupal/ParagraphHero"
import { Link, resolveJsonApiLink, resolveMediaImage } from "./helpers";

interface ParagraphHeroResolverProps {
    id: string;
  description: string;
  heading: string;
  image: any;
  actions: Link[];
}

export default async function ParagraphHeroResolver({
    id,
  description,
  heading,
  image,
  actions,
}: ParagraphHeroResolverProps) {

  const paragraph = {
    description: description,
    heading: heading,
    image: resolveMediaImage(image),
    actions: await Promise.all(
  actions.map(resolveJsonApiLink)
)
  }

  return <ParagraphHero key={id} paragraph={paragraph} />
}
