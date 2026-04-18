import userReducer from "./userSlice";
import requestReducer from "./requestSlice";


// יצירת מחסן
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    // מקבל את כל הסלייסים שיהיו - יוצר מהם רדיוסר אחד משולב
    reducer: {
        // קריאה בשם
        user: userReducer,//מנהל המשתמשים
        request: requestReducer//מנהל השמות
    }
})

export default store