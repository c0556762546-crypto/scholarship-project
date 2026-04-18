import mongoose from 'mongoose';

// ביטוי רגולרי לשמות: אותיות בעברית (א-ת) או אנגלית (a-z), מינימום 2 תווים
const nameRegex = /^[a-zA-Zא-ת\s]{2,}$/;

const PersonalSchema = new mongoose.Schema({
    tz: { type: String, required: true,match: [/^\d{9}$/, 'ת"ז חייבת להכיל 9 ספרות'] },
    firstName: { type: String, required: true ,match: [nameRegex, 'שם פרטי חייב להכיל לפחות 2 אותיות ללא תווים מיוחדים']},
    lastName: { type: String, required: true ,match: [nameRegex, 'שם פרטי חייב להכיל לפחות 2 אותיות ללא תווים מיוחדים']},
    birthDate: { type: Date },
    city: { type: String },
     // חשוב לסינון של המנהל
     
    address: { type: String },
    zipCode: { type: String },
    email: { type: String,match: [/^\S+@\S+\.\S+$/, 'אימייל לא תקין'] }
}, { _id: false });

export default PersonalSchema;