import {Transfer} from "../models/transfer.model.js";
import { ApiError } from "../utils/ApiError.js";
import { deleteFromB2 } from "../utils/backblazeb2.js";

const clean = async () => {
  // find the waiting and expired connection time transfers
  // delete them

  try {
    const leftData = await Transfer.find({
      status: "waiting",
      connectionExpiresAt: { $lte: new Date() },
    }).select("code fileKey");

    console.log(leftData);

    for (const data of leftData) {
      try {
        const updatedData = await Transfer.findOneAndUpdate(
          {
            code: data.code,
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

        if (!updatedData) {
          console.log("already processed or not exists");
          continue;
        }

        await deleteFromB2(updatedData.fileKey);
        await Transfer.findOneAndDelete({
          _id: updatedData._id,
          status: "deleting",
        });
      } catch (error) {
        console.log(`failed to clean ${data.code}:`, error?.message);
      }
    }
  } catch (error) {
    console.log(error?.message || "cleanup failed");
  }
};

export { clean };
