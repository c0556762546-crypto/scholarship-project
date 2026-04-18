import { useSelector } from "react-redux";
import { useFormValidation } from "../../../hooks/useFormValidation";
import { rules } from "../../../utils/validationRules";
import { useSaveDetails } from "../../../hooks/useSaveDetails";
import "../../../styles/request.css";
import { FileUpload } from './FileUpload';
import { EXTERNAL_LINKS } from "../../../utils/constants";

/**
 * Personal - שלב הפרטים האישיים בטופס הבקשה.
 * הקומפוננטה מציגה נתוני יסוד (Read-only) ומאפשרת עדכון פרטי קשר וכתובת.
 * @param {Object} data - נתוני הבקשה הקיימים (מהטיוטה).
 * @param {Boolean} isLocked - האם השדות נעולים לעריכה.
 */
export const Personal = ({ stepIndex, onValidate, isLocked, data }) => {
  // hook לשמירה אוטומטית של נתוני השדות בסטייט ובשרת
  const saveLocal = useSaveDetails("personal");
  const personalData = data?.personal;
  // שליפת נתוני המשתמש המחובר כדי להציג שדות קבועים (כמו שם ותעודת זהות)
  const currentUser = useSelector((state) => state.user.currentUser);
//ולידציה
  const { errors, handleBlur } = useFormValidation(
    //  רק השדות שהמשתמש יכול לערוך
    { birthDate: rules.birthDate, city: rules.city, address: rules.address },
    stepIndex, onValidate
  );

  if (!data && !currentUser) return <p>טוען נתונים...</p>;
  return (
    <div className="form-section personal-form">
      <h2>פרטים אישיים</h2>

      {/* ----- TZ ----- */}
      <h4>תעודת זהות</h4>
      <input key="tz" disabled
        defaultValue={personalData?.tz || currentUser?.tz || ""} />

      {/* ----- FIRST NAME ----- */}
      <h4>שם פרטי</h4>
      <input key="fname" disabled
        defaultValue={personalData?.firstName || currentUser?.firstName || ""} />

      {/* ----- LAST NAME ----- */}
      <h4>שם משפחה</h4>
      <input key="lname" disabled
        defaultValue={personalData?.lastName || currentUser?.lastName || ""} />

      {/* ----- BIRTH DATE ----- */}
      <h4>תאריך לידה</h4>
      <input
        key={"birth"}
        type="date"
        defaultValue={personalData?.birthDate?.split('T')[0] || ""}
        onBlur={(e) => handleBlur("birthDate", e.target.value, saveLocal)}
        disabled={isLocked}
        className={errors.birthDate ? "error-input" : ""}
      />
      {errors.birthDate && <small className="error-text">{errors.birthDate}</small>}


      {/* ----- ADDRESS ----- */}
      <h4>כתובת</h4>
      <input
        key={"addr"}
        defaultValue={personalData?.address || ""}
        placeholder="הזן כתובת"
        onBlur={(e) => handleBlur("address", e.target.value, saveLocal)}
        disabled={isLocked}
        className={errors.address ? "error-input" : ""}
      />
      {errors.address && <small className="error-text">{errors.address}</small>}

      {/* ----- CITY ----- */}
      <h4>עיר מגורים</h4>
      <input
        key={"city"}
        defaultValue={personalData?.city || ""}
        placeholder="הזן עיר מגורים"
        onBlur={(e) => handleBlur("city", e.target.value, saveLocal)}
        disabled={isLocked}
        className={errors.city ? "error-input" : ""}
      />
      {errors.city && <small className="error-text">{errors.city}</small>}
      {/* ----- ZIP CODE ----- */}
      <h4>מיקוד</h4>
      <div className="zip-input-container">
        <div className="zip-input-wrapper">
          <input
            key="zip"
            type="text"
            maxLength={7}
            defaultValue={personalData?.zipCode || ""}
            onBlur={(e) => handleBlur("zipCode", e.target.value, saveLocal)}
            disabled={isLocked}
            placeholder="הזן מיקוד"
            className={errors.zipCode ? "error-input" : ""}
          />
          {!isLocked && (
            <a href={EXTERNAL_LINKS.ISRAEL_POST_ZIP} target="_blank" rel="noreferrer" className="zip-link">
              איתור מיקוד
            </a>
          )}
        </div>
        {errors.zipCode && <small className="error-text">{errors.zipCode}</small>}
      </div>

      {/* ----- EMAIL ----- */}
      <h4>אימייל</h4>
      <input key="email" type="email" disabled
        defaultValue={personalData?.email || currentUser?.email || ""} />
      <h4>צילום ת.ז + ספח</h4>
      <small>יש לצלם את שני הצדדים ולהעלות כקובץ אחד</small>
      <FileUpload fieldName="studentId" disabled={isLocked} />
    </div>

  );
};
