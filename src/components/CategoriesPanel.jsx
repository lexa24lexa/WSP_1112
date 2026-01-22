import { useEffect, useState } from "react";
import { getCategories, deleteCategory } from "../services/articleService";
import DetailsPanel from "./DetailsPanel";

export default function CategoriesPanel() {
    const [categories, setCategories] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [mode, setMode] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => setCategories(await getCategories());
        fetchCategories();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category?")) return;
        await deleteCategory(id);
        setCategories(await getCategories());
        if (selectedItem?.id === id) setSelectedItem(null);
    };

    const handleDone = async () => {
        setSelectedItem(null);
        setMode(null);
        setCategories(await getCategories());
    };

    return (
        <div className="main-panel">
            {/* Left Panel - List */}
            <div className="left-panel">
                <h2>Categories</h2>
                <button onClick={() => { setSelectedItem(null); setMode("create"); }}>
                    Create New Category
                </button>
                <ul>
                    {categories.map(c => (
                        <li key={c.id}>
                            {c.name}
                            <button onClick={() => { setSelectedItem(c); setMode("view"); }}>Details</button>
                            <button onClick={() => { setSelectedItem(c); setMode("edit"); }}>Edit</button>
                            <button onClick={() => handleDelete(c.id)}>Delete</button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right Panel - DetailsPanel */}
            <div className="right-panel">
                {selectedItem || mode === "create" ? (
                    <DetailsPanel item={selectedItem} mode={mode} type="category" onDone={handleDone} />
                ) : (
                    <div className="placeholder">Select a category to view/edit or create a new one.</div>
                )}
            </div>
        </div>
    );
}
