import MenuBar from "./components/MenuBar";
import FooterBar from "./components/FooterBar";
import ArticlesPanel from "./components/ArticlesPanel";
import CategoriesPanel from "./components/CategoriesPanel";
import AboutComponent from "./components/AboutComponent";
import { Routes, Route, Navigate } from "react-router-dom";

export default function App() {
    return (
        <div className="app">
            <MenuBar />

            <div className="content">
                <Routes>
                    <Route path="/" element={<Navigate to="/articles" />} />
                    <Route path="/articles" element={<ArticlesPanel />} />
                    <Route path="/categories" element={<CategoriesPanel />} />
                    <Route path="/about" element={<AboutComponent />} />
                </Routes>
            </div>

            <FooterBar />
        </div>
    );
}
