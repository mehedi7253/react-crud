import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { toast } from "react-toastify";

export default function Create() {
    const [product, setProduct] = useState({
        name: "",
        price: "",
        discount_price: "",
        image: null,
        status: "",
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value, files, type } = e.target;

        setProduct({
            ...product,
            [name]: type === "file" ? files[0] : value,
        });

        if (errors[e.target.name]) {
            setErrors((currentErrors) => {
                const nextErrors = { ...currentErrors };
                delete nextErrors[e.target.name];
                return nextErrors;
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", product.name);
        formData.append("price", product.price);
        formData.append("discount_price", product.discount_price);
        formData.append("status", product.status);

        if (product.image) {
            formData.append("image", product.image);
        }

        try {
            const res = await api.post("/products", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.status === 200) {
                navigate("/");
                toast.success("Product created successfully!");
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            }
        }
    };



    return (
        <div>
           <div className="container-fluid">
                <div className="row py-4">
                    <div className="col-md-7 mx-auto">
                        <div className="card">
                            <div className="card-header">
                                <h3 className="float-right">Create Product</h3>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleSubmit} encType="multipart/form-data">
                                    <div className="mb-3">
                                        <label className="form-label">Name</label>
                                        <input type="text" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} onChange={handleChange} value={product.name} placeholder="Enter product name" />
                                        {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Price</label>
                                        <input type="text" name="price" className={`form-control ${errors.price ? "is-invalid" : ""}`} onChange={handleChange} value={product.price} placeholder="Enter price"/>
                                        {errors.price && <div className="invalid-feedback">{errors.price[0]}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Discount Price</label>
                                        <input type="text" name="discount_price" className={`form-control ${errors.discount_price ? "is-invalid" : ""}`} onChange={handleChange} value={product.discount_price}  placeholder="Enter discount price" />
                                        {errors.discount_price && <div className="invalid-feedback">{errors.discount_price[0]}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Image</label>
                                        <input type="file" name="image" className={`form-control ${errors.image ? "is-invalid" : ""}`} onChange={handleChange} />
                                        {errors.image && <div className="invalid-feedback">{errors.image[0]}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Status</label>
                                        <select name="status" className={`form-control ${errors.status ? "is-invalid" : ""}`} onChange={handleChange} value={product.status}>
                                            <option value="">Select Status</option>
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>
                                        {errors.status && <div className="invalid-feedback">{errors.status[0]}</div>}
                                    </div>
                                    <button type="submit" className="btn btn-primary">Create Product</button>
                                </form>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
