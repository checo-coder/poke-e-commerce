<h1> Proyecto e-Commerce de Pokemon <h1>

# Framework elegido: 
    React 19.2.0 + Vite 7.3.1
    nodejs: 24.13.0
    Express: 5.2.1

# Requisitos para ejecutar
    Windows 11
    Base de datos Postgres
    Navegador
    Axios y npm instalados
     
# Como instalar dependencias
    Ejecutar el siguiente comando en la consola cuando te encuentres en la ruta \poke-e-commerce\: "npm axios" y "npm install"
    Ejecutar el siguiente comando en la consola cuando te encuentres en la rita \poke-e-commerce\: "npm install"

# Como ejecutar

    Ejecutar "node index.js" en la consola cuando estés dentro de la carpeta \poke-e-commerce\ para activar el backend
    Ejecutar "npm run dev" en la consola cuando estés dentro de la carpeta \poke-e-commerce\poke\ para iniciar Vite

# Endpoints disponibles
    Carrito
    Carrito con id del usuario
    Catálogo de pokemon
    Pago
    Registro
    Login

# Ejemplos de request/response
    POST
    http://localhost:4000/register
    {
    "nombre":"Alexis Sergio Asael",
    "correo":"alseas@gmail.com",
    "contrasena":"123456789"
    }
    {
    "mensaje": "Usuario registrado exitosamente",
    "usuario": {
        "id_usuario": 6,
        "nombre": "Alexis Sergio Asael",
        "correo": "alseas@gmail.com",
        "password": "123456789",
        "fecha_registro": "2026-03-20T04:57:47.757Z"
    }
    }

    POST http://localhost:4000/login
    {
    "correo":"alseas@gmail.com",
    "contrasena":"123456789"
    }   
    {
    "mensaje": "Login exitoso",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZFVzdWFyaW8iOjYsIm5vbWJyZSI6IkFsZXhpcyBTZXJnaW8gQXNhZWwiLCJpYXQiOjE3NzM5ODI3MzUsImV4cCI6MTc3Mzk4OTkzNX0.8w9YPoFY2ul-yTkA8LwjOaIqaEy6j9j8DRXf0QgVswY"
    }

# Evidencias
![image alt](https://github.com/checo-coder/poke-e-commerce/blob/a8b4df1f7664e3dce0d1f5b4eb87914782471de6/Screenshot_357.png)
![image alt](https://github.com/checo-coder/poke-e-commerce/blob/d37fff3087b44f47eb939bc92009ea5f9e507637/Screenshot_358.png)
