import { ServicePage, servicePageMetadata } from "@/components/services/ServicePage";
import { websitesPage as c } from "@/content/services/websites";

export const metadata = servicePageMetadata(c);

export default function Page() {
  return <ServicePage c={c} />;
}
