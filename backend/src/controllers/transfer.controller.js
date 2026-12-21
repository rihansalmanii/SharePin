import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { uploadOnB2 } from "../utils/backblazeb2.js"
import { generateValidPin } from "../utils/generateValidPin.js"
import { Transfer } from "../models/transfer.model.js"

const uploadFile = asyncHandler(async(req, res) => {
    const file = req.file
        
    const {response, key} = await uploadOnB2(file)

    if(!response) {
        throw new ApiError(401, "failed file upload from controller")
    }

    const code = await generateValidPin()

    const newTransfer = await Transfer.create({
        code,
        originalName: file.originalname,
        fileSize: file.size,
        fileKey: key,
        fileType: file.mimetype,
        connectionExpiresAt: new Date(Date.now() + 10 * 60 * 1000)
    })

    res.status(200).json(new ApiResponse(200, {newTransfer}, "Ok"))
})



export {uploadFile}