import { buildMetadata, Shell } from "@/components/Shell";

export const metadata = buildMetadata("th");
export { viewport } from "@/components/Shell";

export default function ThaiLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell lang="th">{children}</Shell>;
}
