import { Testimonial } from "../drupal/Testimonial";
import { resolveMediaImage } from "./helpers";
import { ResolvedImage } from "./ParagraphLogoGroupResolver";
interface ParagraphTestimonialProps {
  id: string;
  quote: string;
    author: {
    field_name: string;
    field_position: string;
    field_company: string;
    field_image: ResolvedImage;
  }
}

export const ParagraphTestimonialResolver = ({
    id,
  quote,
  author
}: ParagraphTestimonialProps) => {
const { field_name, field_position, field_company, field_image } = author;
  return (
    <div className="bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
    <Testimonial
      id={id}
      key={id}
      quote={quote}
      author={{
        name: field_name,
        position: field_position,
        company: field_company,
        avatar: resolveMediaImage(field_image),
      }}
    />
    </div>
  );
};
