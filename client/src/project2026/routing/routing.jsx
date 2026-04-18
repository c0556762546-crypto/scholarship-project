import { Home } from "../features/home/Home"
import { Request } from "../features/request/Request"
import { RequestDetails } from "../features/admin/RequestDetails"
import { RequestHistory } from "../features/request/RequestHistory"
import { RequestView } from "../features/request/RequestView"
import { ShowRequest } from "../features/admin/ShowRequest"
import { SignIn } from "../features/auth/SignIn"
import { SignUp } from "../features/auth/SignUp"
import { Status } from "../features/request/Status"
import { Nav } from "./nav"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AdminRoute } from "../features/admin/AdminRoute"

export const Routing = () => {
    return <>
        {/* רכיב הניווט הראשי של הדפדפן, אשר עוטף את כל ה-Routes */}
        <BrowserRouter>
            {/* רכיב הניווט הכללי שמוצג בכל הדפים */}
            <Nav></Nav>
            {/* כאן אנחנו מגדירים את כל הנתיבים והקומפוננטות */}

            <Routes>
                <Route path="home" element={<Home/>} />
                <Route path="signIn" element={<SignIn />} />
                <Route path="signUp" element={<SignUp />} />

                {/* נתיבים למשתמש רגיל */}
                <Route path="request" element={<Request />} />
                <Route path="request/view/:id" element={<RequestView />} />
                <Route path="history" element={<RequestHistory />} />
                <Route path="status" element={<Status />} />

                {/* נתיבים מוגנים למנהל בלבד */}
                <Route path="showRequest" element={
                    <AdminRoute>
                        <ShowRequest />
                    </AdminRoute>
                } />
                <Route path="requestDetails" element={
                    <AdminRoute>
                        <RequestDetails />
                    </AdminRoute>
                } />

                <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    </>
}