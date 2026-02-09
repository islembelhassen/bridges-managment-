# full stack project


## Postgresql database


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
### Install the requirements
    ```bash
    python manage.py migrate
    python manage.py createsuperuser
    ```

###Run the backend server
    ```bash
    python manage.py runserver
    ```

