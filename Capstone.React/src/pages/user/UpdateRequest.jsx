import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getRequestById,
    updateServiceRequest
} from "../../services/itService";

function UpdateRequest() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [request, setRequest] = useState(null);

    const [description, setDescription] = useState("");
    const [details, setDetails] = useState("");
    const [justification, setJustification] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {

        if (!user) {
            navigate("/login");
            return;
        }

        loadRequest();

    }, [id]);

    const loadRequest = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getRequestById(id);

            ("Request loaded:", data);

            // Make sure the user can only update their own request
            if (data.raisedBy !== user.userName) {
                setError("You are not authorized to update this request.");
                return;
            }

            setRequest(data);

            setDescription(data.description || "");
            setDetails(data.details || "");
            setJustification(data.justification || "");

        }
        catch (error) {

            console.error("Error loading request:", error);

            setError("Unable to load service request.");

        }
        finally {

            setLoading(false);

        }
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (!description.trim()) {
            setError("Please enter a description.");
            return;
        }

        if (description.trim().length > 50) {
            setError("Description cannot exceed 50 characters.");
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

            setSaving(true);

            const updatedRequest = {

                requestId: request.requestId,

                description: description.trim(),

                details: details.trim(),

                raisedBy: request.raisedBy,

                raisedOn: request.raisedOn,

                justification: justification.trim(),

                reqStatus: request.reqStatus

            };

            ("Updating request:", updatedRequest);

            await updateServiceRequest(updatedRequest);

            setSuccess("Service request updated successfully.");

            setTimeout(() => {
                navigate("/user");
            }, 1000);

        }
        catch (error) {

            console.error("Error updating request:", error);

            ("Status:", error.response?.status);
            ("API response:", error.response?.data);

            setError(
                error.response?.data
                    ? JSON.stringify(error.response.data)
                    : "Unable to update service request."
            );

        }
        finally {

            setSaving(false);

        }
    };

    if (loading) {

        return (
            <div className="container-fluid min-vh-100 bg-light d-flex justify-content-center align-items-center">

                <div className="text-center">

                    <div
                        className="spinner-border text-primary"
                        role="status"
                    />

                    <p className="mt-2">
                        Loading request...
                    </p>

                </div>

            </div>
        );
    }

    if (!request) {

        return (
            <div className="container-fluid min-vh-100 bg-light">

                <div className="container py-5">

                    <div className="alert alert-danger">
                        {error || "Service request not found."}
                    </div>

                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate("/user")}
                    >
                        Back to Dashboard
                    </button>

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

                <div className="d-flex align-items-center text-white">

                    <span className="me-3">
                        Welcome, {user?.userName}
                    </span>

                    <button
                        className="btn btn-light btn-sm"
                        onClick={() => navigate("/user")}
                    >
                        Back to Dashboard
                    </button>

                </div>

            </nav>

            <div className="container py-5">

                <div
                    className="card shadow-sm border-0 mx-auto"
                    style={{ maxWidth: "700px" }}
                >

                    <div className="card-body p-4">

                        <h2 className="fw-bold mb-2">
                            Update Service Request
                        </h2>

                        <p className="text-muted mb-4">
                            Update the details of your service request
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
                                    Request ID
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={request.requestId}
                                    readOnly
                                />

                            </div>


                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={description}
                                    maxLength={50}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                />

                                <small className="text-muted">
                                    {description.length}/50 characters
                                </small>

                            </div>


                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Details
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    value={details}
                                    maxLength={100}
                                    onChange={(e) =>
                                        setDetails(e.target.value)
                                    }
                                />

                                <small className="text-muted">
                                    {details.length}/100 characters
                                </small>

                            </div>


                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Raised By
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={request.raisedBy}
                                    readOnly
                                />

                            </div>


                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Raised On
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={new Date(
                                        request.raisedOn
                                    ).toLocaleString()}
                                    readOnly
                                />

                            </div>


                            <div className="mb-3">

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
                                />

                                <small className="text-muted">
                                    {justification.length}/50 characters
                                </small>

                            </div>


                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Status
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={
                                        request.status?.description || ""
                                    }
                                    readOnly
                                />

                            </div>

                            <div className="d-flex justify-content-end gap-2">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => navigate("/user")}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Updating..."
                                        : "Update Request"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default UpdateRequest;