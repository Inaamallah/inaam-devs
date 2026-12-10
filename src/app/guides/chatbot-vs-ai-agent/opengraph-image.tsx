import { guideOgImage, guideOgSize } from "@/components/guides/guideOgImage";
import { chatbotVsAgentGuide as g } from "@/content/guides/chatbot-vs-ai-agent";

export const alt = g.title;
export const size = guideOgSize;
export const contentType = "image/png";

export default function Image() {
  return guideOgImage(g);
}
