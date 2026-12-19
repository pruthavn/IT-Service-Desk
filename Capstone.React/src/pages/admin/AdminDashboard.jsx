import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getAllRequests,
    closeRequest,
} from "../../services/itService";

function AdminDashboard() {

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {

        if (!user) {
            navigate("/login");
            return;
        }

        loadRequests();

    }, []);

    const loadRequests = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getAllRequests();

            ("All requests:", data);

            setRequests(Array.isArray(data) ? data : []);

        }
        catch (error) {

            console.error("Error loading requests:", error);

            if (error.response?.status === 404) {
                setRequests([]);
            }
            else {
                setError("Unable to load service requests.");
            }

        }
        finally {
            setLoading(false);
        }
    };

    const handleClose = async (requestId) => {

        try {

            await closeRequest(requestId);

            alert("Service request closed successfully.");

            loadRequests();

        }
        catch (error) {

            console.error("Error closing request:", error);

            alert("Unable to close service request.");

        }
    };

    const handleLogout = () => {

        localStorage.removeItem("user");

        navigate("/login");

    };

    const totalRequests = requests.length;

    const openRequests = requests.filter(
        request => request.reqStatus === 1
    ).length;

    const closedRequests = requests.filter(
        request => request.reqStatus === 2
    ).length;

    return (

        <div className="container-fluid bg-light min-vh-100 p-0">

            <nav className="navbar navbar-dark bg-primary px-4 py-3 shadow-sm">

                <div>
                    <span className="navbar-brand fw-bold fs-4">
                        IT Service Desk
                    </span>

                    <span className="badge bg-light text-primary ms-2">
                        Admin
                    </span>
                </div>

                <div className="d-flex align-items-center">

                    <span className="text-white me-3 d-none d-md-inline">
                        Welcome, <strong>{user?.userName}</strong>
                    </span>

                    <button
                        className="btn btn-light btn-sm px-3"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            <div className="container py-5">

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">

                    <div>

                        <h2 className="fw-bold mb-1">
                            Admin Dashboard
                        </h2>

                        <p className="text-muted mb-0">
                            Monitor and manage all IT service requests
                        </p>

                    </div>

                    <button
                        className="btn btn-outline-primary mt-3 mt-md-0 px-4"
                        onClick={() => navigate("/admin/search")}
                    >
                        🔍 Search Requests
                    </button>

                </div>


                <div className="row g-4 mb-4">

                    <div className="col-md-4">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body d-flex justify-content-between align-items-center">

                                <div>

                                    <p className="text-muted mb-1">
                                        Total Requests
                                    </p>

                                    <h2 className="fw-bold mb-0">
                                        {totalRequests}
                                    </h2>

                                </div>

                                <div className="bg-primary bg-opacity-10 rounded-circle p-3">

                                    <span className="fs-3">
                                        📋
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    <div className="col-md-4">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body d-flex justify-content-between align-items-center">

                                <div>

                                    <p className="text-muted mb-1">
                                        Open Requests
                                    </p>

                                    <h2 className="fw-bold mb-0">
                                        {openRequests}
                                    </h2>

                                </div>

                                <div className="bg-warning bg-opacity-10 rounded-circle p-3">

                                    <span className="fs-3">
                                        ⏳
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body d-flex justify-content-between align-items-center">

                                <div>

                                    <p className="text-muted mb-1">
                                        Closed Requests
                                    </p>

                                    <h2 className="fw-bold mb-0">
                                        {closedRequests}
                                    </h2>

                                </div>

                                <div className="bg-success bg-opacity-10 rounded-circle p-3">

                                    <span className="fs-3">
                                        ✓
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {error && (
                    <div className="alert alert-danger shadow-sm">
                        {error}
                    </div>
                )}


                {loading ? (

                    <div className="card border-0 shadow-sm">

                        <div className="card-body text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                            </div>

                            <p className="text-muted mt-3 mb-0">
                                Loading service requests...
                            </p>

                        </div>

                    </div>

                ) : requests.length === 0 ? (

                    <div className="card border-0 shadow-sm">

                        <div className="card-body text-center py-5">

                            <div className="fs-1 mb-3">
                                📭
                            </div>

                            <h5 className="fw-bold">
                                No Service Requests
                            </h5>

                            <p className="text-muted mb-0">
                                There are currently no service requests to manage.
                            </p>

                        </div>

                    </div>

                    ) : (

                    <div className="card border-0 shadow-sm">

                        <div className="card-header bg-white border-0 py-3">

                            <div className="d-flex justify-content-between align-items-center">

                                <div>

                                    <h5 className="fw-bold mb-1">
                                        All Service Requests
                                    </h5>

                                    <small className="text-muted">
                                        Review and manage requests submitted by users
                                    </small>

                                </div>

                                <span className="badge bg-primary">
                                    {totalRequests} Requests
                                </span>

                            </div>

                        </div>


                        <div className="card-body p-0">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle mb-0">

                                    <thead className="table-light">

                                        <tr>

                                            <th className="px-4">
                                                Request ID
                                            </th>

                                            <th>
                                                Raised By
                                            </th>

                                            <th>
                                                Details
                                            </th>

                                            <th>
                                                Raised On
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                            <th className="text-center">
                                                Actions
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {requests.map((request) => (

                                            <tr key={request.requestId}>

                                                <td className="px-4 fw-semibold">
                                                    #{request.requestId}
                                                </td>


                                                <td>

                                                    <span className="fw-semibold">
                                                        {request.raisedBy}
                                                    </span>

                                                </td>


                                                <td>

                                                    <span
                                                        className="d-inline-block text-truncate"
                                                        style={{ maxWidth: "250px" }}
                                                        title={request.details}
                                                    >
                                                        {request.details}
                                                    </span>

                                                </td>


                                                <td>

                                                    {new Date(
                                                        request.raisedOn
                                                    ).toLocaleDateString()}

                                                </td>


                                                <td>

                                                    <span
                                                        className={`badge rounded - pill px - 3 py - 2 ${
                                                        request.reqStatus === 2
                                                            ? "bg-success"
                                                            : "bg-warning text-dark"
                                                    } `}
                                                    >

                                                        {request.status?.description}

                                                    </span>

                                                </td>


                                                <td className="text-center">

                                                    {request.reqStatus === 1 && (

                                                        <button
                                                            className="btn btn-sm btn-success me-2"
                                                            onClick={() =>
                                                                handleClose(
                                                                    request.requestId
                                                                )
                                                            }
                                                        >
                                                            ✓ Close
                                                        </button>

                                                    )}


                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            navigate(
                                                                `/request/${request.requestId}`
                                                            )
                                                        }
                                                    >
                                                        View
                                                    </button>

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

export default AdminDashboard;

