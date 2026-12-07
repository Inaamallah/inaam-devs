import { ImageResponse } from "next/og";
import { logoDataUri } from "@/components/brand/Logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: square tile (iOS rounds the corners itself). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={logoDataUri("ink", 0)} width={180} height={180} alt="" />
    ),
    size,
  );
}
