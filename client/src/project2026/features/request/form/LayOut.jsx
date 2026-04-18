
import { Personal } from "./Personal";
import { Family } from "./Family";
import { School } from "./School";
import { MultiStepForm } from "./MultiStepForm";
import { Account } from "./Account";
import { Details } from "./Details";
import "../../../styles/request.css";

/**
 * LayOut - מעטפת תהליך הגשת הבקשה (Wizard Layout).
 * קומפוננטה זו מגדירה את סדר השלבים בטופס ומזריקה להם את הגדרות המערכת (מצב צפייה, נתונים התחלתיים).
 * @param {Object} data - הנתונים לטעינה (טיוטה קיימת או בקשה מההיסטוריה).
 * @param {Boolean} isReadOnly - האם המשתמש יכול לערוך את השדות או רק לצפות בהם.
 * @param {Boolean} isGuest - האם מדובר במשתמש אורח (לצורך הרשאות מיוחדות).
 */
export const LayOut = ({ data, isReadOnly = false, isGuest = false }) => {
  
  return (
    <div className="request-page-wrapper">
      <div className="request-card">

        <MultiStepForm isReadOnly={isReadOnly} initialData={data} isGuest={isGuest}>
          <Personal />
          <Family />
          <School />
          <Account />
          <Details />
        </MultiStepForm>
      </div>
    </div>
  );
};


