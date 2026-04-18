import { useDispatch, useSelector } from 'react-redux';
import { uploadDocumentAsync } from '../../../redux/requestSlice';
import { CURRENT_ACADEMIC_YEAR } from "../../../utils/dateUtils";
import { useState } from 'react';

/**
 * FileUpload - קומפוננטה גנרית להעלאת מסמכים.
 * הרכיב מנהל את כל מחזור החיים של הקובץ: בחירה, העלאה לשרת, והצגת סטטוס שמירה.
 * * @param {string} fieldName - שם השדה ב-DB (למשל: 'bankProof', 'fatherId').
 * @param {string} label - הטקסט שיוצג למשתמש מעל השדה.
 * @param {boolean} disabled - האם האפשרות להעלאה חסומה (למשל בסטטוס 'צפייה בלבד').
 */
export const FileUpload = ({ fieldName, label, disabled }) => {
    const dispatch = useDispatch();
    
   /**
     * Selector חכם: שליפת ה-URL של הקובץ הספציפי מתוך אובייקט ה-documents בסטייט.
     * אם קיים URL, המערכת תדע להציג חיווי "קובץ שמור".
     */
    const url = useSelector(state => state.request.currentRequest.documents?.[fieldName]);
    const [isUploading, setIsUploading] = useState(false);
    /**
     * handleChange - טיפול בבחירת קובץ.
     * ברגע שהמשתמש בוחר קובץ, נשלח Thunk אסינכרוני המבצע:
     * 1. יצירת FormData.
     * 2. העלאה לשרת.
     * 3. עדכון ה-URL שחזר בתוך הסטייט של הבקשה הנוכחית.
     */
    const handleChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
if (file.size > 5 * 1024 * 1024) {
  alert("הקובץ כבד מדי")
  return
}
   setIsUploading(true);
      await  dispatch(uploadDocumentAsync({
            fieldName,
            file,
            academicYear: CURRENT_ACADEMIC_YEAR
        }));
        setIsUploading(false);
    };

    return (
        <div className="file-upload-field">
            {label && <label>{label}</label>}
            
            {/* תצוגת סטטוס קובץ קיים */}
            {url && (
                <div className="existing-file-status">
                    <span className="success-icon">✅</span>
                    <span className="status-text">קובץ שמור במערכת</span>
                    <a href={url} target="_blank" rel="noreferrer" className="view-link">
                        צפייה בקובץ
                    </a>
                </div>
            )}

            <div className="input-wrapper">
                <input 
                    type="file" 
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleChange}
                    disabled={disabled} 
                />
                {url && !disabled && (
                    <small className="replace-note">ניתן לבחור קובץ חדש כדי להחליף את הקיים</small>
                )}
            </div>

            {isUploading  && <div className="uploading-spinner">⏳ מעלה קובץ...</div>}
        </div>
    );
};