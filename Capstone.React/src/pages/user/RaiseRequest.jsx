import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createServiceRequest } from "../../services/itService";

function RaiseRequest() {
    const [description, setDescription] = useState("")
    const [details, setDetails] = useState("");
    const [justification, setJustification] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!user) {
            navigate("/login");
            return;
        }

        if (!description.trim()) {
            setError("Please enter a description.");
            return;
        }

        if (!details.trim()) {
            setError("Please enter request details.");
            return;
        }

        if (details.trim().length > 100) {
            setError("Request details cannot exceed 100 characters.");
            return;
        }


        if (!justification.trim()) {
            setError("Please enter a justification.");
            return;
        }

        if (justification.trim().length > 50) {
            setError("Justification cannot exceed 50 characters.");
            return;
        }

        try {

            setLoading(true);

            const newRequest = {
                description: description.trim(),
                details: details.trim(),
                raisedBy: user.userName,
                justification: justification.trim(),
                reqStatus: 1
            };

            ("Creating request:", newRequest);

            await createServiceRequest(newRequest);

            setSuccess("Service request raised successfully.");

            setDescription("");
            setDetails("");
            setJustification("");

            setTimeout(() => {
                navigate("/user");
            }, 1000);

        }
        catch (error) {

            console.error("Error creating request:", error);

            ("Status:", error.response?.status);
            ("API response:", error.response?.data);

            setError(
                error.response?.data
                    ? JSON.stringify(error.response.data)
                    : "Unable to raise service request."
            );

        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid bg-light min-vh-100">

            <nav className="navbar navbar-dark bg-primary px-4">

                <span className="navbar-brand fw-bold">
                    IT Service Desk
                </span>

                <div className="d-flex align-items-center text-white">

                    <span className="me-3">
                        Welcome, {user?.userName}
                    </span>

                    <button className="btn btn-light btn-sm"
                        onClick={() => navigate("/user")}
                    >
                        Back to Dashboard
                    </button>

                </div>
            </nav>
            <div className="container py-5">

                <div className="card shadow-sm border-0 mx-auto"
                    style={{ maxWidth: "700px" }}>

                    <div className="card-body p-4">

                        <h2 className="fw-bold mb-3">
                            Raise New Service Request
                        </h2>

                        <p className="text-muted mb-4">
                            Submit a request to the IT Service Desk
                        </p>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="alert alert-success">
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Description
                                </label>

                                <input type="text"
                                    className="form-control"
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                    placeholder="Example: Laptop Issue"

                                />
                            </div>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Details
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    value={details}
                                    maxLength={100 }
                                    onChange={(e) =>
                                        setDetails(e.target.value)
                                    }
                                    placeholder="Describe the issue in detail"
                                />
                                <small className="text-muted">
                                    {details.length}/100 characters
                                </small>
                            </div>

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Justification
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="3"
                                    value={justification}
                                    maxLength={50}
                                    onChange={(e) => 
                                        setJustification(e.target.value)
                                    }
                                    placeholder="Explain why this request needs to be resolved"
                                />
                                <small className="text-muted">
                                    {justification.length}/50 characters
                                </small>
                            </div>

                            <div className="d-flex justify-content-end gap-2">

                                <button type="button"
                                    className="btn btn-secondary"
                                    onClick={() => navigate("/user")}
                                >
                                    Cancel
                                </button>

                                <button type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                >

                                    {loading
                                        ? "Submitting..."
                                        : "Submit Request"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RaiseRequest
