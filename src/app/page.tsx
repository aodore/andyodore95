import { getAllCaseStudies } from "@/lib/case-studies";
import { DesktopWithWindows } from "./DesktopWithWindows";

export default function HomePage() {
  const caseStudies = getAllCaseStudies();
  return <DesktopWithWindows caseStudies={caseStudies} />;
}
