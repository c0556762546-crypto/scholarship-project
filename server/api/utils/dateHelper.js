export const getCurrentAcademicYear = () => {
    const now = new Date();
    const year = now.getFullYear();
    // אם אנחנו אחרי ספטמבר, זו כבר שנת הלימודים הבאה
    return now.getMonth() >= 8 ? year + 1 : year;
};