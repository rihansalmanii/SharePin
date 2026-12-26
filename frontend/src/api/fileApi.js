import axios from "axios";
import { api } from "./api";


const uploadFile = async(file) => {
    try {
        console.log(file)
        const response = await axios.post(`${api}/upload`, file)

        return response?.data;
    } catch(err) {
        console.log(err?.message || "uploading failed at frontend")
    }
}

export {uploadFile}