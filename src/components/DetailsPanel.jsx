import { useEffect, useState } from "react";
import { getCategories, createArticle, updateArticle, createCategory, updateCategory } from "../services/articleService";

export default function DetailsPanel({ item, mode, type = "article", onDone }) {
    const [form, setForm] = useState({ name: "", category: "", price: "", description: "", image: "" });
    const [categories, setCategories] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const initForm = async () => {
            if (type === "article") {
                const cats = await getCategories();
                setCategories(cats);
            }
            setForm(item || { name: "", category: "", price: "", description: "", image: "" });
        };
        initForm();
    }, [item, type]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "price") {
            if (value === "" || Number(value) > 0) setForm(f => ({ ...f, [name]: value }));
        } else {
            setForm(f => ({ ...f, [name]: value }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required.";
        if (type === "article") {
            if (!form.category) newErrors.category = "Category is required.";
            if (!form.description.trim()) newErrors.description = "Description is required.";
            if (!form.price || Number(form.price) <= 0) newErrors.price = "Price must be > 0.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        if (type === "article") {
            const data = { ...form, price: Number(form.price) };
            if (mode === "edit") await updateArticle(data);
            else await createArticle(data);
        } else if (type === "category") {
            if (mode === "edit") await updateCategory(form);
            else await createCategory(form);
        }
        onDone();
    };

    if (mode === "view") {
        return (
            <div>
                <h3>View {type}</h3>
                {form.image && <img src={form.image} alt={form.name} style={{ maxWidth: 200 }} />}
                <p>Name: {form.name}</p>
                {type === "article" && <>
                    <p>Category: {form.category}</p>
                    <p>Price: ${form.price}</p>
                    <p>Description: {form.description}</p>
                </>}
                <button onClick={onDone}>Close</button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit}>
            <h3>{mode === "edit" ? "Edit" : "Create"} {type}</h3>
            <div>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
                {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
            </div>
            {type === "article" && <>
                <select name="category" value={form.category} onChange={handleChange} required>
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
                {errors.category && <p style={{ color: "red" }}>{errors.category}</p>}
                <input type="number" name="price" value={form.price} onChange={handleChange} min="0.01" step="0.01" placeholder="Price" required />
                {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
                <input name="description" value={form.description} onChange={handleChange} placeholder="Description" required />
                {errors.description && <p style={{ color: "red" }}>{errors.description}</p>}
                <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />
            </>}
            <button type="submit">Save</button>
            <button type="button" onClick={onDone}>Cancel</button>
        </form>
    );
}
