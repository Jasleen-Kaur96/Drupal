import { type FragmentOf, readFragment } from "gql.tada";
import { NodePropertyPageFragment } from "@/graphql/fragments/node";
import {
  resolveMediaImage,
} from "@/integration/resolvers/helpers";
import PropertyDetail from "@/components/blocks/Property/Detail";

type NodePropertyComponentProps = {
  node: FragmentOf<typeof NodePropertyPageFragment>|any;
  environment?: string;
};

export default function NodePropertyComponent({
  node,
}: NodePropertyComponentProps) {
  const { id, title, propertyImage, price, location, bedrooms, bathrooms, area, propertyType, featured, description, gallery } = readFragment(
    NodePropertyPageFragment,
    node,
  );

  return (
    <PropertyDetail
      id={id}
      title={title}
      image={resolveMediaImage(propertyImage)}
      price={price}
      fieldLocation={location}
      fieldBedrooms={bedrooms}
      fieldBathrooms={bathrooms}
      fieldArea={area}
      fieldType={propertyType}
      fieldFeatured={featured}
      body={description}
      fieldGallery={gallery}
    />
  );
}
