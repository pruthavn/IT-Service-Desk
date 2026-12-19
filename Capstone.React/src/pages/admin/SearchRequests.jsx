import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchRequests } from "../../services/itService";

function SearchRequests() {

    const [userName, setUserName] = useState("");
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const handleSearch = async (e) => {

        e.preventDefault();

        setError("");
        setRequests([]);
        setSearched(false);

        if (!userName.trim()) {
            setError("Please enter a username.");
            return;
        }

        try {

            setLoading(true);

            const data = await searchRequests(userName.trim());

            ("Search results:", data);

            setRequests(Array.isArray(data) ? data : []);
            setSearched(true);

        }
        catch (error) {

            console.error("Error searching requests:", error);

            if (error.response?.status === 404) {
                setError("No service requests found for this user.");
            }
            else {
                setError("Unable to search service requests.");
            }

            setSearched(true);

        }
        finally {

            setLoading(false);

        }
    };

    const handleLogout = () => {

        localStorage.removeItem("user");

        navigate("/login");

    };

    return (

        <div className="container-fluid bg-light min-vh-100">

            <nav className="navbar navbar-dark bg-primary px-4">

                <span className="navbar-brand fw-bold">
                    IT Service Desk - Admin
                </span>

                <div className="d-flex align-items-center text-white">

                    <span className="me-3">
                        Welcome, {user?.userName}
                    </span>

                    <button
                        className="btn btn-light btn-sm"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>


            <div className="container py-4">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2 className="fw-bold">
                            Search Service Requests
                        </h2>

                        <p className="text-muted mb-0">
                            Search service requests by username
                        </p>

                    </div>

                    <button
                        className="btn btn-outline-primary"
                        onClick={() => navigate("/admin")}
                    >
                        Back to Dashboard
                    </button>

                </div>


                <div className="card shadow-sm border-0 mb-4">

                    <div className="card-body p-4">

                        <form onSubmit={handleSearch}>

                            <div className="row align-items-end">

                                <div className="col-md-8">

                                    <label className="form-label fw-semibold">
                                        Username
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={userName}
                                        onChange={(e) =>
                                            setUserName(e.target.value)
                                        }
                                        placeholder="Enter username"
                                    />

                                </div>

                                <div className="col-md-4 mt-3 mt-md-0">

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                        disabled={loading}
                                    >
                                        {loading
                                            ? "Searching..."
                                            : "Search Requests"}
                                    </button>

                                </div>

                            </div>

                        </form>

                    </div>

                </div>

                {error && (

                    <div className="alert alert-warning">

                        {error}

                    </div>

                )}

                {searched && requests.length > 0 && (

                    <div className="card shadow-sm border-0">

                        <div className="card-body">

                            <h5 className="fw-bold mb-3">
                                Search Results
                            </h5>

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-primary">

                                        <tr>

                                            <th>Request ID</th>
                                            <th>Description</th>
                                            <th>Details</th>
                                            <th>Raised By</th>
                                            <th>Raised On</th>
                                            <th>Status</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {requests.map((request) => (

                                            <tr key={request.requestId}>

                                                <td>
                                                    {request.requestId}
                                                </td>

                                                <td>
                                                    {request.description}
                                                </td>

                                                <td>
                                                    {request.details}
                                                </td>

                                                <td>
                                                    {request.raisedBy}
                                                </td>

                                                <td>
                                                    {new Date(
                                                        request.raisedOn
                                                    ).toLocaleDateString()}
                                                </td>

                                                <td>

                                                    <span
                                                        className={
                                                            request.reqStatus === 2
                                                                ? "badge bg-success"
                                                                : "badge bg-primary"
                                                        }
                                                    >
                                                        {request.status?.description}
                                                    </span>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default SearchRequests;