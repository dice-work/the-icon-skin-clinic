import { buildMetadata, Shell } from "@/components/Shell";

export const metadata = buildMetadata("en");
export { viewport } from "@/components/Shell";

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell lang="en">{children}</Shell>;
}
