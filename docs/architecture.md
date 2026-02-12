# 🏗️ System Architecture

## 1️⃣ Overview

This project follows a **3-tier architecture**:

- Presentation Layer (Frontend - Angular)
- Application Layer (Backend - Django REST API)
- Data Layer (PostgreSQL + PostGIS)

The system enables users to visualize and manage bridge data on an interactive map using geospatial capabilities.

---

## 2️⃣ Global Architecture Diagram

                            ┌──────────────────────────┐
                            │          User            │
                            └─────────────┬────────────┘
                                          │
                                          │ HTTP / HTTPS
                                          ▼
                            ┌──────────────────────────┐
                            │     Frontend Angular     │
                            │                          │
                            │  - MapComponent          │
                            │  - Leaflet               │
                            │  - UI / Filters          │
                            │  - API Bridges Service   │
                            └─────────────┬────────────┘
                                          │
                                          │ REST (JSON)
                                          ▼
                            ┌──────────────────────────┐
                            │     Backend Django       │
                            │     Django REST API      │
                            │                          │
                            │  - Bridges API           │
                            │  - External API (Hubeau) │
                            │  - Business Logic        │
                            └─────────────┬────────────┘
                                          │
                                          │ Django ORM
                                          ▼
                            ┌──────────────────────────┐
                            │        Database          │
                            │     PostgreSQL           │
                            │        + PostGIS         │
                            │                          │
                            │  - Bridges Table         │
                            │  - Geospatial Data       │
                            └──────────────────────────┘





## 3️⃣ Architecture Layers Explanation

### 🧑‍💻 1. Presentation Layer (Frontend - Angular)

The frontend is responsible for:

- Rendering the interactive map (Leaflet)
- Displaying bridge markers
- Managing filters and UI interactions
- Sending REST API requests to the backend
- Displaying data returned in JSON format

### Key Components:

- `MapComponent`
- `Leaflet integration`
- `Bridges API Service`
- UI filtering logic

The frontend communicates with the backend using **HTTP/HTTPS REST calls**.



### ⚙️ 2. Application Layer (Backend - Django)

The backend exposes a **RESTful API** built with:

- Django
- Django REST Framework
- GeoDjango (if enabled)

Responsibilities:

- Expose `/api/bridges/` endpoints
- Handle business logic
- Validate data
- Communicate with external APIs (e.g., Hubeau API)
- Manage geospatial data
- Interact with PostgreSQL via Django ORM



### 🗄️ 3. Data Layer (PostgreSQL + PostGIS)

The database stores:

- Bridge metadata
- Geographical coordinates
- Spatial geometry data

PostGIS enables:

- Geospatial queries
- Distance calculations
- Map-based filtering
- Spatial indexing




## 4️⃣ Data Flow

1. User interacts with the map
2. Angular sends REST request → `/api/bridges/`
3. Django processes request
4. Django ORM queries PostgreSQL
5. Database returns geospatial data
6. Backend returns JSON response
7. Frontend updates map dynamically



## 5️⃣ Communication Protocols

| Layer        | Protocol         | Format |
|-------------|------------------|--------|
| Frontend → Backend | HTTP / HTTPS | JSON |
| Backend → Database | Internal ORM | SQL |
| Backend → External API | HTTPS | JSON |



## 6️⃣ Architectural Characteristics

- ✔ Separation of concerns
- ✔ RESTful communication
- ✔ Modular Django app structure
- ✔ Geospatial-enabled database
- ✔ Scalable backend architecture
- ✔ Frontend/Backend decoupled



## 7️⃣ Future Improvements 

- Docker containerization
- CI/CD pipeline
- Authentication & Authorization (JWT)
- Caching (Redis)
- Reverse Proxy (Nginx)
- Deployment on cloud (AWS / Azure / GCP)



# 📌 Conclusion

The system follows a modern full-stack architecture using:

- Angular for dynamic frontend interaction
- Django REST Framework for API management
- PostgreSQL + PostGIS for geospatial data storage

This design ensures scalability, maintainability, and clear separation between presentation, logic, and data layers.


