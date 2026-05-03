import fs from "fs";
import path from "path";
import csv from "csvtojson";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import "dotenv/config";


// 🔧 CONFIG
const BUCKET_NAME = "nlogn-cp";
const DATA_DIR = "/Users/sunilkumar/Downloads/data";

const s3 = new S3Client({
  region: "ap-southeast-2",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// 🧠 helper to clean file names
function formatFileName(name) {
  return name.replace(/\s+/g, "").replace(".csv", ".json");
}

// 🚀 upload function
async function uploadToS3(key, data) {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    Body: JSON.stringify(data),
    ContentType: "application/json",
  });

  await s3.send(command);
  console.log(`✅ Uploaded: ${key}`);
}

// 🔄 process everything
async function processFolders() {
  const companies = fs.readdirSync(DATA_DIR);

  for (const company of companies) {
    const companyPath = path.join(DATA_DIR, company);

    if (!fs.statSync(companyPath).isDirectory()) continue;

    const files = fs.readdirSync(companyPath);

    for (const file of files) {
      if (!file.endsWith(".csv")) continue;

      const filePath = path.join(companyPath, file);

      try {
        // 🔁 CSV → JSON
        const jsonData = await csv().fromFile(filePath);

        // 🧹 clean filename
        const jsonFileName = formatFileName(file);

        // 📦 S3 key
        const s3Key = `${company}/${jsonFileName}`;

        // 🚀 upload
        await uploadToS3(s3Key, jsonData);
      } catch (err) {
        console.error(`❌ Error processing ${filePath}`, err);
      }
    }
  }
}

// 🏁 run
processFolders();