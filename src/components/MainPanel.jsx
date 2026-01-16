import ArticleTile from "./ArticleTile";

export default function MainPanel({ articles, onSelectTop, onSelectBottom }) {
    return (
        <div className="main-panel">
            <h3>Articles</h3>
            <div className="tiles">
                {articles.map(article => (
                    <ArticleTile
                        key={article.id}
                        article={article}
                        onTop={() => onSelectTop(article)}
                        onBottom={() => onSelectBottom(article)}
                    />
                ))}
            </div>
        </div>
    );
}
