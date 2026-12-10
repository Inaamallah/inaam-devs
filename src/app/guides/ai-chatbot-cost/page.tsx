import { GuideArticle, guideMetadata } from "@/components/guides/GuideArticle";
import { chatbotCostGuide as g } from "@/content/guides/ai-chatbot-cost";

export const metadata = guideMetadata(g);

export default function Page() {
  return <GuideArticle g={g} />;
}
