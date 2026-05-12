import { fetchArticles } from "@/services/query";
import { ParagraphCardGroupResolver } from "./ParagraphCardGroupResolver";
import { ParagraphCtaResolver } from "./ParagraphCtaResolver";
import { ParagraphFaqResolver } from "./ParagraphFaqResolver";
import ParagraphHeroResolver from "./ParagraphHeroResolver";
import ParagraphLogoGroupResolver from "./ParagraphLogoGroupResolver";
import { ParagraphTestimonialResolver } from "./ParagraphTestimonialResolver";
import { ParagraphViewReferenceResolver } from "./ParagraphViewReferenceResolver";
import { ParagraphWebformResolver } from "./ParagraphWebformResolver";

export const resolveComponents = ({
  components,
}: any): [] => {
  return components.map(async (component:any) => {
    const { id, type, field_description, field_heading, field_image, field_actions,field_items,field_subheading,field_quote,field_author,field_reference } = component;
    if (type === "paragraph--hero") {
      return (
        <ParagraphHeroResolver
          id={id}
          key={id}
          description={field_description}
          heading={field_heading}
          image={field_image}
          actions={field_actions}
        />
      );
    }

    if (type === "paragraph--logo_group") {
      return (
        <ParagraphLogoGroupResolver
          key={id}
          heading={field_heading}
          items={field_items}
        />
      );
    }

    if (type === "paragraph--card_group") {
      return (
        <ParagraphCardGroupResolver
        key={id}
          id={id}
          heading={field_heading}
          subheading={field_subheading}
          items={field_items}
          description={field_description}
        />
      );
    }

    if (type === "paragraph--cta") {
      return (
        <ParagraphCtaResolver
          key={id}
          id={id}
          heading={field_heading}
          description={field_description}
          actions={field_actions}
        />
      );
    }

    if (type === "paragraph--testimonial") {
      return (
        <ParagraphTestimonialResolver
          key={id}
          id={id}
          quote={field_quote}
          author={field_author}
        />
      );
    }

    if (type === "paragraph--faq") {
      return (
        <ParagraphFaqResolver
          key={id}
          id={id}
          heading={field_heading}
          description={field_description}
          items={field_items}
        />
      );
    }

    
    if (type === "paragraph--webform") {
      return (
        <ParagraphWebformResolver
        key={id}
        />
      );
    }
    
    if (type === "paragraph--view_reference") {
      const refData=field_reference.resourceIdObjMeta;
      if(refData.drupal_internal__target_id === 'blog'){
      const articles = await fetchArticles();
      return (
        <ParagraphViewReferenceResolver
          key={id}
          heading={field_heading}
          subheading={field_subheading}
          description={field_description}
          linkFragment={field_actions}
          view={refData.drupal_internal__target_id} 
          display={refData.display_id}
          cards={articles}
        />
      );
    }
    return(
         <div
        className="container flex flex-row items-center justify-center p-4"
        key={id}
      >
        {`No Resolver found for component '${type}'.`}
      </div>
    )
  }
});
}