import { Link } from "react-router-dom";
export default function Navbar() {
    return (
        <nav className="navbar bg-dark border-bottom navbar-expand-lg navbar-dark">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
                    <a className="navbar-brand" href="#">Hidden brand</a>
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <Link to="/" className="nav-item nav-link active">
                            Home
                        </Link>
                        <Link to="/create" className="nav-item nav-link">
                            Create
                        </Link>
                        <Link to="/users" className="nav-item nav-link">
                            All Users
                        </Link>
                        <Link to="/users/create" className="nav-item nav-link">
                            Add New User
                        </Link>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
