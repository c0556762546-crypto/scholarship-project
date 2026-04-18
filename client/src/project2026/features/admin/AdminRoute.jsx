import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

/**
 * AdminRoute - Component Wrapper לאבטחת נתיבים.
 * מוודא שהמשתמש מחובר ובעל הרשאת 'admin'. 
 * אם לא, הוא מועבר אוטומטית לדף ההתחברות.
 */
export const AdminRoute = ({ children }) => {
    const { currentUser, loading } = useSelector(state => state.user);

    // מניעת הסטה (Redirect) לפני שסטטוס המשתמש הוחזר מהשרת
    if (loading) return <div>טוען הרשאות...</div>;

    // בדיקת זהות ותפקיד - אבטחה ברמת Client-side
    if (!currentUser || currentUser.role !== 'admin') {
        return <Navigate to="/signIn" replace />;
    }

    return children;
};