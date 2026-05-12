import { type FragmentOf, readFragment } from "gql.tada";
import { CardGroup } from "@/components/blocks";
import { MediaImageFragment } from "@/graphql/fragments/media";
import { graphql } from "@/graphql/gql.tada";
import { resolveMediaImage } from "@/integration/resolvers/helpers";

export interface PathProps {
  path: string;
}
interface ParagraphCardGroupProps {
  paragraph: FragmentOf<typeof ParagraphCardGroupFragment>;
}

const ParagraphSimpleCardFragment = graphql(
  `
    fragment ParagraphSimpleCardFragment on ParagraphSimpleCard {
      __typename
      id
      heading
      description
      image {
        ...MediaImageFragment
      }
      path {
        __typename
        ... on NodePropertypage {
          title
          path
        }
      }
    }
  `,
  [MediaImageFragment],
);

export const ParagraphCardGroupFragment = graphql(
  `
    fragment ParagraphCardGroupFragment on ParagraphCardGroup {
      __typename
      id
      heading
      subheadingOptional: subheading
      descriptionOptional: description
      items {
        __typename
        ...ParagraphSimpleCardFragment
      }
    }
  `,
  [ParagraphSimpleCardFragment],
);

export const ParagraphCardGroupResolver = ({
  paragraph,
}: ParagraphCardGroupProps) => {
  const { id, heading, subheadingOptional, items, descriptionOptional } =
    readFragment(ParagraphCardGroupFragment, paragraph);

    const resolvePath = (path: any): PathProps | undefined => {
    if (!path?.path) return undefined;

    return {
      path: path.path,
    };
  };

  const cards = items
    ? items.map((item) => {
        const type = "simple";
        const { heading, description, image, path } = readFragment(
          ParagraphSimpleCardFragment,
          item as FragmentOf<typeof ParagraphSimpleCardFragment>,
        );

        return {
          heading,
          description,
          path: resolvePath(path),
          image: resolveMediaImage(image),
          type,
        };
      })
    : [];

  return (
    <CardGroup
      id={id}
      key={id}
      heading={heading}
      subheading={subheadingOptional || ""}
      description={descriptionOptional || ""}
      cards={cards}
    />
  );
};
