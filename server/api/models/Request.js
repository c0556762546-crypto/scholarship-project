import mongoose from 'mongoose';
// ייבוא דיפולטיבי של החלקים
import PersonalSchema from './requestParts/PersonalSchema.js';
import FamilySchema from './requestParts/FamilySchema.js';
import SchoolSchema from './requestParts/SchoolSchema.js';
import BankSchema from './requestParts/BankSchema.js';

/**
 * Request Model - מודל בקשת המלגה המלאה.
 * המודל משלב את כל תתי-הסכימות ומנהל את המטא-דאטה של הבקשה.
 */
const RequestSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // השנה האקדמית עבורה מוגשת הבקשה
    academicYear: {
        type: Number,
        required: true
    },
    // סטטוס הבקשה
    status: {
        type: String,
        enum: ['draft', 'waiting', 'approved', 'rejected'],
        default: 'draft'
    },
    documents: {
        studentId: { type: String, default: null },
        fatherId: { type: String, default: null },
        motherId: { type: String, default: null },
        studyProof: { type: String, default: null },
        bankProof: { type: String, default: null },
    },

    personal: PersonalSchema,
    family: FamilySchema,
    school: SchoolSchema,
    bank: BankSchema,
}, { timestamps: true });


RequestSchema.index({ userId: 1, academicYear: 1 }, { unique: true });
RequestSchema.index({ status: 1 });
RequestSchema.index({ userId: 1, status: 1, academicYear: -1 });
const Request = mongoose.model('Request', RequestSchema);
export default Request; // יצוא המודל הסופי