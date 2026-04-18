import { useDispatch, useSelector } from "react-redux";
import { updateLocalDetails } from "../redux/requestSlice"; // ודאי שהנתיב ל-Slice נכון

/**
 * useSaveDetails.js - Hook מותאם אישית לעדכון אופטימי (Optimistic Update) של ה-Redux.
 * * ה-Hook מאפשר לשמור נתונים בסטייט הגלובלי בכל עת שהמשתמש מסיים להקליד בשדה (Blur),
 * ובכך מבטיח שמידע לא יאבד גם אם המשתמש עובר בין שלבים או מרענן את הדף.
 * * @param {string} category - הקטגוריה שאותה מעדכנים (למשל: 'personal', 'family', 'school', 'bank').
 * @returns {Function} - פונקציית שמירה המקבלת את הנתונים החדשים.
 */
export const useSaveDetails = (category) => {
    const dispatch = useDispatch();

    // שליפת מצב הבקשה הנוכחית כדי לבדוק הרשאות עריכה
    const currentRequest = useSelector(state => state.request.currentRequest);

    const save = (data) => {
        /** * מנגנון הגנה:
         * אם הבקשה כבר הוגשה (סטטוס אינו 'draft'), אנו חוסמים עדכון של הסטייט המקומי.
         * זהו רובד אבטחה נוסף המונע "זיהום" של נתונים ישנים.
         */
        if (currentRequest?.status && currentRequest.status !== "draft") {
            console.warn("הבקשה כבר הוגשה, לא ניתן לערוך");
            return;
        }

        /** * הפעלת ה-Reducer הסינכרוני 'updateLocalDetails'.
           * הפעולה מתבצעת באופן מיידי בזיכרון (RAM) ללא המתנה לתשובת שרת.
           */
        dispatch(updateLocalDetails({
            category,
            data
        }));
    };

    return save;
};