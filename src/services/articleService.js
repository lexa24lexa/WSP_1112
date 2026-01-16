import boloBolachaImg from "../assets/bolo-bolacha.png";
import rabanadasImg from "../assets/rabanadas.png";
import troncoNatalImg from "../assets/tronco-natal.png";
import lembasImg from "../assets/lembas.png";

export function getArticles() {
    return [
        {
            id: 1,
            name: "Bolo de Bolacha",
            category: "Portuguese Dessert",
            price: 15,
            description:
                "Traditional Portuguese dessert made with Maria biscuits, coffee, and buttercream.",
            image: boloBolachaImg
        },
        {
            id: 2,
            name: "Rabanadas",
            category: "Portuguese Dessert",
            price: 8.5,
            description:
                "Classic Portuguese Christmas dessert, similar to French toast.",
            image: rabanadasImg
        },
        {
            id: 3,
            name: "Tronco de Natal",
            category: "Portuguese Dessert",
            price: 22,
            description:
                "Traditional Christmas chocolate cake shaped like a log.",
            image: troncoNatalImg
        },
        {
            id: 4,
            name: "Lembas Bread",
            category: "Middle-earth Fantasy Food",
            price: 50,
            description:
                "Elvish waybread from The Lord of the Rings. One bite is enough to fill a grown man.",
            image: lembasImg
        }
    ];
}
