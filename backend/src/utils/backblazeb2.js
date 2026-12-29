import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectVersionsCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import { v4 as uuid } from "uuid";
import { ApiError } from "./ApiError.js";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({
  endpoint: process.env.B2_ENDPOINT,
  region: process.env.B2_REGION,
  credentials: {
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY,
  },
});

const uploadOnB2 = async (file) => {
  const localFilePath = file.path;
  const key = `uploads/${uuid()}-${file.originalname}`;

  try {
    const fileStream = fs.createReadStream(localFilePath);

    const command = new PutObjectCommand({
      Bucket: process.env.BUCKET_NAME,
      Key: key,
      Body: fileStream,
      ContentType: file.mimetype,
      ContentLength: file.size,
    });

    const response = await s3.send(command);
    return { response, key };
  } catch (error) {
    console.log(error);
    throw new ApiError(500, "file uploading failed");
  } finally {
    try {
      await fsPromises.unlink(localFilePath);
    } catch (cleanupError) {
      console.log("local file cleanup failed: ", cleanupError?.message);
    }
  }
};

const deleteFromB2 = async (fileKey) => {
  try {
    const getVersionDetails = new ListObjectVersionsCommand({
      Bucket: process.env.BUCKET_NAME,
      Prefix: fileKey,
    });

    const versionResult = await s3.send(getVersionDetails);

    let command;

    if (versionResult.Versions?.[0]?.Key === fileKey) {
      const versionId = versionResult.Versions[0].VersionId;
      command = new DeleteObjectCommand({
        Bucket: process.env.BUCKET_NAME,
        Key: fileKey,
        VersionId: versionId,
      });
    } else {
      console.log("no version found");
      return;
    }

    const response = await s3.send(command);

    if (response) {
      console.log("deleted from b2");
    }

    return response;
  } catch (error) {
    console.log(error?.message || "b2 file deletion failed");
    throw error;
  }
};

const getDownloadURL = async (fileKey, exepiresInSeconds = 300) => {
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.BUCKET_NAME,
      Key: fileKey,
      ResponseContentDisposition: "attachment",
    });

    const url = await getSignedUrl(s3, command, {
      expiresIn: exepiresInSeconds,
    });

    return url;
  } catch (error) {
    console.log(error?.message || "Download URL generation failed");
    throw error;
  }
};

export { uploadOnB2, deleteFromB2, getDownloadURL };
