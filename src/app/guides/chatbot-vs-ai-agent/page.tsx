import { GuideArticle, guideMetadata } from "@/components/guides/GuideArticle";
import { chatbotVsAgentGuide as g } from "@/content/guides/chatbot-vs-ai-agent";

export const metadata = guideMetadata(g);

export default function Page() {
  return <GuideArticle g={g} />;
}
