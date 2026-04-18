import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { submitFinalAsync } from "../../../redux/requestSlice";
import Swal from "sweetalert2";
import { CURRENT_ACADEMIC_YEAR } from "../../../utils/dateUtils";

/**
 * Details - קומפוננטת סיכום, ולידציה סופית ושליחת בקשה.
 * קומפוננטה זו מרכזת את כל הנתונים שנאספו בשלבים הקודמים (Personal, Family, School, Bank)
 * ומוודאת שהשדות מלאחםלפני הפיכת הטיוטה לבקשה רשמית במערכת.
 */
export const Details = ({ data, isLocked }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isChecked, setIsChecked] = useState(false);
    const [error, setError] = useState('');
    const loading = useSelector(state => state.request.loading);
    const userRequests = useSelector(state => state.request.userRequests);

    const request = data;
    const isViewOnly = isLocked;
// רשימת הקבצים שחייבים להופיע בטופס
const requiredDocuments = ["fatherId", "motherId", "bankProof", "studyProof"];
 if (!request) return <div className="loading">טוען פרטי סיכום...</div>;
const allDocsUploaded = requiredDocuments.every(docField => 
   request?.documents && request.documents?.[docField] // בודק אם קיים URL עבור השדה
);



    /**
     * handleSubmit - שער היציאה של הטופס.
     * הפונקציה מבצעת 3 שכבות של הגנה לפני שליחה:
     * 1. מניעת כפילויות: בדיקה האם כבר קיימת בקשה סגורה לשנה הנוכחית.
     * 2. שלמות נתונים: וידוא שכל שדות החובה בכל הסקשנים מלאים.
     * 3. אישור משפטי: וידוא סימון תיבת ה-Checkbox.
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!allDocsUploaded) {
    setError("חסרים מסמכים חיוניים. אנא וודא שהעלית את כל האישורים הנדרשים.");
    return;
}
        if (isViewOnly || !request) return;

        // ✅ בדיקה: האם כבר הוגשה בקשה לשנה הנוכחית
        const alreadySubmitted = userRequests.find(req =>
            req.academicYear === CURRENT_ACADEMIC_YEAR && req.status !== 'draft'
        );
        if (alreadySubmitted) {
            Swal.fire({
                icon: 'error',
                title: 'הבקשה כבר הוגשה',
                text: `כבר קיימת בקשה מוגשת לשנת ${CURRENT_ACADEMIC_YEAR}. לא ניתן להגיש פעמיים.`,
                confirmButtonText: 'הבנתי'
            });
            return;
        }

        // ✅ בדיקה: כל השדות החובה מלאים
        const allFieldsFilled =
            ["tz", "firstName", "lastName", "birthDate", "address", "email"]
                .every(field => request.personal?.[field]) &&
            ["accountHolderName", "bankName", "bankBranch", "accountNumber"]
                .every(field => request.bank?.[field]) &&
            ["fatherName", "motherName", "numChild", "over19"]
                .every(field => request.family?.[field] !== undefined && request.family?.[field] !== '') &&
            ["megama", "annualPayment", "numYears"]
                .every(field => request.school?.[field]);

        if (!allFieldsFilled) {
            setError("יש למלא את כל השדות לפני שליחת הטופס.");
            return;
        }

        // ✅ בדיקה: אישור תיבת סימון
        if (!isChecked) {
            setError("חובה לאשר את נכונות הפרטים לפני השליחה.");
            return;
        }

        setError('');

        try {
            // הפעלת ה-Thunk שמשנה את סטטוס הבקשה בשרת מ-'draft' ל-'waiting'
            await dispatch(submitFinalAsync()).unwrap();
            Swal.fire({ icon: 'success', title: 'נשלח בהצלחה!', confirmButtonText: 'חזרה לדף הבית' })
                .then(() => navigate('/home'));
        } catch (err) {
            Swal.fire({ icon: 'error', title: 'שגיאה בשליחה', text: err?.message || err || 'נסה שוב מאוחר יותר' });
        }
    };

   

    return (
        <div className="summary-page">
            {/* כפתור הדפסה: שימוש ב-window.print() עם CSS ייעודי (media print) 
                המאפשר למשתמש לשמור עותק פיזי של הבקשה */}
            <div className="summary-header">
                <h1>{isViewOnly ? `סיכום בקשה היסטורית - ${request.academicYear}` : `סיכום הבקשה שלך - ${CURRENT_ACADEMIC_YEAR}`}</h1>
                <button type="button" onClick={() => window.print()} className="print-btn">🖨️ הדפסה ל-PDF</button>
            </div>

            <form className="details-form" onSubmit={handleSubmit}>

                <section className="summary-section">
                    <h3>👤 פרטים אישיים</h3>
                    <div className="info-grid">
                        <div className="info-item"><span className="info-label">שם מלא:</span>
                            <span className="info-value">{request.personal?.firstName} {request.personal?.lastName}</span>
                        </div>
                        <div className="info-item"><span className="info-label">ת.ז:</span>
                            <span className="info-value">{request.personal?.tz}</span>
                        </div>
                        <div className="info-item"><span className="info-label">מייל:</span>
                            <span className="info-value">{request.personal?.email}</span>
                        </div>
                        <div className="info-item"><span className="info-label">כתובת:</span>
                            <span className="info-value">{request.personal?.city}, {request.personal?.address}</span>
                        </div>
                        <div className="info-item"><span className="info-label">תאריך לידה:</span>
                            <span className="info-value">{request.personal?.birthDate?.slice(0, 10)}</span>
                        </div>
                    </div>
                </section>

                <section className="summary-section">
                    <h3>👨‍👩‍👧‍👦 פרטי משפחה</h3>
                    <div className="info-grid">
                        <div className="info-item"><span className="info-label">שם האב:</span>
                            <span className="info-value">{request.family?.fatherName}</span>
                        </div>
                        <div className="info-item"><span className="info-label">שם האם:</span>
                            <span className="info-value">{request.family?.motherName}</span>
                        </div>
                        <div className="info-item"><span className="info-label">מספר ילדים:</span>
                            <span className="info-value">{request.family?.numChild}</span>
                        </div>
                        <div className="info-item"><span className="info-label">ילדים מעל גיל 19:</span>
                            <span className="info-value">{request.family?.over19}</span>
                        </div>
                    </div>
                </section>

                <section className="summary-section">
                    <h3>🎓 פרטי לימודים</h3>
                    <div className="info-grid">
                        <div className="info-item"><span className="info-label">מגמה:</span>
                            <span className="info-value">{request.school?.megama}</span>
                        </div>
                        <div className="info-item"><span className="info-label">שנות לימוד:</span>
                            <span className="info-value">{request.school?.numYears}</span>
                        </div>
                        <div className="info-item"><span className="info-label">שכר לימוד:</span>
                            <span className="info-value">{request.school?.annualPayment} ₪</span>
                        </div>
                    </div>
                </section>

                <section className="summary-section">
                    <h3>🏦 פרטי חשבון בנק</h3>
                    <div className="info-grid">
                        <div className="info-item"><span className="info-label">שם בעל החשבון:</span>
                            <span className="info-value">{request.bank?.accountHolderName || ""}</span>
                        </div>
                        <div className="info-item"><span className="info-label">בנק:</span>
                            <span className="info-value">{request.bank?.bankName || ""}</span>
                        </div>
                        <div className="info-item"><span className="info-label">סניף:</span>
                            <span className="info-value">{request.bank?.bankBranch || ""}</span>
                        </div>
                        <div className="info-item"><span className="info-label">מספר חשבון:</span>
                            <span className="info-value">{request.bank?.accountNumber || ""}</span>
                        </div>
                    </div>
                </section>

                {!isViewOnly ? (
                    <div className="submission-area no-print">
                        <div className="confirm-wrapper">
                            <input id="confirm" type="checkbox" checked={isChecked}
                                onChange={(e) => setIsChecked(e.target.checked)} />
                            <label htmlFor="confirm">אני מאשר/ת שכל הפרטים נכונים ומדויקים</label>
                        </div>
                        {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}
                        <button type="submit" className="submit-final-btn" disabled={loading}>
                            {loading ? "שולח..." : "אישור ושליחת בקשה סופית"}
                        </button>
                    </div>
                ) : (
                    <div className="view-footer no-print">
                        <p className="view-note">מצב צפייה בלבד - לא ניתן לערוך בקשה שהוגשה.</p>
                        <button type="button" onClick={() => navigate('/history')} className="back-btn">חזרה להיסטוריה</button>
                    </div>
                )}
            </form>
        </div>
    );
};