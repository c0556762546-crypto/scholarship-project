import { useDispatch } from "react-redux";
import { logout } from "../../redux/userSlice";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import userService from "../../services/userService";

/**
 * Logout - רכיב התנתקות.
 * מבצע ניקוי של השרת (Logout API) ואיפוס מוחלט של ה-Redux Store.
 */
export const Logout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        Swal.fire({
            title: "להתנתק מהמערכת?",
            text: "תצטרך להזין פרטים מחדש כדי להיכנס",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "כן, התנתק",
            cancelButtonText: "ביטול"
        }).then(async (result) => { // הוספנו async כי אנחנו קוראים לשרת
            if (result.isConfirmed) {
                try {
                    await userService.logout();

                    // 2. הפעלת ה-Reducer שמנקה את ה-Store (המשתמש הנוכחי)
                    dispatch(logout());

                    // 3. הודעת אישור
                    Swal.fire({
                        title: "נותקת בהצלחה",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false
                    });

                    // 4. חזרה לדף הכניסה
                    navigate("/signIn");
                } catch (error) {
                    console.error("שגיאה בהתנתקות:", error);
                    // גם אם השרת נכשל, נרצה לנקות את הסטייט המקומי ליתר ביטחון
                    dispatch(logout());
                    navigate("/signIn");
                }
            }
        });
    };

    return (
        <button className="logout-btn" onClick={handleLogout}>
            יציאה
        </button>
    );
};