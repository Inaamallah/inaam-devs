import { ServicePage, servicePageMetadata } from "@/components/services/ServicePage";
import { softwarePage as c } from "@/content/services/ai-software";

export const metadata = servicePageMetadata(c);

export default function Page() {
  return <ServicePage c={c} />;
}
