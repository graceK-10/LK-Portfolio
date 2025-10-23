// App.jsx
import { Routes, Route } from "react-router-dom";

// Public pages
import HomePage from "./pages/HomePage";
import ArticleView from "./pages/ArticleView";

// Admin pages
import LoginPage from "./adminPages/LoginPage";
import Unauthorized from "./adminPages/Unauthorized";
import AdminPage from "./adminPages/AdminPage";
import BlogNew from "./adminPages/NewBlog";
import ContentManagement from "./adminPages/ContentManagement";

// Auth guards
import { RequireAuth, RequireRole } from "./context/AuthGuards";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Article pages — support slug AND ObjectId */}
      <Route path="/articles/:slug" element={<ArticleView />} />
      <Route path="/articles/id/:articleId" element={<ArticleView />} />

      {/* Example legacy route you had; keep only if you really need it */}
      {/* <Route path="/article-viewed" element={<ArticleView />} /> */}

      {/* Protected admin area */}
      <Route element={<RequireAuth />}>
        <Route element={<RequireRole allowed={["admin"]} />}>
          <Route path="/admin" element={<AdminPage />}>
            {/* Nested admin routes */}
            <Route path="new-blog" element={<BlogNew />} />
            <Route path="content" element={<ContentManagement />} />
          </Route>
          {/* REMOVE the duplicate standalone new-blog route */}
          {/* <Route path="/new-blog" element={<BlogNew />} /> */}
        </Route>
      </Route>

      {/* Optional: 404
      <Route path="*" element={<div style={{ padding: 24 }}>Not Found</div>} />
      */}
    </Routes>
  );
}

export default App;
