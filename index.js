import cors from "cors";
import axios from 'axios';
import express from "express";
import jwt from "jsonwebtoken";
import pg from "pg";
const { Pool } = pg;
const app = express();
app.use(cors());
app.use(express.json());

//conexion a la base de datos
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "pokemon",
  password: "1234",
  port: 5432,
});

app.listen(4000, "0.0.0.0", () => {
  console.log("Servidor corriendo en red local en el puerto 4000");
});

//api de carritos de compra (Sergio)
app.post("/carrito", async (req, res) => {
  const { id_cliente, item } = req.body;
//variable con hora tipo timestamp actual para agregar al carrito
  const fechaActual = new Date();
  
  try {
    const respuestaBD = await pool.query(
      "INSERT INTO carrito (id_usuario, items, ultima_actualizacion) VALUES ($1, $2, $3)",
      [id_cliente, item, fechaActual],
    );

    return res.status(201).json({
      mensaje: "Producto agregado al carrito",
      producto: respuestaBD.rows[0],
    });
  } catch (error) {
    console.error("Error al agregar producto al carrito:", error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});

//pago (Sergio) skibidi bop, skibidibop, yes papa!
app.delete("/pago", async (req, res) => {
  const { id_cliente } = req.body;

  try {
    const respuestaBD = await pool.query(
      "DELETE FROM carrito WHERE id_usuario = $1",
      [id_cliente]
    );

    return res.status(200).json({
      mensaje: "Pago procesado",
    });
  } catch (error) {
    console.error("Error al procesar el pago:", error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});
// consutla de productos 'cartas'
const cache = new Map(); // Cache simple en memoria

app.get("/pokemon/catalogo", async (req, res) => {
  try {
    const limit = 200; // Traemos 50 para tener variedad de calidades
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    
    const resultados = await Promise.all(response.data.results.map(async (pokemon) => {
      try {
        const [speciesRes, detailRes] = await Promise.all([
          axios.get(`https://pokeapi.co/api/v2/pokemon-species/${pokemon.name}`),
          axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`)
        ]);

        // Lógica de Calidad
        let calidad = "comun";
        if (speciesRes.data.is_legendary || speciesRes.data.is_mythical) {
          calidad = "legendaria";
        } else if (detailRes.data.base_experience > 150) {
          calidad = "rara";
        }

        return {
          nombre: pokemon.name,
          calidad: calidad, // Nueva propiedad
          image: detailRes.data.sprites.front_default,
          types: detailRes.data.types.map(t => t.type.name),
          stats: detailRes.data.stats.map(s => ({ name: s.stat.name, value: s.base_stat })),
          height: detailRes.data.height,
          weight: detailRes.data.weight
        };
      } catch (err) { return null; }
    }));

    const listaFiltrada = resultados.filter(p => p !== null);
    res.status(200).json({ pokemones: listaFiltrada });
  } catch (error) {
    res.status(500).json({ mensaje: "Error" });
  }
});

// app.get("/pokemon/catalogo", async (req, res,) => {
// try {
//     // 1. Subimos el límite para encontrar legendarios de verdad (ej. Mewtwo es el 150)
//     const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=300');
//     const data = await response.json();

//     const resultados = await Promise.all(data.results.map(async (pokemon) => {
//         // Consultamos la especie
//         const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemon.name}`);
//         const speciesData = await speciesRes.json();
//         const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`);
//         const rawData = response.data;

//         // Filtramos: Solo si es legendario devolvemos sus datos
//         if (speciesData.is_legendary) {
//           return {
//             nombre: pokemon.name,
//             es_legendario: true,
//             height: rawData.height,
//             weight: rawData.weight,
//             image: rawData.sprites.front_default,
//              types: rawData.types.map(typeInfo => typeInfo.type.name),
//           };
//         }
        
//         return null;
//     }));

//     // 2. Limpiamos los nulos
//     const listaFiltrada = resultados.filter(p => p !== null);

//     // 3. ¡ESTA ES LA LÍNEA QUE TE FALTA! Enviar la respuesta al cliente
//     return res.status(200).json({
//       cantidad: listaFiltrada.length,
//       pokemones: listaFiltrada
//     });

//   } catch (error) {
//     console.error("Error en el catálogo:", error);
//     return res.status(500).json({ mensaje: "Error al consultar la PokeAPI" });
//   }
// });

//api de inicio de sesión(Asael)
app.post("/login", async (req, res) => {
  const { correo, contrasena } = req.body;

  try {
    const respuestaBD = await pool.query(
      "SELECT * FROM clientes WHERE correo = $1",
      [correo],
    );

    if (respuestaBD.rows.length === 0) {
      return res.status(401).json({ mensaje: "Usuario no encontrado" });
    }

    const usuarioBD = respuestaBD.rows[0];

    // Verificación de contraseña (recuerda usar bcrypt en el futuro)
    if (contrasena !== usuarioBD.contrasena) {
      return res.status(401).json({ mensaje: "Contraseña incorrecta" });
    }

    // GENERACIÓN DEL TOKEN
    const payload = {
      idUsuario: usuarioBD.id_cliente,
      rol: usuarioBD.rol,
      nombre: usuarioBD.nombre,
    };

    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "2h" });

    return res.json({
      mensaje: "Login exitoso",
      token: token,
    });
  } catch (error) {
    console.error("Error al consultar la base de datos:", error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});

app.post("/register", async (req, res) => {
  const { nombre, correo, contrasena } = req.body;
  
  try {
    // Verificar si el usuario ya existe
    const existeUsuario = await pool.query(
      "SELECT * FROM clientes WHERE correo = $1",
      [correo]
    );

    if (existeUsuario.rows.length > 0) {
      return res.status(400).json({ mensaje: "El usuario ya existe" });
    }

    // Crear el nuevo usuario
    const nuevoUsuario = await pool.query(
      "INSERT INTO clientes (nombre, correo, contrasena) VALUES ($1, $2, $3) RETURNING *",
      [nombre, correo, contrasena]
    );

    return res.status(201).json({
      mensaje: "Usuario registrado exitosamente",
      usuario: nuevoUsuario.rows[0],
    });
  } catch (error) {
    console.error("Error al registrar el usuario:", error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});
