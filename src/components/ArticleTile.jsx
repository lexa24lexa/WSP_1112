export default function ArticleTile({ article, onView, onEdit, onDelete }) {
    return (
        <div className="tile">
            {article.image && <img src={article.image} alt={article.name} className="tile-image" />}
            <strong>{article.name}</strong>
            <p>{article.category}</p>
            <p>${article.price}</p>
            <div className="tile-buttons">
                <button onClick={onView}>Details</button>
                <button onClick={onEdit}>Edit</button>
                <button onClick={onDelete}>Delete</button>
            </div>
        </div>
    );
}
