import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "node:fs";
import fsPromises from "node:fs/promises";
import { v4 as uuid } from "uuid";
import { ApiError } from "./ApiError.js";


const s3 = new S3Client({
    endpoint: process.env.B2_ENDPOINT,
    region: process.env.B2_REGION,
    credentials: {
        accessKeyId: process.env.B2_KEY_ID,
        secretAccessKey: process.env.B2_APPLICATION_KEY
    }
})


const uploadOnB2 = async (file) => {
    
    const localFilePath = file.path
    const key = `uploads/${uuid()}-${file.originalname}`

    try {
        const fileStream = fs.createReadStream(localFilePath)

        const command = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: key,
            Body: fileStream,
            ContentType: file.mimetype,
            ContentLength: file.size
        })

        const response = await s3.send(command)
        return {response, key}

    } catch (error) {
        console.log(error)
        throw new ApiError(500, "file uploading failed")
    } finally {
        try {
            await fsPromises.unlink(localFilePath)
        } catch (cleanupError) {
            console.log("local file cleanup failed: ", cleanupError?.message)
        }
    }
}


export {uploadOnB2}