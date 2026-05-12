import { CardGroup } from "../drupal/CardGroup";
import { resolveMediaImage } from "./helpers";

interface ParagraphCardGroupProps {
    id: string;
    heading: string;
    subheading: string;
    description: string;
    items: any[];
}
export const ParagraphCardGroupResolver = ({
    id,
  heading,
  subheading,
  description,
    items,
}: ParagraphCardGroupProps) => {

  const cards = items
    ? items.map((item) => {
        const type = "simple";
        const { field_heading, field_description, field_path,field_image } = item;
        return {
          heading:field_heading,
          description: field_description,
          path: field_path?.path?.alias,
          image: resolveMediaImage(field_image),
          type,
        };
      })
    : [];
  return (
    <CardGroup
      id={id}
      key={id}
      heading={heading}
      subheading={subheading || ""}
      description={description || ""}
      cards={cards}
    />
  );
};