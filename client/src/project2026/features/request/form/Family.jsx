import { useFormValidation } from "../../../hooks/useFormValidation";
import { rules } from "../../../utils/validationRules";
import { useSaveDetails } from "../../../hooks/useSaveDetails";
import "../../../styles/request.css";
import { FileUpload } from './FileUpload';
import { useState } from "react";

/**
 * Family - קומפוננטת פרטי משפחה וניהול רשימת אחים.
 * הקומפוננטה מאפשרת הזנת פרטי הורים וכוללת ממשק "Accordion" (אקורדיון)
 * לניהול רשימה דינמית של אחים.
 */
export const Family = ({ stepIndex, onValidate, isLocked, data }) => {
    // hook לשמירה אוטומטית של נתוני המשפחה ב-Redux ובשרת
    const saveLocal = useSaveDetails("family");

    const familyData = data?.family;
    /**
      * ניהול רשימת אחים (Dynamic List):
      * siblings - מערך אובייקטים המוחזק בסטייט מקומי לצורך רינדור מהיר.
      * openIndex - ניהול מצב ה"אקורדיון" - איזה אח פתוח כרגע לעריכה.
      */
    const [siblings, setSiblings] = useState(familyData?.siblings || []);
    const [openIndex, setOpenIndex] = useState(null);
    /**
    * וולידציה: שימוש בחוקים עבור שדות חובה כגון שמות הורים ומספר נפשות.
    */
    const { errors, handleBlur } = useFormValidation(
        {
            fatherName: rules.fatherName, motherName: rules.motherName,
            numChild: rules.numChild, over19: rules.over19
        },
        stepIndex, onValidate
    );

    // --- לוגיקת ניהול אחים ---
    const toggleSibling = (index) => {
        setOpenIndex(prev => prev === index ? null : index);
    };
    const addSibling = () => {
        const updated = [...siblings, { firstName: "", lastName: "", tz: "", birthDate: "" }];
        setSiblings(updated);
        saveLocal({ siblings: updated });
    };
    const removeSibling = (index) => {
        const updated = siblings.filter((_, i) => i !== index);
        setSiblings(updated);
        saveLocal({ siblings: updated });
    };
    const updateSibling = (index, field, value) => {
        const updated = siblings.map((s, i) =>
            i === index ? { ...s, [field]: value } : s
        );
        setSiblings(updated);
        saveLocal({ siblings: updated });
    };

    return (
        <div className="form-section family-form">
            <h2>פרטי משפחה</h2>

            <label>שם האב</label>
            <input
                key="fatherName"
                placeholder="הזן שם האב"
                defaultValue={familyData?.fatherName || ""}
                onBlur={(e) => handleBlur("fatherName", e.target.value, saveLocal)}
                disabled={isLocked}
                className={errors.fatherName ? "error-input" : ""}
            />
            {errors.fatherName && <small className="error-text">{errors.fatherName}</small>}

            <label>שם האם</label>
            <input
                key={"mother"}
                placeholder="הזן שם האם"
                defaultValue={familyData?.motherName || ""}
                onBlur={(e) => handleBlur("motherName", e.target.value, saveLocal)}
                disabled={isLocked}
                className={errors.motherName ? "error-input" : ""}
            />
            {errors.motherName && <small className="error-text">{errors.motherName}</small>}

            <label>מספר ילדים</label>
            <input
                key={`numChild-${familyData?.numChild ?? 'empty'}`}
                type="number"
                placeholder="הזן מספר הילדים"
                defaultValue={familyData?.numChild || ""}
                onBlur={(e) => handleBlur("numChild", e.target.value, saveLocal)}
                disabled={isLocked}
                className={errors.numChild ? "error-input" : ""}
            />
            {errors.numChild && <small className="error-text">{errors.numChild}</small>}

            <label>ילדים מעל גיל 19</label>
            <input
                key={"over19"}
                placeholder="הזן מספר הילדים מעל גיל 19"
                defaultValue={familyData?.over19 || ""}
                onBlur={(e) => handleBlur("over19", e.target.value, saveLocal)}
                disabled={isLocked}
                className={errors.over19 ? "error-input" : ""}
            />
            {errors.over19 && <small className="error-text">{errors.over19}</small>}


            {/* ----- אחים ----- */}
            <h3>אחים</h3>
            {siblings.map((sibling, index) => (
                <div key={index} className="sibling-card">

                    {/* ----- כותרת הAccordion ----- */}
                    <div className="sibling-header" onClick={() => toggleSibling(index)}>
                        <span>
                            {sibling.firstName && sibling.lastName
                                ? `${sibling.firstName} ${sibling.lastName}`
                                : `אח ${index + 1}`}
                        </span>
                        <span>{openIndex === index ? "▲" : "▼"}</span>
                    </div>

                    {/* ----- תוכן — נפתח רק אם openIndex === index ----- */}
                    {openIndex === index && (
                        <div className="sibling-content">
                            <label>שם פרטי</label>
                            <input placeholder="שם פרטי"
                                defaultValue={sibling.firstName}
                                onBlur={(e) => updateSibling(index, "firstName", e.target.value)}
                                disabled={isLocked} />

                            <label>שם משפחה</label>
                            <input placeholder="שם משפחה"
                                defaultValue={sibling.lastName}
                                onBlur={(e) => updateSibling(index, "lastName", e.target.value)}
                                disabled={isLocked} />

                            <label>תעודת זהות</label>
                            <input placeholder="תעודת זהות"
                                defaultValue={sibling.tz}
                                onBlur={(e) => updateSibling(index, "tz", e.target.value)}
                                disabled={isLocked} />

                            <label>תאריך לידה</label>
                            <input type="date"
                                defaultValue={sibling.birthDate}
                                onBlur={(e) => updateSibling(index, "birthDate", e.target.value)}
                                disabled={isLocked} />

                            {!isLocked && (
                                <button type="button" onClick={() => removeSibling(index)}
                                    className="remove-btn">
                                    הסר אח
                                </button>
                            )}
                        </div>
                    )}
                </div>
            ))}

            {!isLocked && (
                <button type="button" onClick={addSibling} className="add-btn">
                    + הוסף אח
                </button>
            )}

            <h4>מסמכי הורים</h4>
            <FileUpload fieldName="fatherId" label="צילום ת.ז + ספח של האב" disabled={isLocked} />
            <FileUpload fieldName="motherId" label="צילום ת.ז + ספח של האם" disabled={isLocked} />

        </div>
    );
};




