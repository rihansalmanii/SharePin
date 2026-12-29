import axios from "axios";
import { api } from "./api";


const uploadFile = async(formData, onUploadProgress) => {
    try {
        const response = await axios.post(`${api}/upload`, formData, {onUploadProgress})

        return response?.data;
    } catch(err) {
        console.log(err?.message || "uploading failed at frontend")
    }
}

const getFile = async (code) => {
    try {
        const response = await axios.post(`${api}/receive`, {code})

        return response.data.data
    } catch(err) {
        console.log(err?.message || "File receiving failed at frontend")
    }
}

const deleteConnection = async (code) => {
    try {
        const response = await axios.post(`${api}/delete/${code}`)
        
        return response
    } catch(err) {
        console.log(err?.message || "deletion failed at frontend")
    }
}

export {uploadFile, getFile, deleteConnection}