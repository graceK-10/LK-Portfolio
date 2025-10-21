// App.jsx
import { Routes, Route } from "react-router-dom";
import HeroSection from "./components/HeroSection";
import AboutUsSection from "./components/AboutUsSection";

import LoginPage from "./adminPages/LoginPage";
import Unauthorized from "./adminPages/Unauthorized";
import AdminPage from "./adminPages/AdminPage";
import BlogNew from "./adminPages/NewBlog";
import { RequireAuth, RequireRole } from "./context/AuthGuards";

function Home() {
  return (
    <>
      <div className="min-h-[900px]">
        <HeroSection />
      </div>
      <AboutUsSection />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected */}
      <Route element={<RequireAuth />}>
        <Route element={<RequireRole allowed={["admin"]} />}>
          {/* Admin container with nested pages */}
          <Route path="/admin" element={<AdminPage />}>
            {/* optional default admin content */}
            {/* <Route index element={<AdminDashboard />} /> */}
            <Route path="new-blog" element={<BlogNew />} />
          </Route>

          {/* (Optional) keep standalone route working too */}
          <Route path="/new-blog" element={<BlogNew />} />
        </Route>
      </Route>

      {/* 404 (optional) */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}
