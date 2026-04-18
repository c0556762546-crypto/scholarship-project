/**
 * SkeletonLoaders.jsx
 * קומפוננטות Skeleton לשלושה מסכים:
 * 1. TableSkeleton     → ShowRequest (טבלת מנהל)
 * 2. HistorySkeleton   → RequestHistory (כרטיסיות היסטוריה)
 * 3. ViewSkeleton      → RequestView (צפייה בבקשה)
 *
 * שים לב: כל הסטיילינג משתמש ב-Tailwind בלבד — בדיוק כמו RequestHistory.
 * אין צורך בקובץ CSS נפרד.
 */


// ─── אנימציית pulse משותפת לכל ה-skeletons ───────────────────────────────────
// Tailwind כולל animate-pulse — אין צורך בהגדרה נוספת


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. TableSkeleton — לשימוש ב-ShowRequest.jsx
//    מחליף את: if (loading) return <div className="admin-spinner-wrap">...</div>
//    מציג: 5 שורות טבלה אפורות בתוך הטבלה הקיימת
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const TableSkeleton = ({ rows = 5 }) => (
    <>
        {Array.from({ length: rows }).map((_, i) => (
            <tr key={i} className="animate-pulse">
                {/* עמודת expand */}
                <td className="p-3">
                    <div className="w-7 h-7 rounded bg-slate-200" />
                </td>
                {/* תעודת זהות */}
                <td className="p-3">
                    <div className="h-4 w-24 rounded bg-slate-200" />
                </td>
                {/* שם פרטי */}
                <td className="p-3">
                    <div className="h-4 w-20 rounded bg-slate-200" />
                </td>
                {/* שם משפחה */}
                <td className="p-3">
                    <div className="h-4 w-20 rounded bg-slate-200" />
                </td>
                {/* מגמה */}
                <td className="p-3">
                    <div className="h-4 w-28 rounded bg-slate-200" />
                </td>
                {/* סטטוס — chip מעוגל */}
                <td className="p-3">
                    <div className="h-6 w-20 rounded-full bg-slate-200" />
                </td>
                {/* פעולות — שני כפתורים */}
                <td className="p-3">
                    <div className="flex gap-2">
                        <div className="h-8 w-14 rounded bg-slate-200" />
                        <div className="h-8 w-14 rounded bg-slate-200" />
                    </div>
                </td>
            </tr>
        ))}
    </>
);


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 2. HistorySkeleton — לשימוש ב-RequestHistory.jsx
//    מחליף את: if (loading) return <div className="history-spinner">...</div>
//    מציג: 3 כרטיסיות אפורות בצורת RequestCard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const HistorySkeleton = ({ cards = 3 }) => (
    <div className="flex flex-col gap-3">
        {Array.from({ length: cards }).map((_, i) => (
            <div
                key={i}
                className="animate-pulse bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
                dir="rtl"
            >
                {/* פס צבעוני ימני — כמו history-card-accent */}
                <div className="flex">
                    <div className="w-1 bg-slate-200 self-stretch" />
                    <div className="flex items-center justify-between gap-4 px-6 py-5 flex-1">

                        {/* בועת שנה + טקסט */}
                        <div className="flex items-center gap-4 flex-row-reverse flex-1">
                            {/* בועת שנה */}
                            <div className="w-12 h-12 rounded-xl bg-slate-200 shrink-0" />
                            {/* כותרת + chip */}
                            <div className="text-right space-y-2">
                                <div className="h-4 w-36 rounded bg-slate-200" />
                                <div className="h-5 w-16 rounded-full bg-slate-200" />
                            </div>
                        </div>

                        {/* כפתור פעולה */}
                        <div className="h-9 w-28 rounded-lg bg-slate-200 shrink-0" />
                    </div>
                </div>
            </div>
        ))}
    </div>
);


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 3. ViewSkeleton — לשימוש ב-RequestView.jsx
//    מחליף את: if (loading) return <div className="loader">טוען...</div>
//    מציג: מסגרת הטופס עם שדות אפורים
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const ViewSkeleton = () => (
    <div className="animate-pulse" dir="rtl">

        {/* ── פס ניווט עליון (top-sticky-bar) ── */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
            <div className="h-8 w-32 rounded-lg bg-slate-200" />     {/* כפתור חזרה */}
            <div className="h-5 w-48 rounded bg-slate-200" />         {/* כותרת שנה */}
            <div className="h-8 w-36 rounded-lg bg-slate-200" />     {/* כפתור העתקה */}
        </div>

        {/* ── תוכן הטופס ── */}
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">

            {/* שלב ראשון: פרטים אישיים */}
            <SkeletonSection title fields={4} />

            {/* שלב שני: פרטי משפחה */}
            <SkeletonSection fields={3} />

            {/* שלב שלישי: לימודים */}
            <SkeletonSection fields={3} />
        </div>
    </div>
);

// ─── רכיב עזר פנימי: קבוצת שדות ─────────────────────────────────────────────
const SkeletonSection = ({ fields = 3 }) => (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        {/* כותרת סקשן */}
        <div className="h-4 w-28 rounded bg-slate-300 mb-6" />
        {/* שדות */}
        <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: fields }).map((_, i) => (
                <div key={i} className="space-y-2">
                    <div className="h-3 w-20 rounded bg-slate-200" />  {/* label */}
                    <div className="h-10 w-full rounded-lg bg-slate-200" />  {/* input */}
                </div>
            ))}
        </div>
    </div>
);
