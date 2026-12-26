import axios from "axios";
import { api } from "./api";


const uploadFile = async(formData, onUploadProgress) => {
    try {
        console.log(formData)
        const response = await axios.post(`${api}/upload`, formData, {onUploadProgress})

        return response?.data;
    } catch(err) {
        console.log(err?.message || "uploading failed at frontend")
    }
}

export {uploadFile}