import dotenv from 'dotenv';

dotenv.config();

import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';


/**
 * Cloudinary & Multer Config - ניהול העלאת מסמכים לענן.
 * הקונפיגורציה מגדירה אחסון מאובטח בענן בתוך תיקיות אישיות לכל משתמש.
 */

// 1. הגדרת Cloudinary עם משתני סביבה (Environment Variables)
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * 2. CloudinaryStorage - הגדרת מנוע האחסון:
 * - folder: ארגון היררכי - כל המסמכים של משתמש מסוים יישמרו בתיקייה שלו.
 * - allowed_formats: הגבלת סוגי קבצים למניעת העלאת קבצים זדוניים (כמו .exe).
 * - public_id: יצירת שם קובץ ייחודי המבוסס על סוג השדה (למשל studyProof) וזמן ההעלאה.
 */
const storage = new CloudinaryStorage({
    cloudinary,
    params: (req, file) => ({
        folder: `scholarships/${req.user.id}`,  // תיקייה נפרדת לכל משתמש
        allowed_formats: ['jpg', 'jpeg', 'png', 'pdf'],
        resource_type: 'auto',
        public_id: `${file.fieldname}_${Date.now()}`,
    }),
});
// 3. הגדרת מגבלת גודל (Multer) - חוסם העלאת קבצים כבדים מדי (מעל 5MB) כדי לחסוך רוחב פס.
export const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB מקסימום
});

export default cloudinary;