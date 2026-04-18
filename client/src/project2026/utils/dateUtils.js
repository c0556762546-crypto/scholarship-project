/**
 * פונקציה לחישוב שנת הלימודים האקדמית הנוכחית.
 * ההיגיון: שנת לימודים מתחילה בספטמבר. לכן, מחודש ספטמבר (8) ואילך,
 * הרישום נחשב כבר עבור השנה הקלנדרית הבאה.
 * * @returns {number} שנת הלימודים הרלוונטית (למשל: 2026).
 */
export const getAcademicYear = () => {
    const now = new Date();
    const currentMonth = now.getUTCMonth(); // 0 = ינואר, 7 = אוגוסט, 8 = ספטמבר
    const currentYear = now.getUTCFullYear();

    // אם אנחנו בספטמבר (8) ומעלה, הרישום הוא לשנה הבאה
    return currentMonth >= 8 ? currentYear + 1 : currentYear;
};

export const CURRENT_ACADEMIC_YEAR = getAcademicYear();