import React from "react"
import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import ArticleView from "./pages/ArticleView"
import ArticlesPage from "./pages/ArticlesPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/article-viewed" element={<ArticleView/>} />
        <Route path="/articles" element={<ArticlesPage/>} />
      </Routes>
    </Router>
  );
}

export default App

      