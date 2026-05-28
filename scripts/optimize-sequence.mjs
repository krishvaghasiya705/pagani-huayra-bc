import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get __dirname equivalent in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import sharp dynamically so it doesn't break if not fully installed yet
let sharp;
try {
  sharp = (await import("sharp")).default;
} catch (e) {
  console.error("Error: The 'sharp' package is required for this optimization script.");
  console.error("Please run 'npm install -D sharp' first.");
  process.exit(1);
}

const SOURCE_DIR = path.join(__dirname, "../public/images/huayra-sequence");
const TARGET_DIR = path.join(__dirname, "../public/images/huayra-sequence-webp");

async function optimizeSequence() {
  console.log("=========================================");
  console.log("⚡ PAGANI HUAYRA SEQUENCE IMAGE OPTIMIZER ⚡");
  console.log("=========================================");
  console.log(`Source folder: ${SOURCE_DIR}`);
  console.log(`Target folder: ${TARGET_DIR}`);

  if (!fs.existsSync(SOURCE_DIR)) {
    console.error(`Error: Source directory does not exist: ${SOURCE_DIR}`);
    process.exit(1);
  }

  // Create target directory if it doesn't exist
  if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR, { recursive: true });
    console.log("Created target WebP directory.");
  }

  const files = fs.readdirSync(SOURCE_DIR)
    .filter(file => file.endsWith(".png"))
    .sort((a, b) => {
      const numA = parseInt(a.replace(".png", ""), 10);
      const numB = parseInt(b.replace(".png", ""), 10);
      return numA - numB;
    });

  if (files.length === 0) {
    console.error("Error: No PNG images found in source directory.");
    process.exit(1);
  }

  console.log(`Found ${files.length} frames to optimize...`);
  console.log("Starting conversion: PNG -> WebP (Quality: 80%)...\n");

  let totalSrcSize = 0;
  let totalDstSize = 0;
  const startTime = Date.now();

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const srcPath = path.join(SOURCE_DIR, file);
    const destFileName = file.replace(".png", ".webp");
    const dstPath = path.join(TARGET_DIR, destFileName);

    const srcStats = fs.statSync(srcPath);
    const srcSize = srcStats.size;
    totalSrcSize += srcSize;

    // Convert PNG to WebP with sharp
    await sharp(srcPath)
      .webp({ quality: 80 })
      .toFile(dstPath);

    const dstStats = fs.statSync(dstPath);
    const dstSize = dstStats.size;
    totalDstSize += dstSize;

    const reduction = ((srcSize - dstSize) / srcSize * 100).toFixed(1);
    const srcSizeMB = (srcSize / (1024 * 1024)).toFixed(2);
    const dstSizeKB = (dstSize / 1024).toFixed(1);

    console.log(
      `[${i + 1}/${files.length}] Optimized ${file} -> ${destFileName}: ` +
      `${srcSizeMB}MB -> ${dstSizeKB}KB (-${reduction}%)`
    );
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  const totalSrcMB = (totalSrcSize / (1024 * 1024)).toFixed(1);
  const totalDstMB = (totalDstSize / (1024 * 1024)).toFixed(1);
  const totalReduction = ((totalSrcSize - totalDstSize) / totalSrcSize * 100).toFixed(1);

  console.log("\n=========================================");
  console.log("🏁 OPTIMIZATION COMPLETE!");
  console.log("=========================================");
  console.log(`Time Elapsed:    ${duration} seconds`);
  console.log(`Original Size:   ${totalSrcMB} MB`);
  console.log(`Optimized Size:  ${totalDstMB} MB`);
  console.log(`Overall Savings: -${totalReduction}%`);
  console.log(`Average Frame:   ~${(totalDstSize / files.length / 1024).toFixed(1)} KB`);
  console.log("=========================================\n");
  console.log("Next step: Run upload script to upload webp files to Supabase Storage.");
}

optimizeSequence().catch(console.error);
