import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { reopenRequest } from "../../services/itService";

function ReopenRequest() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [justification, setJustification] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!justification.trim()) {
            setError("Please enter a justification.");
            return;
        }

        if (justification.trim().length > 50) {
            setError("Justification cannot exceed 50 characters.");
            return;
        }

        const request = {
            requestId: Number(id),
            justification: justification
        };

        try {
            setLoading(true);

            ("Re-opening request:", request);

            await reopenRequest(request);

            alert("Service request re-opened successfully.");

            navigate("/user");
        }

        catch (error) {
            console.error("Error reopening request:", error);

            setError("Unable to re-open service request.");
        }

        finally {
            setLoading(false);
        }
    };

    return (

        <div className="container-fluid bg-light min-vh-100">

          
            <nav className="navbar navbar-dark bg-primary px-4 py-3 shadow-sm">

                <div className="container-fluid">

                    <span className="navbar-brand fw-bold mb-0">
                        IT Service Desk
                    </span>

                    <button
                        type="button"
                        className="btn btn-light btn-sm fw-semibold"
                        onClick={() => navigate("/user")}
                    >
                        ← Dashboard
                    </button>

                </div>

            </nav>

            <div className="container py-5">

                <div
                    className="card shadow border-0 mx-auto"
                    style={{ maxWidth: "650px" }}
                >

                    <div className="card-body p-4 p-md-5">

                        
                        <div className="text-center mb-4">

                            <div
                                className="bg-warning bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                                style={{
                                    width: "65px",
                                    height: "65px"
                                }}
                            >
                                <span
                                    className="text-warning fw-bold"
                                    style={{ fontSize: "28px" }}
                                >
                                    ↻
                                </span>
                            </div>

                            <h2 className="fw-bold mb-2">
                                Re-Open Service Request
                            </h2>

                            <p className="text-muted mb-3">
                                Request ID
                            </p>

                            <span className="badge bg-primary fs-6 px-3 py-2">
                                #{id}
                            </span>

                        </div>


                        <div className="alert alert-warning border-0 mb-4">

                            <div className="d-flex">

                                <div className="me-3 fs-5">
                                    ℹ
                                </div>

                                <div>
                                    <strong>Why are you reopening this request?</strong>

                                    <p className="mb-0 mt-1 small">
                                        Please provide a short justification explaining
                                        why the issue has not been resolved satisfactorily.
                                    </p>
                                </div>

                            </div>

                        </div>

                        
                        {error && (
                            <div
                                className="alert alert-danger d-flex align-items-center"
                                role="alert"
                            >
                                <span className="me-2">⚠</span>
                                <span>{error}</span>
                            </div>
                        )}


                        <form onSubmit={handleSubmit}>

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Justification
                                    <span className="text-danger"> *</span>
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="5"
                                    value={justification}
                                    maxLength={50}
                                    onChange={(e) =>
                                        setJustification(e.target.value)
                                    }
                                    placeholder="Explain why you need to re-open this request..."
                                    style={{ resize: "none" }}
                                />

                                <div className="d-flex justify-content-between mt-1">

                                    <small className="text-muted">
                                        Maximum 50 characters
                                    </small>

                                    <small
                                        className={
                                            justification.length >= 45
                                                ? "text-danger"
                                                : "text-muted"
                                        }
                                    >
                                        {justification.length}/50
                                    </small>

                                </div>

                            </div>


                            <div className="d-flex justify-content-end gap-2">

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary px-4"
                                    onClick={() => navigate("/user")}
                                    disabled={loading}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-warning px-4 fw-semibold"
                                    disabled={loading}
                                >

                                    {loading ? (
                                        <>
                                            <span
                                                className="spinner-border spinner-border-sm me-2"
                                                role="status"
                                            ></span>

                                            Re-opening...
                                        </>
                                    ) : (
                                        <>
                                            ↻ Re-Open Request
                                        </>
                                    )}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ReopenRequest;

