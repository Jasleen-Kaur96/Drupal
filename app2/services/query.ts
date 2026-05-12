import { drupal } from "../lib/drupal";

export const fetchArticles = async () => {
  return await drupal.getResourceCollection("node--article", {
    params: {
      "filter[status]": 1,
      "sort": "-created",
      "page[limit]": 5,
      include: "field_image,field_image.field_media_image",
    },
  });
};