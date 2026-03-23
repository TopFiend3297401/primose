import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET;
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || "2026-03-23";

const isConfigured = Boolean(projectId && dataset);

export const sanityClient = isConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "published",
    })
  : null;

const imageBuilder = sanityClient ? imageUrlBuilder(sanityClient) : null;

export const sanityImageUrl = (source: unknown) => {
  if (!imageBuilder || !source) {
    return null;
  }

  return imageBuilder.image(source).width(1200).quality(80).auto("format").url();
};
