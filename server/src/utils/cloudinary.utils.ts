import { v2 as cloundinary } from "cloudinary";
import streamifier from "streamifier";

cloundinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export const uploadCloundinary = {
  async upload(fileBuffer: Buffer): Promise<string> {
    return new Promise((reslove, reject) => {
      const uploadStream = cloundinary.uploader.upload_stream(
        { folder: "civic-pulse", resource_type: "image" },
        (error, result) => {
          if (error) reject(error);
          if (!result) {
            return reject(new Error("Upload Filed"));
          }
          reslove(result.secure_url);
        },
      );
      streamifier.createReadStream(fileBuffer).pipe(uploadStream);
    });
  },
};
