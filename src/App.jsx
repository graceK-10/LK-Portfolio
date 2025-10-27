// App.jsx
// import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

// Public pages
import HomePage from "./pages/HomePage";
import ArticleView from "./pages/ArticleView";
import ArticlesPage from "./pages/ArticlesPage";

// Loading
// import LoadingScreen from "./components/LoadingScreen";

// Admin pages
import LoginPage from "./adminPages/LoginPage";
import Unauthorized from "./adminPages/Unauthorized";
import AdminPage from "./adminPages/AdminPage";
import BlogNew from "./adminPages/NewBlog";
import ContentManagement from "./adminPages/ContentManagement";
import BlogEditor from "./adminPages/BlogEditor";

// Auth guards
import { RequireAuth, RequireRole } from "./context/AuthGuards";

function App() {
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const timer = setTimeout(() => setLoading(false), 1200);
  //   return () => clearTimeout(timer);
  // }, []);

  // if (loading) {
  //   return <LoadingScreen message="Preparing Kuma experience…" />;
  // }

  return (
    <div className="fade-in">
      <Routes>
        {/* Public */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Article pages — support slug AND ObjectId */}
        <Route path="/article/:slug" element={<ArticleView />} /> 
        <Route path="/articles/:slug" element={<ArticleView />} />
        <Route path="/articles/id/:articleId" element={<ArticleView />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/admin/articles/:slug/edit" element={<BlogEditor />} />


        {/* Protected admin area */}
        <Route element={<RequireAuth />}>
          <Route element={<RequireRole allowed={["admin"]} />}>
            <Route path="/admin" element={<AdminPage />}>
              <Route path="new-blog" element={<BlogNew />} />
              <Route path="content" element={<ContentManagement />} />
              <Route path="articles/:slug/edit" element={<BlogEditor />} />
            </Route>
          </Route>
        </Route>

        {/* Optional: 404 */}
        {/* <Route path="*" element={<div style={{ padding: 24 }}>Not Found</div>} /> */}
      </Routes>

      {/* simple fade-in animation */}
      {/* <style>{`
        .fade-in {
          animation: fadeIn 0.8s ease-in forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
      `}</style> */}
    </div>
  );
}

export default App;
