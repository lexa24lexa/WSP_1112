export default function TopPanel({ article, onClose, onSwitch }) {
    return (
        <div className="top-panel">
            <h3>TopPanel</h3>

            {!article ? (
                <p>Placeholder</p>
            ) : (
                <>
                    <img
                        src={article.image}
                        alt={article.name}
                        className="panel-image"
                    />

                    <p><strong>{article.name}</strong></p>
                    <p>{article.description}</p>

                    <button onClick={onClose}>Close</button>
                    <button onClick={onSwitch}>Switch</button>
                </>
            )}
        </div>
    );
}
