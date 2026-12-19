import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getRequestsByUserName,
    deleteRequest,
    reopenRequest
} from "../../services/itService";

function UserDashboard() {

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

            const data = await getRequestsByUserName(user.userName);

            ("API response:", data);

            setRequests(Array.isArray(data) ? data : []);

        }
        catch (error) {

            console.error("Error loading requests:", error);

            setRequests([]);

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

    const handleLogout = () => {

        localStorage.removeItem("user");

        navigate("/login");

    };

    const handleDelete = async (requestId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this service request?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await deleteRequest(requestId);

            alert("Service request deleted successfully.");

            loadRequests();

        }
        catch (error) {

            console.error("Error deleting request:", error);

            alert("Unable to delete service request.");

        }
    };

    return (

        <div className="container-fluid bg-light min-vh-100">


            <nav className="navbar navbar-dark bg-primary px-3 px-md-4 shadow-sm">

                <div className="container-fluid">

                    <span className="navbar-brand fw-bold">
                        <i className="bi bi-headset me-2"></i>
                        IT Service Desk
                    </span>

                    <div className="d-flex align-items-center text-white">

                        <span className="me-3 d-none d-md-inline">
                            Welcome, <strong>{user?.userName}</strong>
                        </span>

                        <button
                            className="btn btn-light btn-sm"
                            onClick={handleLogout}
                        >
                            <i className="bi bi-box-arrow-right me-1"></i>
                            Logout
                        </button>

                    </div>

                </div>

            </nav>


            <div className="container py-4 py-md-5">


                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">

                    <div>

                        <h2 className="fw-bold mb-1">
                            My Service Requests
                        </h2>

                        <p className="text-muted mb-0">
                            Track and manage your IT service requests
                        </p>

                    </div>

                    <button
                        className="btn btn-primary px-4"
                        onClick={() => navigate("/raise-request")}
                    >
                        <i className="bi bi-plus-circle me-2"></i>
                        Raise New Request
                    </button>

                </div>


                {error && (

                    <div
                        className="alert alert-danger d-flex align-items-center"
                        role="alert"
                    >

                        <i className="bi bi-exclamation-triangle-fill me-2"></i>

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
                                Loading your service requests...
                            </p>

                        </div>

                    </div>

                ) : requests.length === 0 ? (

                    <div className="card border-0 shadow-sm">

                        <div className="card-body text-center py-5">

                            <div
                                className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                                style={{
                                    width: "75px",
                                    height: "75px"
                                }}
                            >

                                <i
                                    className="bi bi-inbox text-primary"
                                    style={{ fontSize: "32px" }}
                                ></i>

                            </div>

                            <h5 className="fw-bold">
                                No Service Requests
                            </h5>

                            <p className="text-muted mb-4">
                                You haven't raised any service requests yet.
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() => navigate("/raise-request")}
                            >
                                <i className="bi bi-plus-circle me-2"></i>
                                Raise Your First Request
                            </button>

                        </div>

                    </div>

                ) : (

                    <div className="card border-0 shadow-sm">

                        <div className="card-header bg-white border-0 py-3">

                            <div className="d-flex justify-content-between align-items-center">

                                <div>

                                    <h5 className="fw-bold mb-1">
                                        Your Requests
                                    </h5>

                                    <small className="text-muted">
                                        {requests.length} request
                                        {requests.length !== 1 ? "s" : ""}
                                    </small>

                                </div>

                                <span className="badge bg-primary rounded-pill px-3 py-2">
                                    {requests.length}
                                </span>

                            </div>

                        </div>

                        <div className="card-body p-0">

                            <div className="table-responsive">

                                <table className="table table-hover align-middle mb-0">

                                    <thead className="table-light">

                                        <tr>

                                            <th className="ps-4">
                                                Request ID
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

                                                <td className="ps-4 fw-semibold">

                                                    <span className="text-primary">
                                                        #{request.requestId}
                                                    </span>

                                                </td>


                                                <td>

                                                    <div
                                                        className="text-truncate"
                                                        style={{ maxWidth: "280px" }}
                                                    >
                                                        {request.details}
                                                    </div>

                                                </td>


                                                <td className="text-muted">

                                                    {new Date(
                                                        request.raisedOn
                                                    ).toLocaleDateString()}

                                                </td>


                                                <td>

                                                    <span
                                                        className={`badge rounded - pill px - 3 py - 2 ${
                                                        request.status?.description === "Closed"
                                                            ? "bg-success"
                                                            : "bg-primary"
                                                    } `}
                                                    >

                                                        <i
                                                            className={`bi ${
                                                        request.status?.description === "Closed"
                                                            ? "bi-check-circle me-1"
                                                            : "bi-clock me-1"
                                                    } `}
                                                        ></i>

                                                        {request.status?.description}

                                                    </span>

                                                </td>


                                                <td className="text-center">

                                                    <div className="d-flex justify-content-center gap-1">

                                                        <button
                                                            className="btn btn-sm btn-outline-primary"
                                                            title="View Request"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/request/${ request.requestId } `
                                                                )
                                                            }
                                                        >

                                                            <i className="bi bi-eye"></i>

                                                        </button>


                                                        <button
                                                            className="btn btn-sm btn-outline-info"
                                                            title="Update Request"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/update/${ request.requestId } `
                                                                )
                                                            }
                                                        >

                                                            <i className="bi bi-pencil"></i>

                                                        </button>


                                                        {request.reqStatus === 2 && (

                                                            <button
                                                                className="btn btn-sm btn-outline-warning"
                                                                title="Re-open Request"
                                                                onClick={() =>
                                                                    navigate(
                                                                        `/reopen/${ request.requestId } `
                                                                    )
                                                                }
                                                            >

                                                                <i className="bi bi-arrow-counterclockwise"></i>

                                                            </button>

                                                        )}


                                                        <button
                                                            className="btn btn-sm btn-outline-danger"
                                                            title="Delete Request"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    request.requestId
                                                                )
                                                            }
                                                        >

                                                            <i className="bi bi-trash"></i>

                                                        </button>

                                                    </div>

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

export default UserDashboard;

