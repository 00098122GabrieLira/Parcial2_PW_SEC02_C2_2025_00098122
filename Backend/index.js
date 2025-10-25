import express from "express";
import {
  obtenerTodasLasCuentas,
  ObtenerCuentasPorId,
  obtenerCuentasPorParametros,
  ObtenerCuentasBalance,
} from "./controllers/accountcontroller.js";

const app = express();
const PORT = process.env.PORT || 3130;

app.use(express.json());

// Mosrtar todas las cuentas
app.get("/cuentas", obtenerTodasLasCuentas);

// Buscar cuentas por id
app.get("/cuenta/:id", ObtenerCuentasPorId);

// Buscar cuentas por id, nombre del cliente, o genero
app.get("/cuentasPorParametros", obtenerCuentasPorParametros);

// Obtener el valor total del balance de todas las cuentas activas
app.get("/cuentasBalance", ObtenerCuentasBalance);

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});
