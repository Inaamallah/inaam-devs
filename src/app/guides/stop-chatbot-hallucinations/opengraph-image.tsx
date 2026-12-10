import { guideOgImage, guideOgSize } from "@/components/guides/guideOgImage";
import { hallucinationGuide as g } from "@/content/guides/stop-chatbot-hallucinations";

export const alt = g.title;
export const size = guideOgSize;
export const contentType = "image/png";

export default function Image() {
  return guideOgImage(g);
}
