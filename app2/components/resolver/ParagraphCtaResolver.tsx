import { CTA } from "../drupal/CTA"
import { resolveJsonApiLink } from "./helpers"

export const ParagraphCtaResolver = async({
  id,
  heading,
  description,
  actions,
}: any) => {
  const actionsData=await Promise.all(
  actions.map(resolveJsonApiLink)
)
  return (
    <CTA
      id={id}
      key={id}
      heading={heading}
      description={description}
      actions={actionsData}
    />
  )
}
