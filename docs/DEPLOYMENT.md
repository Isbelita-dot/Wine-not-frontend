# Deployment

## Requisitos

- Python 3
- Node.js
- Git

---

## Backend

Clonar el repositorio.

```bash
git clone https://github.com/Isbelita-dot/Wine-not-backend.git
```

Entrar al proyecto.

```bash
cd Wine-not-backend
```

Crear entorno virtual.

```bash
python -m venv venv
```

Activar entorno virtual.

Windows

```bash
venv\Scripts\activate
```

Instalar dependencias.

```bash
pip install -r requirements.txt
```

Ejecutar el servidor.

```bash
uvicorn src.main:app --reload
```

---

## Frontend

Clonar el repositorio.

```bash
git clone https://github.com/Isbelita-dot/Wine-not-frontend.git
```

Abrir el proyecto con Live Server o cualquier servidor HTTP.

La aplicación consumirá la API desde:

```
http://127.0.0.1:8000
```

---

## Documentación

Swagger

```
http://127.0.0.1:8000/docs
```

ReDoc

```
http://127.0.0.1:8000/redoc
```