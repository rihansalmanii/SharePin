import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  deleteFromB2,
  getDownloadURL,
  uploadOnB2,
} from "../utils/backblazeb2.js";
import { generateValidPin } from "../utils/generateValidPin.js";
import { Transfer } from "../models/transfer.model.js";

const uploadFile = asyncHandler(async (req, res) => {
  const file = req.file;

  const { response, key } = await uploadOnB2(file);

  if (!response) {
    throw new ApiError(401, "failed file upload from controller");
  }

  const code = await generateValidPin();

  const newTransfer = await Transfer.create({
    code,
    originalName: file.originalname,
    fileSize: file.size,
    fileKey: key,
    fileType: file.mimetype,
    connectionExpiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  console.log("file uploaded!");

  res
    .status(200)
    .json(new ApiResponse(200, newTransfer, "file uploaded successfully"));
});

const recieveFile = asyncHandler(async (req, res) => {
  // get the code
  // verify the code
  // find the data with that code
  // generate the downloadable temp link
  // provide to download

  const { code } = req.body;

  if (code.length != 6) {
    throw new ApiError(400, "Invalid Code");
  }

  const data = await Transfer.findOneAndUpdate(
    {
      code,
      status: "waiting",
      connectionExpiresAt: { $gt: new Date() },
    },
    {
      $set: {
        downloadExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        status: "claimed",
      },
    },
    {
      returnDocument: "after",
    },
  ).select("-code -status -createdAt -updatedAt");

  if (!data) {
    throw new ApiError(401, "Invalid code");
  }

  const downloadLink = await getDownloadURL(data?.fileKey);

  res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { data, downloadLink },
        "file recieved successfully",
      ),
    );
});

const autoDeleteExpiredConnection = asyncHandler(async (req, res) => {
  // get the code
  // get the transfer to that pin
  // verify the transfer
  // delete the transfer - mongodb data
  // delete data from backblaze

  const { code } = req.params;
  console.log(code);

  if (!code) {
    throw new ApiError(400, "Code is required");
  }

  const transfer = await Transfer.findOneAndUpdate(
    {
      code,
      status: "waiting",
      connectionExpiresAt: { $lte: new Date() },
    },
    {
      $set: { status: "deleting" },
    },
    {
      returnDocument: "after",
    },
  );

  if (!transfer) {
    throw new ApiError(400, "Invalid Code as no transfer");
  }

  await deleteFromB2(transfer.fileKey);

  await Transfer.findByIdAndDelete(transfer._id);

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Connection deleted successfully"));
});

const deleteConnection = asyncHandler(async (req, res) => {
  // get the pin
  // validate pin
  // fetch the transfer
  // check for transfer
  // delete the data from b2
  // delete the doc

  const { code } = req.params;

  if (!code || code.length < 6) {
    throw new ApiError(400, "Enter code of length 6");
  }

  const transfer = await Transfer.findOneAndUpdate(
    {
      code,
    },
    {
      $set: { status: "deleting" },
    },
    {
      returnDocument: "after",
    },
  );

  if(!transfer) {
    throw new ApiError(400, "invalid code as no transfer")
  }

  await deleteFromB2(transfer.fileKey)
  await Transfer.findByIdAndDelete(transfer._id)

  return res.status(200).json(new ApiResponse(200, {}, "connection deleted successfully"))

});

const getTransferStatus = asyncHandler(async(req, res) => {
  const {code} = req.params

  if(!code || code.length < 6) {
    throw new ApiError(400, "code is required of length 6")
  }

  const transfer = await Transfer.findOne({code}).select("-code -fileSize -fileKey -connectionExpireAt -fileType -downloadExpiresAt")


  if(!transfer) {
    throw new ApiError(400, "Invalid code as no such transfer")
  }

  return res.status(200).json(new ApiResponse(200, {transfer}, "transfer fetched successfully"))

})

export { uploadFile, recieveFile, autoDeleteExpiredConnection, deleteConnection, getTransferStatus };
