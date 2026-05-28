import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Get __dirname equivalent in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple, zero-dependency environment variable parser
function loadEnv() {
  const envPaths = [
    path.join(__dirname, "../.env.local"),
    path.join(__dirname, "../.env")
  ];
  let loaded = false;
  for (const envPath of envPaths) {
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf-8");
      content.split(/\r?\n/).forEach(line => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith("#")) {
          const firstEqual = trimmed.indexOf("=");
          if (firstEqual !== -1) {
            const key = trimmed.slice(0, firstEqual).trim();
            let val = trimmed.slice(firstEqual + 1).trim();
            // Strip surrounding quotes if present
            if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
              val = val.slice(1, -1);
            }
            process.env[key] = val;
          }
        }
      });
      console.log(`Loaded environment configuration from: ${path.basename(envPath)}`);
      loaded = true;
      break;
    }
  }
  if (!loaded) {
    console.log("No .env or .env.local file found. Will try to use system environment variables.");
  }
}

// Initialize environment variables
loadEnv();

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET_NAME = "huayra-sequence";

async function uploadSequence() {
  console.log("=========================================");
  console.log("🚀 SUPABASE IMAGE SEQUENCE UPLOADER 🚀");
  console.log("=========================================");

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.error("\n❌ ERROR: Missing Supabase credentials!");
    console.error("Please create a '.env.local' file in the project root with:");
    console.error("SUPABASE_URL=https://your-project-id.supabase.co");
    console.error("SUPABASE_SERVICE_ROLE_KEY=your-service-role-key\n");
    console.error("You can find these under Project Settings -> API in your Supabase Dashboard.");
    process.exit(1);
  }

  // Determine which folder to upload (optimized WebP first, original PNG as fallback)
  let sourceDir = path.join(__dirname, "../public/images/huayra-sequence-webp");
  let ext = "webp";
  let mimeType = "image/webp";

  if (!fs.existsSync(sourceDir)) {
    console.log("⚠️ Optimized WebP sequence folder not found.");
    sourceDir = path.join(__dirname, "../public/images/huayra-sequence");
    ext = "png";
    mimeType = "image/png";
    console.log(`Falling back to original PNG sequence folder: ${sourceDir}`);
  } else {
    console.log("✅ Found optimized WebP sequence folder.");
  }

  if (!fs.existsSync(sourceDir)) {
    console.error(`❌ ERROR: Source directory does not exist: ${sourceDir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(sourceDir)
    .filter(file => file.endsWith(`.${ext}`))
    .sort((a, b) => {
      const numA = parseInt(a.replace(`.${ext}`, ""), 10);
      const numB = parseInt(b.replace(`.${ext}`, ""), 10);
      return numA - numB;
    });

  if (files.length === 0) {
    console.error(`❌ ERROR: No .${ext} images found in ${sourceDir}`);
    process.exit(1);
  }

  console.log(`Connecting to Supabase at: ${SUPABASE_URL}`);
  console.log(`Target Bucket: ${BUCKET_NAME}`);
  console.log(`Preparing to upload ${files.length} frames (${ext} format)...\n`);

  // Step 1: Create storage bucket if it doesn't exist
  console.log("Checking storage bucket status...");
  try {
    const bucketResponse = await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: BUCKET_NAME,
        name: BUCKET_NAME,
        public: true,
        file_size_limit: 10485760, // 10MB limit
        allowed_mime_types: ["image/png", "image/webp", "image/jpeg"]
      })
    });

    const bucketResult = await bucketResponse.json();

    if (bucketResponse.ok) {
      console.log(`✅ Storage bucket '${BUCKET_NAME}' created successfully (Public: true).`);
    } else if (bucketResponse.status === 409 || (bucketResult.error && bucketResult.error.includes("already exists"))) {
      console.log(`✅ Storage bucket '${BUCKET_NAME}' already exists.`);
    } else {
      console.log(`⚠️ Bucket creation status: ${bucketResponse.status}. Details:`, bucketResult);
    }
  } catch (error) {
    console.warn("⚠️ Attempted to create bucket but encountered an error. Proceeding to upload assuming bucket exists...", error.message);
  }

  // Step 2: Upload images
  console.log("\nStarting sequence frames upload...");
  let totalUploadedSize = 0;
  const startTime = Date.now();

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const filePath = path.join(sourceDir, file);
    const fileBuffer = fs.readFileSync(filePath);
    totalUploadedSize += fileBuffer.length;

    // Use x-upsert: true header so that files are overwritten if they already exist
    const uploadUrl = `${SUPABASE_URL}/storage/v1/object/${BUCKET_NAME}/${file}`;
    
    let success = false;
    let attempt = 0;
    const maxAttempts = 3;

    while (!success && attempt < maxAttempts) {
      attempt++;
      try {
        const response = await fetch(uploadUrl, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
            "Content-Type": mimeType,
            "x-upsert": "true"
          },
          body: fileBuffer
        });

        if (response.ok) {
          success = true;
          const sizeKB = (fileBuffer.length / 1024).toFixed(1);
          console.log(`[${i + 1}/${files.length}] Uploaded ${file} successfully (~${sizeKB} KB)`);
        } else {
          const errText = await response.text();
          console.warn(`[Attempt ${attempt}/${maxAttempts}] ⚠️ Failed to upload ${file}. Status: ${response.status}. Details: ${errText}`);
          if (attempt === maxAttempts) {
            console.error(`❌ Permanent failure for ${file}. Exiting script.`);
            process.exit(1);
          }
        }
      } catch (err) {
        console.warn(`[Attempt ${attempt}/${maxAttempts}] ⚠️ Connection error uploading ${file}: ${err.message}`);
        if (attempt === maxAttempts) {
          console.error(`❌ Permanent failure for ${file}. Exiting script.`);
          process.exit(1);
        }
      }
    }
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  const totalUploadedMB = (totalUploadedSize / (1024 * 1024)).toFixed(1);
  const publicCDNUrl = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}`;

  console.log("\n=========================================");
  console.log("🏁 UPLOAD COMPLETE!");
  console.log("=========================================");
  console.log(`Time Elapsed:    ${duration} seconds`);
  console.log(`Total Uploaded:  ${totalUploadedMB} MB`);
  console.log(`Storage Type:    Public CDN Bucket`);
  console.log("=========================================\n");
  console.log("👉 ACTION REQUIRED:");
  console.log("Please update or create your '.env.local' file with these variables to hook up the frontend:\n");
  console.log(`NEXT_PUBLIC_IMAGE_SEQUENCE_URL=${publicCDNUrl}`);
  console.log(`NEXT_PUBLIC_IMAGE_SEQUENCE_EXT=${ext}`);
  console.log("\n=========================================");
}

uploadSequence().catch(console.error);
