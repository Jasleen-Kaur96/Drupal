import { type FragmentOf, readFragment } from "gql.tada";
import { WebformFragment } from "@/graphql/fragments/webform";
import { graphql } from "@/graphql/gql.tada";
import { ContactForm } from "@/integration/forms/ContactForm/ContactForm";

interface ParagraphWebformProps {
  paragraph: FragmentOf<typeof ParagraphWebformFragment>;
}

export const ParagraphWebformFragment = graphql(
  `
    fragment ParagraphWebformFragment on ParagraphWebform {
      __typename
      id
      heading
      subheadingOptional: subheading
      descriptionOptional: description
      form {
        id
        __typename
        ...WebformFragment
      }
    }
  `,
  [WebformFragment],
);

type FormComponents = React.FC<{ id: string }>;

const WebformComponentResolver: Record<string, FormComponents> = {
  contact_form: ContactForm,
};

export const ParagraphWebformResolver = ({
  paragraph,
}: ParagraphWebformProps) => {
  const { heading, subheadingOptional, descriptionOptional, form } =
    readFragment(ParagraphWebformFragment, paragraph);

  if (!form || !form.id) {
    return null;
  }

  const Webform = WebformComponentResolver[form.id];
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
  {/* background accents */}
  <div className="pointer-events-none absolute top-0 left-10 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

  <div className="container relative mx-auto py-16">
    
    {/* HEADER */}
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <h2 className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
        <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
          {heading}
        </span>
      </h2>

      {subheadingOptional && (
        <h3 className="mb-3 text-lg font-medium text-gray-700 dark:text-gray-300">
          {subheadingOptional}
        </h3>
      )}

      {descriptionOptional && (
        <p
          className="text-gray-600 dark:text-gray-300"
          dangerouslySetInnerHTML={{ __html: descriptionOptional }}
        />
      )}
    </div>

    {/* FORM CARD */}
    <div className="mx-auto max-w-3xl">
      <div className="backdrop-blur-md transition-all duration-300">
        
        {/* subtle top accent */}

        <Webform id={form.id} />
      </div>
    </div>
  </div>
</div>
  );
};
