import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";


export default function Home() {
    const [products, setProducts] = useState([]);
    const load = async () => {
        const res = await api.get("/products");
        setProducts(res.data);
    }
    useEffect(() => {
        load();
    }, []);


    const deleteProduct = async(id) => {
        // console.log(id);
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                const res = await api.delete(`/products/${id}`);
                if (res.status === 200) {
                    load();

                    toast.success("Product deleted successfully!");
                }
            } catch (error) {
                toast.error("Error deleting product:", error);
            }
        }
    };

    return (
        <div>
            <div className="container">
                <div className="row py-4">
                    <div className="col-12">
                        <div className="card">
                            <div className="card-header">
                                <h3 className="float-right">All Products
                                    <div className="card-tools float-end">
                                        <Link to="/create" className="btn btn-primary"> <i className="fa fa-plus"></i> Create Product</Link>
                                    </div>
                                </h3>
                            </div>
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Price</th>
                                                <th>Discount Price</th>
                                                <th>Image</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map((product) => (
                                                <tr key={product.id}>
                                                    <td>{product.name}</td>
                                                    <td>{product.price}</td>
                                                    <td>{product.discount_price}</td>
                                                    <td><img src={product.image} alt={product.name} width="100"/></td>
                                                    <td>
                                                        {product.status === 'active' ? (
                                                            <span className="badge bg-success">Active</span>
                                                        ) : (
                                                            <span className="badge bg-danger">Inactive</span>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <Link to={`/edit/${product.id}`} className="btn btn-primary">Edit</Link>
                                                        <button className="btn btn-danger ms-2" onClick={() => deleteProduct(product.id)}>Delete</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
