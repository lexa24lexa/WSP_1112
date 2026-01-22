import { useEffect, useState } from "react";
import { getArticles, deleteArticle } from "../services/articleService";
import ArticleTile from "./ArticleTile";
import DetailsPanel from "./DetailsPanel";

export default function ArticlesPanel() {
    const [articles, setArticles] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [mode, setMode] = useState(null);

    useEffect(() => {
        const fetchArticles = async () => setArticles(await getArticles());
        fetchArticles();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this article?")) return;
        await deleteArticle(id);
        setArticles(await getArticles());
        if (selectedItem?.id === id) setSelectedItem(null);
    };

    const handleDone = async () => {
        setSelectedItem(null);
        setMode(null);
        setArticles(await getArticles());
    };

    return (
        <div className="main-panel">
            <div className="left-panel">
                <h2>Articles</h2>
                <button onClick={() => { setSelectedItem(null); setMode("create"); }}>Create New Article</button>
                <div className="tiles">
                    {articles.map(a => (
                        <ArticleTile
                            key={a.id}
                            article={a}
                            onView={() => { setSelectedItem(a); setMode("view"); }}
                            onEdit={() => { setSelectedItem(a); setMode("edit"); }}
                            onDelete={() => handleDelete(a.id)}
                        />
                    ))}
                </div>
            </div>

            <div className="right-panel">
                {selectedItem || mode === "create" ? (
                    <DetailsPanel item={selectedItem} mode={mode} onDone={handleDone} />
                ) : (
                    <div className="placeholder">Select an article to view/edit or create a new one.</div>
                )}
            </div>
        </div>
    );
}
