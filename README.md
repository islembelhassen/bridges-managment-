# full stack project

Full-stack application for managing bridges with Django REST API backend and Angular frontend.

## Technologies
Backend: Django + Django REST Framework
Frontend: Angular + TypeScript
Database: PostgreSQL
Docker
Tools: GitLab CI, pytest

## Installation

```bash
git clone git@gitlab.com:eonsight-group/test-technique.git
cd test-technique
```



## Project Structure

```bash
TEST-TECHNIQUE/
│
├── backend/                     
│   │
│   ├── backend_api/             
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   │
│   ├── bridges/                 
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── migrations/
│   │
│   ├── venv/                       
│   ├── manage.py               
│   └── requirements.txt         
│
├── frontend/                    
│   │
│   ├── frontend_interface/      
│   │
│   ├── package.json             
│   └── package-lock.json        
│
├── utils/                       
│
├── .gitignore                   # Git ignored files
└── README.md                    # Project documentation
```

## Postgresql database
to install Postgresql and configure the database go to utils directory and read the SETUP_DATABASE.md file

## Backend Django - API for bridges management

### Create and configure the .env file
```bash
    cd backend
    touch .env
```
    
```bash
    #.env file content
    SECRET_KEY=your_django_secret_key
    USER_PASSWORD=your_database_user_password
    PATH_TO_GDAL_DLL=your_PATH_TO_GDAL_DL
    PATH_TO_GEOS=your_PATH_TO_GEOS
    PATH_TO_GDAL=your_PATH_TO_GEOS
```


### Create the virtual environment
```bash
    python -m venev venv
    venv\Scripts\activate.bat
```
### Install the requirements
```bash
    pip install -r requirements.txt
```
### Make migrations and create super user
```bash
    python manage.py migrate
    python manage.py makemigrations
    python manage.py createsuperuser
```

### Run the backend server
```bash
    python manage.py runserver
```


## Frontend 

### install dependeciens
```bash
    cd frontend

    npm install leaflet
    npm install @types/leaflet --save-dev
    npm install chart.js
```

### Run the frontend server
```bash
    ng serve
```



