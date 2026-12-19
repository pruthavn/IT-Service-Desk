import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getRequestById } from "../services/itService";

function RequestDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [request, setRequest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadRequest();
    }, []);

    const loadRequest = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getRequestById(id);

            ("Request details:", data);

            setRequest(data);

        }
        catch (error) {

            console.error("Error loading request:", error);

            setError("Unable to load service request.");

        }
        finally {

            setLoading(false);

        }
    };

    if (loading) {

        return (
            <div className="container-fluid min-vh-100 bg-light d-flex justify-content-center align-items-center">

                <div className="text-center">

                    <div
                        className="spinner-border text-primary"
                        role="status"
                    >
                    </div>

                    <p className="mt-2 text-muted">
                        Loading request...
                    </p>

                </div>

            </div>
        );
    }

    return (

        <div className="container-fluid bg-light min-vh-100">

            <nav className="navbar navbar-dark bg-primary px-4">

                <span className="navbar-brand fw-bold">
                    IT Service Desk
                </span>

            </nav>


            <div className="container py-5">

                <div className="card shadow-sm border-0">

                    <div className="card-body p-4 p-md-5">

                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <div>

                                <h2 className="fw-bold mb-1">
                                    Service Request Details
                                </h2>

                                <p className="text-muted mb-0">
                                    Request ID: #{id}
                                </p>

                            </div>

                        </div>


                        {error && (

                            <div className="alert alert-danger">
                                {error}
                            </div>

                        )}


                        {request && (

                            <>

                                <div className="border rounded p-4 mb-4">

                                    <h5 className="fw-bold mb-3">
                                        Request Information
                                    </h5>

                                    <div className="row">

                                        <div className="col-md-6 mb-3">

                                            <label className="form-label fw-semibold">
                                                Request ID
                                            </label>

                                            <div className="form-control bg-light">
                                                {request.requestId}
                                            </div>

                                        </div>


                                        <div className="col-md-6 mb-3">

                                            <label className="form-label fw-semibold">
                                                Description
                                            </label>

                                            <div className="form-control bg-light">
                                                {request.description}
                                            </div>

                                        </div>


                                        <div className="col-md-6 mb-3">

                                            <label className="form-label fw-semibold">
                                                Raised By
                                            </label>

                                            <div className="form-control bg-light">
                                                {request.raisedBy}
                                            </div>

                                        </div>


                                        <div className="col-md-6 mb-3">

                                            <label className="form-label fw-semibold">
                                                Raised On
                                            </label>

                                            <div className="form-control bg-light">

                                                {new Date(
                                                    request.raisedOn
                                                ).toLocaleDateString()}

                                            </div>

                                        </div>


                                        <div className="col-md-6 mb-3">

                                            <label className="form-label fw-semibold">
                                                Status
                                            </label>

                                            <div>

                                                <span
                                                    className={`badge fs - 6 ${
                                                     request.reqStatus === 2
                                                     ? "bg-success"
                                                     : "bg-primary"
                                                } `}
                                                >
                                                    {request.status?.description}
                                                </span>

                                            </div>

                                        </div>

                                    </div>

                                </div>


                                <div className="border rounded p-4 mb-4">

                                    <h5 className="fw-bold mb-3">
                                        Request Details
                                    </h5>

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            Details
                                        </label>

                                        <textarea
                                            className="form-control bg-light"
                                            rows="4"
                                            value={request.details || ""}
                                            readOnly
                                        />

                                    </div>


                                    <div className="mb-0">

                                        <label className="form-label fw-semibold">
                                            Justification
                                        </label>

                                        <textarea
                                            className="form-control bg-light"
                                            rows="3"
                                            value={request.justification || ""}
                                            readOnly
                                        />

                                    </div>

                                </div>


                                <div className="d-flex justify-content-end">

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() => navigate(-1)}
                                    >
                                        Back to Requests
                                    </button>

                                </div>

                            </>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default RequestDetails;

