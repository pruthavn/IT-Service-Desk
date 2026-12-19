import axios from "axios";

const API_URL = axios.create({
    baseURL: "https://localhost:5193/api/IT"
});

export const authenticate = async (userName, password) => {
    const response = await API_URL.get("/Authenticate", {
        params: {
            userName,
            password
        }
    });

    return response.data;
};

export const getRequestsByUserName = async (userName) => {
    const response = await API_URL.get("/GetRequestByuserName", {
        params: {
            userName
        }
    });

    return response.data;
};

export const createServiceRequest = async (newRequest) => {
    const response = await API_URL.post(
        "/CreateNewSerRequest",
        newRequest
    );

    return response.data;
};

export const closeRequest = async (requestId) => {
    const response = await API_URL.get("/CloseRequest", {
        params: {
            id: requestId
        }
    });

    return response.data;
};

export const reopenRequest = async (request) => {
    const response = await API_URL.post("/reopen", request);

    return response.data;
};

export const deleteRequest = async (requestId) => {
    const response = await API_URL.get("/Delete", {
        params: {
            id: requestId
        }
    });

    return response.data;
};

export const getAllRequests = async () => {
    const response = await API_URL.get("/GetAllRequest");

    return response.data;
};

export const getRequestById = async (requestId) => {
    const response = await API_URL.get("/GetRequestById", {
        params: {
            reqId: requestId
        }
    });

    return response.data;
};

export const updateServiceRequest = async (request) => {
    const response = await API_URL.put("/UpdateRequest", request);

    return response.data;
};

export const searchRequests = async (userName) => {
    const response = await API_URL.get("/SearchRequests", {
        params: {
            userName
        }
    });

    return response.data;
};