import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";

export default function Edit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        name: "",
        price: "",
        discount_price: "",
        image: null,
        status: "",
    });
    const [currentImage, setCurrentImage] = useState("");
    const [errors, setErrors] = useState({});

    const loadProduct = async () => {
        try {
            const res = await api.get(`/products/${id}`);
            setCurrentImage(res.data.image || "");
            setProduct({
                name: res.data.name || "",
                price: res.data.price || "",
                discount_price: res.data.discount_price || "",
                image: null,
                status: res.data.status ? "active" : "inactive",
            });
        } catch (error) {
            toast.error("Failed to load product.");
            navigate("/");
        }
    };

    useEffect(() => {
        loadProduct();
    }, [id]);

    const handleChange = (e) => {
        const { name, value, files, type } = e.target;

        setProduct((current) => ({
            ...current,
            [name]: type === "file" ? files[0] : value,
        }));

        if (errors[name]) {
            setErrors((currentErrors) => {
                const nextErrors = { ...currentErrors };
                delete nextErrors[name];
                return nextErrors;
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("name", product.name);
        formData.append("price", product.price);
        formData.append("discount_price", product.discount_price);
        formData.append("status", product.status);

        if (product.image) {
            formData.append("image", product.image);
        }

        try {
            const res = await api.post(`/products/${id}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.status === 200) {
                toast.success("Product updated successfully!");
                navigate("/");
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
                return;
            }

            toast.error("Failed to update product.");
        }
    };

    return (
        <div>
            <div className="container">
                <div className="row py-5">
                    <div className="col-10 mx-auto">
                        <div className="card">
                            <div className="card-header">
                                <h3>Edit Product</h3>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleSubmit} encType="multipart/form-data">
                                    <div className="mb-3">
                                        <label className="form-label">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                            value={product.name}
                                            onChange={handleChange}
                                            placeholder="Enter product name"
                                        />
                                        {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Price</label>
                                        <input
                                            type="text"
                                            name="price"
                                            className={`form-control ${errors.price ? "is-invalid" : ""}`}
                                            value={product.price}
                                            onChange={handleChange}
                                            placeholder="Enter price"
                                        />
                                        {errors.price && <div className="invalid-feedback">{errors.price[0]}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Discount Price</label>
                                        <input
                                            type="text"
                                            name="discount_price"
                                            className={`form-control ${errors.discount_price ? "is-invalid" : ""}`}
                                            value={product.discount_price}
                                            onChange={handleChange}
                                            placeholder="Enter discount price"
                                        />
                                        {errors.discount_price && (
                                            <div className="invalid-feedback">{errors.discount_price[0]}</div>
                                        )}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Image</label>
                                        <input
                                            type="file"
                                            name="image"
                                            className={`form-control ${errors.image ? "is-invalid" : ""}`}
                                            onChange={handleChange}
                                        />
                                        {currentImage && (
                                            <div className="mt-2">
                                                <img src={currentImage} alt={product.name || "Product"} width="120" />
                                            </div>
                                        )}
                                        {errors.image && <div className="invalid-feedback">{errors.image[0]}</div>}
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Status</label>
                                        <select
                                            name="status"
                                            className={`form-control ${errors.status ? "is-invalid" : ""}`}
                                            value={product.status}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Status</option>
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>
                                        {errors.status && <div className="invalid-feedback">{errors.status[0]}</div>}
                                    </div>

                                    <button type="submit" className="btn btn-primary">
                                        Update Product
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
