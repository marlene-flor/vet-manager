# 🐾 Veterinary Management System

A full-stack application to manage veterinary patients, built with modern technologies and containerized with Docker.

![Project Status](https://img.shields.io/badge/status-active-success)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=flat&logo=fastapi)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white)

## 🚀 Features

* **Patient Management:** Create and list pets (Dogs, Cats, Birds, etc.).
* **Real-time Search:** Filter patients by name or species instantly.
* **Data Visualization:** Interactive charts showing patients distribution by species.
* **Containerized:** Fully integrated environment using Docker Compose.

## 🛠️ Tech Stack

* **Frontend:** React (Vite), TailwindCSS, Recharts, Lucide Icons.
* **Backend:** Python, FastAPI, SQLAlchemy.
* **Database:** PostgreSQL.
* **Tools:** Docker, Docker Compose, PgAdmin.

## 📦 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/tu-usuario/nombre-repo.git](https://github.com/tu-usuario/nombre-repo.git)
    cd nombre-repo
    ```

2.  **Create the Environment Variables:**
    Create a `.env` file in the root directory with the following content:
    ```env
    POSTGRES_USER=admin
    POSTGRES_PASSWORD=mysecretpassword
    POSTGRES_DB=veterinaria_db
    PGADMIN_DEFAULT_EMAIL=admin@admin.com
    PGADMIN_DEFAULT_PASSWORD=admin
    SECRET_KEY=supersecretkey
    ALGORITHM=HS256
    ```

3.  **Run with Docker:**
    ```bash
    docker-compose up --build
    ```

## 🔌 Access Points

Once the containers are running, you can access:

* **Frontend (App):** [http://localhost:3000](http://localhost:3000)
* **Backend (API Docs):** [http://localhost:8000/docs](http://localhost:8000/docs)
* **PgAdmin (Database UI):** [http://localhost:5050](http://localhost:5050)

---

# 🐾 Sistema de Gestión Veterinaria

Una aplicación Full-Stack para gestionar pacientes veterinarios, construida con tecnologías modernas y contenerizada con Docker.

## 🚀 Funcionalidades

* **Gestión de Pacientes:** Crear y listar mascotas (Perros, Gatos, Aves, etc.).
* **Búsqueda en tiempo real:** Filtrado instantáneo por nombre o especie.
* **Visualización de Datos:** Gráficos interactivos de la distribución por especie.
* **Contenerizado:** Entorno totalmente integrado usando Docker Compose.

## 🛠️ Tecnologías

* **Frontend:** React (Vite), TailwindCSS, Recharts, Lucide Icons.
* **Backend:** Python, FastAPI, SQLAlchemy.
* **Base de Datos:** PostgreSQL.
* **Herramientas:** Docker, Docker Compose, PgAdmin.

## 📦 Instalación y Uso

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/nombre-repo.git](https://github.com/tu-usuario/nombre-repo.git)
    cd nombre-repo
    ```

2.  **Configurar Variables de Entorno:**
    Crea un archivo `.env` en la carpeta raíz con el siguiente contenido:
    ```env
    POSTGRES_USER=admin
    POSTGRES_PASSWORD=tu_password_segura
    POSTGRES_DB=veterinaria_db
    PGADMIN_DEFAULT_EMAIL=admin@admin.com
    PGADMIN_DEFAULT_PASSWORD=admin
    SECRET_KEY=clave_super_secreta
    ALGORITHM=HS256
    ```

3.  **Ejecutar con Docker:**
    ```bash
    docker-compose up --build
    ```

## 🔌 Puntos de Acceso

Una vez que los contenedores estén corriendo, puedes acceder a:

* **Frontend (App):** [http://localhost:3000](http://localhost:3000)
* **Backend (Documentación API):** [http://localhost:8000/docs](http://localhost:8000/docs)
* **PgAdmin (Interfaz Base de Datos):** [http://localhost:5050](http://localhost:5050)