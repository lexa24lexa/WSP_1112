export default function BottomPanel({ article, onClose, onSwitch }) {
    return (
        <div className="bottom-panel">
            <h3>BottomPanel</h3>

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
