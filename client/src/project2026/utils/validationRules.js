/**
 * validationRules.js - הגדרת חוקי אימות עבור שדות הטפסים במערכת המלגות.
 * הקובץ משתמש בביטויים רגולריים (Regex) כדי להבטיח תקינות קלט.
 */

const hebrewEnglish = /^[A-Za-z\u0590-\u05FF ]+$/;
const digitsOnly = /^\d+$/;

const validateIsraeliID = (id) => {
    let strID = String(id).trim();
    if (strID.length > 9 || isNaN(strID)) return false;
    strID = strID.padStart(9, '0');
    
    let sum = 0;
    for (let i = 0; i < 9; i++) {
        let num = Number(strID[i]) * ((i % 2) + 1);
        sum += num > 9 ? num - 9 : num;
    }
    return sum % 10 === 0;
};

export const rules = {
    tz: v => !v ? "תעודת זהות היא שדה חובה" : 
             !validateIsraeliID(v) ? "מספר תעודת זהות אינו תקין (ספרת ביקורת שגויה)" : "",
    
    firstName: v => !v?.trim() ? "שם פרטי הוא שדה חובה" : !hebrewEnglish.test(v.trim()) ? "שם פרטי יכול לכלול אותיות בלבד" : "",
    
    lastName: v => !v?.trim() ? "שם משפחה הוא שדה חובה" : !hebrewEnglish.test(v.trim()) ? "שם משפחה יכול לכלול אותיות בלבד" : "",
    
    email: v => !v ? "אימייל הוא שדה חובה" : !/^\S+@\S+\.\S+$/.test(v) ? "אנא הזן כתובת אימייל תקינה" : "",
    
    password: v => !v?.trim() ? "סיסמה היא שדה חובה" : "",
    
    address: v => !v?.trim() ? "" : !/^(?=.*[A-Za-z\u0590-\u05FF])[A-Za-z0-9\u0590-\u05FF ]+$/.test(v.trim()) ? "כתובת חייבת להכיל אותיות" : "",
    
    city: v => !v?.trim() ? "" : !/^(?=.*[A-Za-z\u0590-\u05FF])[A-Za-z0-9\u0590-\u05FF ]+$/.test(v.trim()) ? "כתובת חייבת להכיל אותיות" : "",
    
    fatherName: v => !v?.trim() ? "" : !hebrewEnglish.test(v.trim()) ? "שם האב יכול לכלול אותיות בלבד" : "",
    
    motherName: v => !v?.trim() ? "" : !hebrewEnglish.test(v.trim()) ? "שם האם יכול לכלול אותיות בלבד" : "",
    
    numChild: v => !v ? "" : !digitsOnly.test(v) ? "מספר הילדים חייב להיות מספר שלם" : "",
    
    over19: v => !v ? "" : !digitsOnly.test(v) ? "מספר הילדים מעל גיל 19 חייב להיות מספר שלם" : "",
    
    megama: v => !v?.trim() ? "" : !hebrewEnglish.test(v.trim()) ? "המגמה יכולה להכיל אותיות בלבד" : "",
    
    annualPayment: v => !v ? "" : !digitsOnly.test(v) ? "תשלום שנתי חייב להיות מספר שלם" : "",
    
    numYears: v => !v ? "" : !/^\d+(\.\d+)?$/.test(v) ? "מספר שנות לימוד חייב להיות מספר" : "",
    
    accountHolderName: v => !v?.trim() ? "" : !hebrewEnglish.test(v.trim()) ? "שם בעל החשבון יכול לכלול אותיות בלבד" : "",
    bankName: v => "", 

    bankBranch: v => "",
    
    accountNumber: v => !v ? "" : !digitsOnly.test(v) ? "מספר חשבון חייב להכיל ספרות בלבד" : "",
    
    zipCode: v => !v ? "" : !/^\d{7}$/.test(v) ? "מיקוד חייב להכיל בדיוק 7 ספרות" : "",
};