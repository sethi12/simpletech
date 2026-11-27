import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "src", "data");
const outFile = path.join(outDir, "frameManifest.json");

function getSortedFrames(folderName) {
  const dir = path.join(root, "public", folderName);
  if (!fs.existsSync(dir)) return [];
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

  files.sort((a, b) => {
    const numA = parseInt(a.match(/(\d+)/)?.[1] || "0", 10);
    const numB = parseInt(b.match(/(\d+)/)?.[1] || "0", 10);
    if (numA !== numB) return numA - numB;
    return a.localeCompare(b);
  });

  return files.map((f) => `/${folderName}/${f}`);
}

const manifest = {
  desktop: getSortedFrames("desktop"),
  mobile: getSortedFrames("mobile"),
  generatedAt: new Date().toISOString(),
};

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(manifest, null, 2));
console.log(
  `Frame manifest generated: ${manifest.desktop.length} desktop, ${manifest.mobile.length} mobile frames.`
);
