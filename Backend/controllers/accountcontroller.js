import { readData } from "../services/dataServices.js";

// Obtener todas las cuentas
export async function obtenerTodasLasCuentas(req, res) {
  try {
    const jsonData = await readData();
    res.json({
      count: jsonData.length,
      data: jsonData,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al leer las cuentas",
      message: error.message,
    });
  }
}

// Buscar cuenta por ID
export async function ObtenerCuentasPorId(req, res) {
  try {
    const { id } = req.params;
    const jsonData = await readData();
    const cuenta = jsonData.find((c) => c._id === id);

    if (!cuenta) {
      return res.status(404).json({
        finded: false,
        message: `No se encontró ningún elemento con id ${id}`,
      });
    }

    res.json({
      finded: true,
      account: cuenta,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al buscar la cuenta",
      message: error.message,
    });
  }
}

// Buscar cuentas por id, nombre del cliente, o genero
export async function obtenerCuentasPorParametros(req, res) {
  try {
    const { id, client, gender } = req.query;
    const jsonData = await readData();

    let resultados = jsonData;

    if (id) {
      resultados = resultados.filter((c) => c._id === id);
    }

    if (client) {
      const termino = client.toLowerCase();
      resultados = resultados.filter((c) =>
        c.client.toLowerCase().includes(termino)
      );
    }

    if (gender) {
      resultados = resultados.filter(
        (c) => c.gender.toLowerCase() === gender.toLowerCase()
      );
    }

    if (resultados.length === 0) {
      res.json({
        finded: false,
      });
    } else if (resultados.length === 1) {
      res.json({
        finded: true,
        account: resultados[0],
      });
    } else {
      res.json({
        finded: true,
        data: resultados,
      });
    }
  } catch (error) {
    res.status(500).json({
      error: "Error en la búsqueda",
      message: error.message,
    });
  }
}

// Obtener balance total de cuentas activas
export async function ObtenerCuentasBalance(req, res) {
  try {
    const jsonData = await readData();
    // Filtrar cuentas activas
    const cuentasActivas = jsonData.filter((c) => c.isActive === true);

    if (cuentasActivas.length === 0) {
      res.json({
        status: false,
        accountBalance: "$0",
      });
    } else {
      // Calcular suma total de balances
      const totalBalance = cuentasActivas.reduce((sum, cuenta) => {
        // Convertir balance de string a numero
        const balanceNum = parseInt(cuenta.balance.replace("$", "")) || 0;
        return sum + balanceNum;
      }, 0);

      res.json({
        status: true,
        accountBalance: `$${totalBalance}`,
      });
    }
  } catch (error) {
    res.status(500).json({
      error: "Error al calcular el balance",
      message: error.message,
    });
  }
}
