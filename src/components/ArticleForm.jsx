import { useState, useEffect } from "react";
import { createArticle, updateArticle, getCategories } from "../services/articleService";

export default function ArticleForm({ article, onDone }) {
    const [form, setForm] = useState(article || { name: "", category: "", price: "", description: "", image: "" });
    const [categories, setCategories] = useState([]);
    const [errors, setErrors] = useState({}); // track validation errors

    useEffect(() => {
        getCategories().then(setCategories);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(f => ({ ...f, [name]: value }));
    };

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required.";
        if (!form.category) newErrors.category = "Category is required.";
        if (!form.description.trim()) newErrors.description = "Description is required.";
        if (!form.price || Number(form.price) <= 0) newErrors.price = "Price must be greater than 0.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const articleData = {
            ...form,
            price: Number(form.price)
        };

        if (form.id) await updateArticle(articleData);
        else await createArticle(articleData);

        onDone();
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                />
                {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
            </div>

            <div>
                <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
                {errors.category && <p style={{ color: "red" }}>{errors.category}</p>}
            </div>

            <div>
                <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={(e) => {
                        // Only allow positive numbers
                        const value = e.target.value;
                        if (value === "" || Number(value) > 0) {
                            setForm(f => ({ ...f, price: value }));
                            setErrors(err => ({ ...err, price: "" }));
                        }
                    }}
                    placeholder="Price"
                    required
                    min="0.05"
                    step="0.05"
                />
                {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
            </div>

            <div>
                <input
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Description"
                    required
                />
                {errors.description && <p style={{ color: "red" }}>{errors.description}</p>}
            </div>

            <div>
                <input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="Image URL"
                />
            </div>

            <button type="submit">Save</button>
            <button type="button" onClick={onDone}>Cancel</button>
        </form>
    );
}
