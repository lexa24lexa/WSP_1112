import boloBolachaImg from "../assets/bolo-bolacha.png";
import rabanadasImg from "../assets/rabanadas.png";
import troncoNatalImg from "../assets/tronco-natal.png";
import lembasImg from "../assets/lembas.png";

let articles = [
    { id: 1, name: "Bolo de Bolacha", category: "Portuguese Dessert", price: 15, description: "Traditional Portuguese dessert made with Maria biscuits, coffee, and buttercream.", image: boloBolachaImg },
    { id: 2, name: "Rabanadas", category: "Portuguese Dessert", price: 8.5, description: "Classic Portuguese Christmas dessert, similar to French toast.", image: rabanadasImg },
    { id: 3, name: "Tronco de Natal", category: "Portuguese Dessert", price: 22, description: "Traditional Christmas chocolate cake shaped like a log.", image: troncoNatalImg },
    { id: 4, name: "Lembas Bread", category: "Middle-earth Fantasy Food", price: 50, description: "Elvish waybread from The Lord of the Rings. One bite is enough to fill a grown man.", image: lembasImg }
];

let categories = [
    { id: 1, name: "Portuguese Dessert" },
    { id: 2, name: "Middle-earth Fantasy Food" }
];

export async function getArticles() { return [...articles]; }
export async function getArticleById(id) { return articles.find(a => a.id === Number(id)); }
export async function createArticle(article) { article.id = articles.length + 1; articles.push(article); return article; }
export async function updateArticle(updated) { articles = articles.map(a => a.id === updated.id ? updated : a); return updated; }
export async function deleteArticle(id) { articles = articles.filter(a => a.id !== Number(id)); return true; }

export async function getCategories() { return [...categories]; }
export async function createCategory(category) { category.id = categories.length + 1; categories.push(category); return category; }
export async function updateCategory(updated) { categories = categories.map(c => c.id === updated.id ? updated : c); return updated; }
export async function deleteCategory(id) { categories = categories.filter(c => c.id !== Number(id)); return true; }
