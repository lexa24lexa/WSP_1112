export default function ArticleTile({ article, onTop, onBottom }) {
    return (
        <div className="tile">
            <img
                src={article.image}
                alt={article.name}
                className="tile-image"
            />

            <strong>{article.name}</strong>
            <p>{article.category}</p>

            <div className="tile-buttons">
                <button onClick={onTop}>Show Top</button>
                <button onClick={onBottom}>Show Bottom</button>
            </div>
        </div>
    );
}
