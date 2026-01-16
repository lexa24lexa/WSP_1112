import { useEffect, useState } from "react";
import { getArticles } from "./services/articleService";

import MenuBar from "./components/MenuBar";
import FooterBar from "./components/FooterBar";
import MainPanel from "./components/MainPanel";
import TopPanel from "./components/TopPanel";
import BottomPanel from "./components/BottomPanel";

export default function App() {
    const [articles, setArticles] = useState([]);
    const [topArticle, setTopArticle] = useState(null);
    const [bottomArticle, setBottomArticle] = useState(null);

    useEffect(() => {
        setArticles(getArticles());
    }, []);

    const switchPanels = () => {
        setTopArticle(bottomArticle);
        setBottomArticle(topArticle);
    };

    return (
        <div className="app">
            <MenuBar />

            <div className="content">
                <MainPanel
                    articles={articles}
                    onSelectTop={setTopArticle}
                    onSelectBottom={setBottomArticle}
                />

                <div className="right-panels">
                    <TopPanel
                        article={topArticle}
                        onClose={() => setTopArticle(null)}
                        onSwitch={switchPanels}
                    />
                    <BottomPanel
                        article={bottomArticle}
                        onClose={() => setBottomArticle(null)}
                        onSwitch={switchPanels}
                    />
                </div>
            </div>

            <FooterBar />
        </div>
    );
}
