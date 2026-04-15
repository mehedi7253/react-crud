import { useAuth } from "../store/AuthContext";

export default function Profile(){
    const { user, logout } = useAuth();

    return (
        <div>
            <h1>{user.name}</h1>
            <p>{user.email}</p>

           <button className="btn btn-sm btn-info" onClick={logout}>
                Logout
            </button>
        </div>
    );
}
