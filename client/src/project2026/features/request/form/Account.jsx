
import { useFormValidation } from "../../../hooks/useFormValidation";
import { rules } from "../../../utils/validationRules";
import { useSaveDetails } from "../../../hooks/useSaveDetails";
import "../../../styles/request.css";
import { useState } from "react";
import { FileUpload } from './FileUpload';

export const ISRAEL_BANKS = [
  {
    name: "בנק פועלים",
    code: 12,
    branches: [
      { id: 694, name: "מאה שערים", address: "מאה שערים 16, ירושלים" },
      { id: 531, name: "בית וגן", address: "הפסגה 31, ירושלים" },
      { id: 641, name: "גבעת שאול", address: "כנפי נשרים 13, ירושלים" },
      { id: 690, name: "כיכר השבת", address: "יחזקאל 1, ירושלים" }
    ]
  },
  {
    name: "בנק מרכנתיל",
    code: 17,
    branches: [
      { id: 636, name: "גאולה", address: "מלכי ישראל 16, ירושלים" },
      { id: 651, name: "הר נוף", address: "קצנלבוגן 75, ירושלים" },
      { id: 752, name: "רמות", address: "קניון רמות, ירושלים" },
      { id: 618, name: "רוממה", address: "שדרות המאירי 11, ירושלים" }
    ]
  },
  {
    name: "בנק דיסקונט",
    code: 11,
    branches: [
      { id: 162, name: "רמת אשכול", address: "רמת אשכול 12, ירושלים" },
      { id: 164, name: "גאולה (בוכרים)", address: "מלכי ישראל 30, ירושלים" },
      { id: 181, name: "רמת שלמה", address: "קניון רמת שלמה, ירושלים" }
    ]
  },
  {
    name: "בנק לאומי",
    code: 10,
    branches: [
      { id: 912, name: "גאולה", address: "מלכי ישראל 22, ירושלים" },
      { id: 914, name: "כנפי נשרים", address: "כנפי נשרים 15, ירושלים" }
    ]
  }
];
/**
 * Account - קומפוננטת פרטי חשבון בנק ואימות מסמכים.
 * הקומפוננטה מנהלת את פרטי התשלום של המלגה וכוללת לוגיקת בחירה דינמית של סניפים.
 * * @param {Object} data - הנתונים הקיימים (מהטיוטה או מההיסטוריה).
 * @param {Boolean} isLocked - האם הטופס במצב צפייה בלבד (ReadOnly).
 */
export const Account = ({ stepIndex, onValidate, isLocked, data }) => {
  // hook לביצוע שמירה אוטומטית של השדות ב-Redux (State) ובשרת
  const saveLocal = useSaveDetails("bank");

  // שליפת נתוני הבנק מתוך האובייקט הכללי
  const bankData = data?.bank;
  /**
   * ניהול סניפים לפי בנק (Dynamic Dictionary):
   * המילון משמש לסינון רשימת הסניפים בהתאם לבנק שנבחר,
   * מה שמונע טעויות הקלדה ובחירת סניף שלא קיים.
   */
const [selectedBankObj, setSelectedBankObj] = useState(
    ISRAEL_BANKS.find(b => b.name === bankData?.bankName) || null
  );
 
  //ןלידציה
  const { errors, handleBlur } = useFormValidation(
    {
      accountHolderName: rules.accountHolderName, bankName: rules.bankName,
      bankBranch: rules.bankBranch, accountNumber: rules.accountNumber
    },
    stepIndex, onValidate
  );
const handleBankChange = (e) => {
    const bankName = e.target.value;
    const bankObj = ISRAEL_BANKS.find(b => b.name === bankName);
    setSelectedBankObj(bankObj);
    
    // מעדכנים את ה-Validation והשמירה
    handleBlur("bankName", bankName, saveLocal);
  };
 

  return (
    <div className="form-section account-form">
      <h2>פרטי חשבון בנק</h2>

      <label>שם בעל החשבון</label>
      <input

        key={"holder"}
        defaultValue={bankData?.accountHolderName || ""}
        placeholder="הזן שם בעל החשבון"
        onBlur={(e) => handleBlur("accountHolderName", e.target.value, saveLocal)}
        disabled={isLocked}
        className={errors.accountHolderName ? "error-input" : ""}

      />
      {errors.accountHolderName && <small className="error-text">{errors.accountHolderName}</small>}

      <label>שם הבנק</label>
      <select
        defaultValue={bankData?.bankName || ""}
        onChange={handleBankChange}
        disabled={isLocked}
        className={errors.bankName ? "error-input" : ""}

      >
        <option value="" disabled hidden>בחר בנק</option>
        {ISRAEL_BANKS.map((x, i) => <option key={i} value={x.name}>{x.name}</option>)}
      </select>
      {errors.bankName && <small className="error-text">{errors.bankName}</small>}

      <label>סניף</label>
      <select
        key={selectedBankObj?.name}
        defaultValue={bankData?.bankBranch || ""}
        onChange={(e) => handleBlur("bankBranch", e.target.value, saveLocal)}
        disabled={isLocked}
        className={errors.bankBranch ? "error-input" : ""}
      >
       <option value="" disabled hidden>
          {!selectedBankObj ? "בחר בנק תחילה" : "בחר סניף"}
        </option>
        {selectedBankObj?.branches.map((branch) => (
          <option key={branch.id} value={`${branch.id} - ${branch.name}`}>
            {branch.id} - {branch.name} ({branch.address})
          </option>
        ))}
      </select>
      {errors.bankBranch && <small className="error-text">{errors.bankBranch}</small>}

      <label>מספר חשבון</label>
      <input
        key={"accNum"}
        defaultValue={bankData?.accountNumber || ""}
        placeholder="הזן מספר חשבון"
        onBlur={(e) => handleBlur("accountNumber", e.target.value, saveLocal)}
        disabled={isLocked}
        className={errors.accountNumber ? "error-input" : ""}
      />
      {errors.accountNumber && <small className="error-text">{errors.accountNumber}</small>}
      <h4>מסמכי בנק</h4>
      <FileUpload fieldName="bankProof" label="אישור ניהול חשבון" disabled={isLocked} />
    </div>
  );
};

