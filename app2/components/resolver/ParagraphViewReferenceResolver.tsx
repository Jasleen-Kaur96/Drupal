import { CardGroup } from "../drupal/CardGroup"
import { resolveMediaImage } from "./helpers"
import { ResolvedImage } from "./ParagraphLogoGroupResolver"
interface Cards {
  field_image: ResolvedImage
  path: {
    alias: string
  }
  field_summary: string
  title: string
}

interface ParagraphViewReferenceProps {
  id: string
  heading: string
  subheading: string
  description: string
  view: string
  display: string
  cards: Cards[]
}

// type ReferenceFragment = (
//   | FragmentOf<typeof ViewBlogTeaserResultFragment>
//   | FragmentOf<typeof ViewBlogTeaserFeaturedResultFragment>
// ) & { __typename: string };

// const calculateReference = (referenceFragment: ReferenceFragment) => {
//   if (referenceFragment.__typename === "ViewBlogTeaserResult") {
//     return readFragment(
//       ViewBlogTeaserResultFragment,
//       referenceFragment as FragmentOf<typeof ViewBlogTeaserResultFragment>,
//     );
//   }

//   if (referenceFragment.__typename === "ViewBlogTeaserFeaturedResult") {
//     return readFragment(
//       ViewBlogTeaserFeaturedResultFragment,
//       referenceFragment as FragmentOf<
//         typeof ViewBlogTeaserFeaturedResultFragment
//       >,
//     );
//   }
// };

export const ParagraphViewReferenceResolver = ({
  id,
  heading,
  subheading,
  description,
  view,
  display,
  cards,
}: ParagraphViewReferenceProps) => {
  const cardData = cards
    ? cards.map((item: Cards) => {
        const type = "teaser"
        const { field_image, path, field_summary, title } = item
        const details = {
          href: path.alias || "",
          text: "Read post",
          internal: true,
        }

        if (!field_image) {
          return { heading: title, summary: field_summary, type, details }
        }

        return {
          heading: title,
          summary: field_summary,
          type,
          details,
          image: resolveMediaImage(field_image),
        }
      })
    : []

  //   if (type === "blog" && display === "teaser_featured") {
  //     const featured = cards[0];
  //     const remainingCards = cards.splice(1);

  //     return (
  //       <div id={id}>
  //         <ParagraphHero
  //           heading={featured.heading}
  //           image={featured.image}
  //           description={featured.summary}
  //           actions={[
  //             {
  //               href: featured.details.href || "",
  //               text: featured.details.text || "",
  //               internal: true,
  //             },
  //           ]}
  //         />
  //         {cards && (
  //           <CardGroup
  //             key={id}
  //             heading={heading || ""}
  //             subheading={subheading || ""}
  //             description={description || ""}
  //             cards={remainingCards}
  //             action={action}
  //           />
  //         )}
  //       </div>
  //     );
  //   }

  if (view === "blog" && display === "teaser") {
    return (
      <CardGroup
        id={id}
        key={id}
        showViewMoreButton
        heading={heading || ""}
        subheading={subheading || ""}
        description={description || ""}
        cards={cardData.splice(0, 3)}
      />
    )
  }
}
