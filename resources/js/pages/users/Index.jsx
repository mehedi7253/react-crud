import { useEffect, useState } from "react";
import api from "../../api";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Index() {
    const [ users, setUsers] = useState([]);
    const load = async() =>{
        const response = await api.get("/users");
        setUsers(response.data);
    }

    const deleteUser = async (id) =>{
        const response = await api.delete(`/users/${id}`);
        if (response.status === 200) {
            load();
            toast.success("User deleted successfully!");
        }
    }

    useEffect(() => {
        load();
    }, []);

    return (
        <div>
            <div className="container py-4">
                <div className="row">
                    <div className="col-md-10 mx-auto">
                        <div className="card">
                            <div className="card-header">
                                <h3 className="float-right">All Users
                                    <div className="card-tools float-end">
                                        <Link to="/users/create" className="btn btn-primary"> <i className="fa fa-plus"></i> Create User</Link>
                                    </div>
                                </h3>
                            </div>
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((user) => (
                                                <tr key={user.id}>
                                                    <td>{user.name}</td>
                                                    <td>{user.email}</td>
                                                    <td>
                                                        <Link to="" className="btn btn-sm btn-info me-2">Edit</Link>
                                                        <button className="btn btn-sm btn-danger" onClick={() => {
                                                            if (window.confirm("Are you sure you want to delete this user?")) {
                                                                deleteUser(user.id);
                                                            }
                                                        }}>Delete</button>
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
    )
}
