import { ServicePage, servicePageMetadata } from "@/components/services/ServicePage";
import { clinicsPage as c } from "@/content/services/clinics";

export const metadata = servicePageMetadata(c);

export default function Page() {
  return <ServicePage c={c} />;
}
