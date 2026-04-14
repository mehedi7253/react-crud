import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import { toast } from "react-toastify";

export default function CreateUser() {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });

        if (errors[e.target.name]) {
            setErrors((currentErrors) => {
                const nextErrors = { ...currentErrors };
                delete nextErrors[e.target.name];
                return nextErrors;
            });
        }
    };

    const submitUserData = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post("/users", user);
            if (res.status === 200) {
                navigate("/users");
                toast.success("User created successfully!");
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            }
        }
    };

    return (
        <div>
            <div className="container py-4">
                <div className="row">
                    <div className="col-md-10 mx-auto">
                        <div className="card">
                            <div className="card-header">
                                <h3>Create User</h3>
                            </div>
                            <div className="card-body">
                               <form onSubmit={submitUserData}>
                                    <div className="mb-2">
                                        <label className="form-label">Name</label>
                                        <input type="text" name="name" className={`form-control ${errors.name ? "is-invalid" : ""}`} onChange={handleChange} value={user.name} placeholder="Enter User name" />
                                        {errors.name && <div className="invalid-feedback">{errors.name[0]}</div>}
                                    </div>
                                    <div className="mb-2">
                                        <label className="form-label">Email</label>
                                        <input type="text" name="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} onChange={handleChange} value={user.email} placeholder="Enter User email" />
                                        {errors.email && <div className="invalid-feedback">{errors.email[0]}</div>}
                                    </div>
                                    <div className="mb-2">
                                        <label className="form-label">Password</label>
                                        <input type="text" name="password" className={`form-control ${errors.password ? "is-invalid" : ""}`} onChange={handleChange} value={user.password} placeholder="Enter User password" />
                                        {errors.password && <div className="invalid-feedback">{errors.password[0]}</div>}
                                    </div>
                                    <div className="mb-2">
                                        <label className="form-label">Confirm Password</label>
                                        <input type="text" name="password_confirmation" className={`form-control ${errors.password_confirmation ? "is-invalid" : ""}`} onChange={handleChange} value={user.password_confirmation} placeholder="Confirm User password" />
                                        {errors.password_confirmation && <div className="invalid-feedback">{errors.password_confirmation[0]}</div>}
                                    </div>
                                    <button type="submit" className="btn btn-primary">Submit</button>
                               </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
