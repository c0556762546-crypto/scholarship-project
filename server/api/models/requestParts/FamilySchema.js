import mongoose from 'mongoose';

const nameRegex = /^[a-zA-Zא-ת\s]{2,}$/;

const FamilySchema = new mongoose.Schema({
    fatherName: { type: String, match: [nameRegex, 'שם אב לא תקין'] },
    motherName: { type: String, match: [nameRegex, 'שם אם לא תקין'] },
    numChild: { type: Number, min: [0, 'מספר ילדים לא יכול להיות שלילי'] },
   // under18: { type: Number, default: 0 }, // הוספתי עבור סינון המנהל מהאפיון
    over19: { type: Number, min: [0, 'מספר ילדים מעל 19 לא יכול להיות שלילי'] },
     siblings: [{         
        firstName: String,
        lastName: String,
        tz: String,
        birthDate: String
    }]
}, { _id: false });

export default FamilySchema;