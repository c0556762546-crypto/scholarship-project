import mongoose from 'mongoose';

const nameRegex = /^[a-zA-Zא-ת\s]{2,}$/;

const BankSchema = new mongoose.Schema({
    accountHolderName: { type: String, match: [nameRegex, 'שם בעל החשבון לא תקין'] },
    bankName: String,
    bankBranch: String,
   accountNumber: { type: String, match: [/^\d+$/, 'חשבון בנק מכיל ספרות בלבד'] }
}, { _id: false });

export default BankSchema;