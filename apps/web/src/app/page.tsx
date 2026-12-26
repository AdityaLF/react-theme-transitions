import { readFile } from "node:fs/promises";
import path from "node:path";
import ReadmeContent from "@/components/ReadmeContent";
import ThemeDemo from "@/components/ThemeDemo";

export default async function Home() {
  const readme = await readFile(
    path.resolve(process.cwd(), "..", "..", "README.md"),
    "utf8",
  );

  return (
    <main>
      <ThemeDemo readme={<ReadmeContent content={readme} />} />
    </main>
  );
}
