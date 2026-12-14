import cloudinary from "../config/cloudinary.js";
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary'

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "uploads",
        allowed_format: ["jpg", "jpeg", "png", "pdf", "webp"]
    }
});

const upload = multer({
    storage,
    limit: {
        fileSize: 5 * 1024 * 1024
    }
})
export default upload