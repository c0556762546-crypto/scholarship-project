import { useSaveDetails } from "../../../hooks/useSaveDetails";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { rules } from "../../../utils/validationRules";
import "../../../styles/request.css";
import { FileUpload } from './FileUpload';
import { useState } from "react";
/**
 * School - קומפוננטת פרטי לימודים וזכאות.
 * מנהלת את בחירת מסלול הלימודים, גובה שכר הלימוד ומשך הלימודים.
 * כוללת מנגנון "שדה דינמי" עבור בחירת מגמה שאינה ברשימה.
 */

//רשימת מגמות
const MEGAMOT = [
    "ישיבה גבוהה / קיבוץ",
    "כולל הלכה",
    "כולל דיינות",
    "הוראה וחינוך (חינוך עצמאי/מעיין החינוך)",
    "ייעוץ תורני ופסיקה",
    "מנהל עסקים וחשבונאות (מותאם)",
    "הנדסת תוכנה / סייבר",
    "עבודה סוציאלית / טיפול",
    "אדריכלות ועיצוב פנים",
    "סיעוד ומקצועות הבריאות",
    "אחר"
];
export const School = ({ stepIndex, onValidate, isLocked, data }) => {
    // hook מותאם אישית לשמירת הערכים ב-Redux
    const saveLocal = useSaveDetails("school");
    const schoolData = data?.school;
    /**
       * ניהול שדה "מגמה":
       * אם המשתמש בוחר "אחר", נפתח שדה קלט חופשי (Input).
       */
    const [selectedMegama, setSelectedMegama] = useState(schoolData?.megama || "");
    const isOther = selectedMegama === "אחר";

    const { errors, handleBlur } = useFormValidation(
        { megama: rules.megama, annualPayment: rules.annualPayment, numYears: rules.numYears },
        stepIndex, onValidate
    );
    /**
   * handleMegamaChange - טיפול בבחירה מהרשימה.
   * אם נבחר "אחר", אנחנו מאפסים את השמירה המיידית כדי לתת למשתמש להקליד ידנית.
   */
    const handleMegamaChange = (value) => {
        setSelectedMegama(value);
        if (value !== "אחר") {
            saveLocal({ megama: value });
            handleBlur("megama", value, saveLocal);
        } else {
            saveLocal({ megama: "" });
        }
    };

    return (
        <div className="form-section">
            <h2>פרטי לימודים</h2>
            <label>מגמה</label>
            <select
                value={selectedMegama}
                onChange={(e) => handleMegamaChange(e.target.value)}
                disabled={isLocked}
                className={errors.megama ? "error-input" : ""}>
                <option value="" disabled hidden>בחר מגמה</option>
                {MEGAMOT.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>

            {isOther && (
                <>
                    <label>פרט מגמה</label>
                    <input
                        placeholder="הזן מגמה"
                        defaultValue={schoolData?.megama !== "אחר" ? schoolData?.megama : ""}
                        onBlur={(e) => handleBlur("megama", e.target.value, saveLocal)}
                        disabled={isLocked}
                        className={errors.megama ? "error-input" : ""}
                    />
                </>
            )}
            {errors.megama && <small className="error-text">{errors.megama}</small>}

            <label>תשלום שנתי </label>
            <input
                key={"payment"}
                type="number"
                placeholder="הזן תשלום שנתי"
                defaultValue={schoolData?.annualPayment || ""}
                onBlur={(e) => handleBlur("annualPayment", e.target.value, saveLocal)}
                disabled={isLocked}
                className={errors.annualPayment ? "error-input" : ""}
            />
            {errors.annualPayment && <small className="error-text">{errors.annualPayment}</small>}

            <label>שנות לימוד</label>
            <input
                key={"years"}
                type="number"
                placeholder="הזן מספר שנות לימוד"
                defaultValue={schoolData?.numYears || ""}
                onBlur={(e) => handleBlur("numYears", e.target.value, saveLocal)}
                disabled={isLocked}
                className={errors.numYears ? "error-input" : ""}
            />
            {errors.numYears && <small className="error-text">{errors.numYears}</small>}
            <h4>מסמכי לימודים</h4>
            <FileUpload fieldName="studyProof" label="אישור לימודים" disabled={isLocked} />
        </div>
    );
};
