import mongoose from 'mongoose';

const SchoolSchema = new mongoose.Schema({
    megama: String,
    annualPayment: { type: Number, default: 0, min: [0, 'תשלום לא יכול להיות שלילי'] }, 
    numYears: { type: Number,min: [1, 'שנות לימוד חייבות להיות לפחות 1'] }
}, { _id: false });

export default SchoolSchema;