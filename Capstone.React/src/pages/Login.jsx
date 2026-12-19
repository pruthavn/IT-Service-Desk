
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authenticate } from "../services/itService";

function Login() {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");

        if (!userName || !password) {
            setError("Please enter username and password");
            return;
        }

        try {

            setLoading(true);

            const user = await authenticate(userName, password);

            ("AUTHENTICATE RETURNED:", user);

            localStorage.setItem("user", JSON.stringify(user));

            if (user.role && user.role.roleName === "Admin") {
                navigate("/admin");
            }
            else {
                navigate("/user");
            }

        }
        catch (error) {

            if (error.response && error.response.status === 404) {
                setError("Invalid username or password.");
            }
            else {
                setError("Unable to connect to the server.");
            }

        }
        finally {
            setLoading(false);
        }
    };

    return (

        <div
            className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
            style={{
                background: "linear-gradient(135deg, #e3f2fd 0%, #f8f9fa 50%, #e8eaf6 100%)"
            }}
        >

            <div
                className="card border-0 shadow-lg"
                style={{
                    width: "100%",
                    maxWidth: "430px",
                    borderRadius: "18px",
                    overflow: "hidden"
                }}
            >

                <div
                    className="text-white text-center py-4"
                    style={{
                        background: "linear-gradient(135deg, #0d6efd, #084298)"
                    }}
                >

                    <div
                        className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 shadow"
                        style={{
                            width: "65px",
                            height: "65px",
                            fontSize: "28px"
                        }}
                    >
                        <i className="bi bi-headset"></i>
                    </div>

                    <h2 className="fw-bold mb-1">
                        IT Service Desk
                    </h2>

                    <p className="mb-0 opacity-75">
                        Employee Support Portal
                    </p>

                </div>

                <div className="card-body p-4 p-md-5">

                    <div className="text-center mb-4">

                        <h4 className="fw-bold">
                            Welcome Back
                        </h4>

                        <p className="text-muted mb-0">
                            Sign in to manage your service requests
                        </p>

                    </div>

                    {error && (

                        <div
                            className="alert alert-danger d-flex align-items-center"
                            role="alert"
                        >

                            <i className="bi bi-exclamation-circle-fill me-2"></i>

                            <span>
                                {error}
                            </span>

                        </div>

                    )}

                    <form onSubmit={handleLogin}>

                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Username
                            </label>

                            <div className="input-group">

                                <span className="input-group-text bg-light">
                                    <i className="bi bi-person"></i>
                                </span>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={userName}
                                    onChange={(e) =>
                                        setUserName(e.target.value)
                                    }
                                    placeholder="Enter username"
                                    autoComplete="username"
                                />

                            </div>

                        </div>

                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <div className="input-group">

                                <span className="input-group-text bg-light">
                                    <i className="bi bi-lock"></i>
                                </span>

                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Enter password"
                                    autoComplete="current-password"
                                />

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100 py-2 fw-semibold"
                            disabled={loading}
                        >

                            {loading ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                        role="status"
                                        aria-hidden="true"
                                    ></span>

                                    Signing in...
                                </>
                            ) : (
                                <>
                                    <i className="bi bi-box-arrow-in-right me-2"></i>
                                    Login
                                </>
                            )}

                        </button>

                    </form>

                    <div className="text-center mt-4">

                        <small className="text-muted">
                            Secure IT Service Request Management
                        </small>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;

