import { useState, useEffect } from "react";

/**
 * Hook מותאם אישית לניהול אימות טפסים ברמת השדה וברמת השלב (Step).
 * * @param {Object} rules - אובייקט המכיל פונקציות בדיקה עבור כל שדה (מתוך validationRules).
 * @param {number} stepIndex - האינדקס של השלב הנוכחי בטופס הרב-שלבי.
 * @param {Function} onValidate - פונקציית callback המעדכנת את ה-MultiStepForm האם השלב תקין.
 */
export const useFormValidation = (rules, stepIndex, onValidate) => {
    // אתחול מצב השגיאות: כל שדה מקבל מחרוזת ריקה כברירת מחדל
    const [errors, setErrors] = useState(
        Object.fromEntries(Object.keys(rules).map(k => [k, ""]))
    );
    const [isCurrentlyValid, setIsCurrentlyValid] = useState(false);

    /**
     * בדיקת תקינות של שדה בודד.
     * @param {string} name - שם השדה (למשל 'tz').
     * @param {any} value - הערך שהוזן.
     * @returns {boolean} - האם השדה תקין.
     */
    const validateField = (name, value) => {
        const msg = rules[name]?.(value) || "";
        setErrors(prev => ({ ...prev, [name]: msg }));
        return msg === "";
    };
    /**
         * טיפול באירוע Blur (עזיבת שדה).
         * בודק תקינות, ואם השדה תקין - מבצע שמירה מקומית ל-Redux.
         */
    const handleBlur = (name, value, saveLocal) => {
        const isValid = validateField(name, value);
        if (isValid) saveLocal({ [name]: value });
    };
    /**
         * Effect המאזין לשינויים בשגיאות.
         * ברגע שכל השגיאות בפרק הנוכחי נפתרו, הוא מודיע ל-MultiStepForm שניתן להמשיך.
         */
    useEffect(() => {
        const isStepValid = Object.values(errors).every(x => x === "");
        if (isStepValid !== isCurrentlyValid) {
            setIsCurrentlyValid(isStepValid);
            if (onValidate)
                onValidate(stepIndex, isStepValid);
        }
    }, [errors, stepIndex, onValidate, isCurrentlyValid]);

    return { errors, handleBlur, validateField };
};