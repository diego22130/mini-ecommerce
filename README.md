# 🐾 E-commerce Fullstack

plataforma integral diseñada para el bienestar, combinando una interfaz moderna y orgánica con un motor de gestión robusto.

---

## 🏗️ Arquitectura del Proyecto

El proyecto está dividido en dos capas principales:
1.  **Frontend:**  desarrollada con **React + Vite + Tailwind CSS**.
2.  **Backend:** API REST construida con **Python + Django + Django REST Framework (DRF)**.

---

## 🚀 Guía de Inicio Rápido

### 1. Configuración del Backend (Django)
Desde la carpeta `/backend`:

```bash
# Crear y activar entorno virtual
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Instalar dependencias
pip install django djangorestframework django-cors-headers

# Migraciones y ejecución
python manage.py migrate
python manage.py runserver

2. Configuración del Frontend (React)
# Instalar dependencias
npm install

# Instalar iconos (si no están presentes)
npm install lucide-react

# Iniciar servidor de desarrollo
npm run dev