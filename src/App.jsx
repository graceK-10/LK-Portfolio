// App.jsx
import { Routes, Route } from "react-router-dom";

// Public sections (home page)
import HeroSection from "./components/HeroSection";
import AboutUsSection from "./components/AboutUsSection";
import EditorsPickSection from "./components/EditorsPickSection";
import ChroniclesSection from "./components/ChroniclesSection";
import LatestNewsSection from "./components/LatestNewsSection";
import VoicesSection from "./components/VoicesSection";

// Admin pages
import LoginPage from "./adminPages/LoginPage";
import Unauthorized from "./adminPages/Unauthorized";
import AdminPage from "./adminPages/AdminPage";
import BlogNew from "./adminPages/NewBlog";

// Auth guards
import { RequireAuth, RequireRole } from "./context/AuthGuards";

function Home() {
  return (
    <>
      <div className="min-h-[900px]">
        <HeroSection />
      </div>

      <AboutUsSection />
      <EditorsPickSection />
      <ChroniclesSection />
      <LatestNewsSection />
      <VoicesSection />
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
            {/* <Route index element={<AdminDashboard />} /> */}
            <Route path="new-blog" element={<BlogNew />} />
          </Route>

          {/* Optional standalone route to the editor */}
          <Route path="/new-blog" element={<BlogNew />} />
        </Route>
      </Route>

      {/* 404 (optional) */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}
