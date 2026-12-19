# 🖥️ IT Service Desk Management Portal

**A full-stack application for structured IT service request management.**

![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![ASP.NET Core](https://img.shields.io/badge/Backend-ASP.NET%20Core-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![REST API](https://img.shields.io/badge/API-REST-009688?style=for-the-badge)
![Azure Pipelines](https://img.shields.io/badge/CI%2FCD-Azure%20Pipelines-0078D7?style=for-the-badge&logo=azuredevops&logoColor=white)
![GitHub](https://img.shields.io/badge/Version%20Control-Git%20%26%20GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

---

## 📖 Overview

The **IT Service Desk Management Portal** is a web-based, full-stack application designed to provide a centralized platform for IT service request management.

It uses a **layered architecture**, separating the React frontend, ASP.NET Core backend API, and data access responsibilities. This structure supports modular development, maintainability, and a clear separation of concerns.

### 🎯 Key Highlights

- Centralize IT service request management.
- Keep the frontend, API, and data access layers organized.
- Maintain clear boundaries between application components.
- Provide a foundation for future enhancements.
- Include configuration for Azure Pipelines.

---

## 🛠️ Technology Stack

| Area | Technology |
| --- | --- |
| **Frontend** | React |
| **Backend** | .NET / ASP.NET Core |
| **API** | RESTful APIs |
| **Data Access** | Dedicated Data Access Layer (DAL) |
| **CI/CD Configuration** | Azure Pipelines |
| **Version Control** | Git & GitHub |
| **Architecture** | Layered architecture |

---

## 🏗️ Application Architecture

```mermaid
flowchart TD
    A[Capstone.React<br/>React Frontend] -->|HTTP / REST requests| B[Capstone.API<br/>ASP.NET Core API]
    B -->|Data access operations| C[Capstone.DAL<br/>Data Access Layer]
```

### Architecture Components

#### 🎨 `Capstone.React` — Frontend

- Provides the user-facing interface.
- Handles frontend interactions.
- Communicates with the backend API.

#### ⚙️ `Capstone.API` — Backend API

- Exposes API endpoints to the frontend.
- Processes application-level requests.
- Connects API operations with the data access layer.

#### 🗄️ `Capstone.DAL` — Data Access Layer

- Organizes database-related operations.
- Separates data access responsibilities from API logic.
- Supports maintainability through clear layer boundaries.

---

## 📁 Repository Structure

```text
IT-Service-Desk/
├── Capstone.API/          
├── Capstone.DAL/         
├── Capstone.React/     
├── .github/              
├── CapstoneSolution.sln   
├── azure-pipelines.yml   
└── .gitignore             
```


## 💡 Design Approach

- **Separation of concerns:** Presentation, API processing, and data access are assigned to distinct components.
- **Modularity:** The solution is divided into focused projects.
- **Maintainability:** A consistent structure makes code easier to navigate and update.
- **Extensibility:** The architecture provides a starting point for implementing additional capabilities.
  
---


**Built with React, ASP.NET Core, and a dedicated Data Access Layer.**
