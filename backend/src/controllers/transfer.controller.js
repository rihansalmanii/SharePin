import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { uploadOnB2 } from "../utils/backblazeb2.js"
import { generateValidPin } from "../utils/generateValidPin.js"

const uploadFile = asyncHandler(async(req, res) => {
    const file = req.file
    
    const response = await uploadOnB2(file)

    if(!response) {
        throw new ApiError(401, "failed file upload from controller")
    }

    const code = await generateValidPin()

    res.status(200).json(new ApiResponse(200, 
        {
            response,
            code
        }, 
        "Ok"))
})



export {uploadFile}