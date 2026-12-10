import { serviceOgImage, serviceOgSize } from "@/components/services/serviceOgImage";
import { websitesPage as c } from "@/content/services/websites";

export const alt = `${c.seo.title} | InaamDevs`;
export const size = serviceOgSize;
export const contentType = "image/png";

export default function Image() {
  return serviceOgImage(c);
}
