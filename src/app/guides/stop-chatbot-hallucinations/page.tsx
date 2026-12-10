import { GuideArticle, guideMetadata } from "@/components/guides/GuideArticle";
import { hallucinationGuide as g } from "@/content/guides/stop-chatbot-hallucinations";

export const metadata = guideMetadata(g);

export default function Page() {
  return <GuideArticle g={g} />;
}
