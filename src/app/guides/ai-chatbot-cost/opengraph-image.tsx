import { guideOgImage, guideOgSize } from "@/components/guides/guideOgImage";
import { chatbotCostGuide as g } from "@/content/guides/ai-chatbot-cost";

export const alt = g.title;
export const size = guideOgSize;
export const contentType = "image/png";

export default function Image() {
  return guideOgImage(g);
}
