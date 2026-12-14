import { AuthProvider } from "../context/AuthContext.jsx";
import MainNav from "./layout/MainNav.jsx";
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";
import { Routes, Route } from "react-router";
import UserDashboard from "./pages/user/UserDashboard.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import DashboardLayout from "./layout/DashboardLayout.jsx";
import DashboardRedirect from "./pages/DashboardRedirect.jsx";
import CreateNote from "./pages/user/CreateNote.jsx";
import ViewNote from "./pages/user/ViewNote.jsx";
import Profile from "./pages/user/Profile.jsx";
import Message from "./pages/user/Message.jsx";
import ViewMessage from "./pages/admin/ViewMessage.jsx";
import MessageAdmin from "./pages/admin/MessageAdmin.jsx";
UserDashboard
function App() {
  return (
    <>
      <AuthProvider >
        <Routes>
          <Route path="*" element={<Unauthorized />} />
          <Route path="/dashboard" element={<DashboardRedirect />} />

          <Route element={<MainNav />}>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Route>
          {/* admin routes */}

          <Route element={< ProtectedRoute allowedRoles={["admin"]} />}>
            <Route element={<DashboardLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/view-messages" element={<ViewMessage />} />
              <Route path="/admin/conversation/:id" element={<MessageAdmin />} />
            </Route>
          </Route>

          {/* user routes */}
          <Route element={< ProtectedRoute allowedRoles={["user"]} />}>
            <Route path="user/dashboard" element={<DashboardLayout />}>
              <Route index element={<UserDashboard />} />
              <Route path="user/dashboard" element={<UserDashboard />} />
              <Route path="create-note" element={<CreateNote />} />
              <Route path="details-page/:id" element={<ViewNote />} />
              <Route path="profile" element={<Profile />} />
              <Route path="message-admin" element={<Message />} />
            </Route>
          </Route>



        </Routes>
      </AuthProvider>
    </>
  )
}
export default App;