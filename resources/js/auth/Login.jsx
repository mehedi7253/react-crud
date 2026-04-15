import { useState } from 'react';
import { useAuth } from "../store/AuthContext";
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const {login} = useAuth();
    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        const { name, value, files, type } = e.target;
        setUser({
            ...user,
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

    const handleLogin = async (e) => {
        e.preventDefault();
        try{
            await login(user);
            navigate('/profile');
        }catch(error){
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            }

            if (error.response?.status === 401) {
                setErrors({ email: ["Invalid credentials"] });
            }
        }
    };


    return (
        <div>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card mt-5">
                            <div className="card-header">Login</div>
                            <div className="card-body">
                                <form onSubmit={handleLogin}>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email address</label>
                                        <input type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} id="email" name="email" onChange={handleChange} placeholder="Enter email" />
                                        {errors.email && <div className="invalid-feedback">{errors.email[0]}</div>}
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label">Password</label>
                                        <input type="password" className={`form-control ${errors.password ? "is-invalid" : ""}`} id="password" name="password" onChange={handleChange} placeholder="Enter password" />
                                        {errors.password && <div className="invalid-feedback">{errors.password[0]}</div>}
                                    </div>
                                    <button type="submit" className="btn btn-primary">Login</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
