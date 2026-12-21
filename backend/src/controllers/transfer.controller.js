import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { getDownloadURL, uploadOnB2 } from "../utils/backblazeb2.js"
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
    console.log()

    res.status(200).json(new ApiResponse(200, {newTransfer}, "file uploaded successfully"))
})

const recieveFile = asyncHandler(async(req, res) => {
    // get the code
    // verify the code
    // find the data with that code
    // generate the downloadable temp link
    // provide to download
    
    const {code} = req.body

    if(code.length != 6 ) {
        throw new ApiError(400, "Invalid Code")
    }

    
    const data = await Transfer.findOneAndUpdate(
        {
            code,
            status: "waiting",
            connectionExpiresAt: {$gt: new Date()}

        },
        {
            $set: {
                downloadExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
                status: "claimed"
            }
        },
        {
            returnDocument: 'after',
        }
    ).select("-code -status -createdAt -updatedAt")

    if(!data) {
        throw new ApiError(401, "Invalid request")
    }
    
    const downloadLink = await getDownloadURL(data?.fileKey)

    res.status(200).json(new ApiResponse(200, {data, downloadLink}, "file recieved successfully"))

})



export {uploadFile, recieveFile}