import { useSelector } from "react-redux";
import { LayOut } from "./form/LayOut";

export const Request = () => {
    const currentUser = useSelector(state => state.user.currentUser);

    // 1. אם המידע עוד בטעינה מה-DB/Firebase
    if (currentUser === undefined) {
        return <div>טוען נתונים...</div>;
    }

    // 2. חישוב: האם הוא אורח? (אם אין לו ID או אימייל, הוא אורח)
    const isGuest = !(currentUser && (currentUser.id || currentUser._id || currentUser.email));

    return (
        <>
            {/* כאן אנחנו "מעדכנים" את הלייאאוט שהוא אורח */}
            <LayOut isGuest={isGuest} data={null} />
        </>
    );
}