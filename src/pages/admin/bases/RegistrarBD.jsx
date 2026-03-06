import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { url } from "../../../config/URL";

function RegistrarBD() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [motor, setMotor] = useState("");

  const [host, setHost] = useState("");
  const [port, setPort] = useState("");
  const [database, setDatabase] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [extra, setExtra] = useState({});

  const [conexionOk, setConexionOk] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      document.body.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    setConexionOk(false);
  }, [nombre, motor, host, port, database, username, password, extra]);

  const [modal, setModal] = useState({
    visible: false,
    mensaje: "",
    tipo: "error",
    animacion: "",
  });

  useEffect(() => {
    setNombre("");
    setMotor("");
    setHost("");
    setPort("");
    setDatabase("");
    setUsername("");
    setPassword("");
    setExtra({});
  }, []);

  const mostrarModal = (mensaje, tipo) => {
    setModal({
      visible: true,
      mensaje,
      tipo,
      animacion: tipo === "error" ? "shake" : "fadeIn",
    });

    setTimeout(() => {
      setModal((prev) => ({ ...prev, animacion: "fadeOut" }));
    }, 900);

    setTimeout(() => {
      setModal({
        visible: false,
        mensaje: "",
        tipo: "error",
        animacion: "",
      });
    }, 1200);
  };

  const ProbarConexion = async () => {
    try {
      const response = await fetch(`${url}/probarConexion`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          motor,
          host,
          port,
          database,
          username,
          password,
          extra,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setConexionOk(true);
        mostrarModal(data.mensaje || "Conexión exitosa", "success");
      } else {
        mostrarModal(data.mensaje || "No se pudo conectar", "error");
      }
    } catch {
      setConexionOk(false);
      mostrarModal("Error al conectar con el servidor", "error");
    }
  };

  const RegistrarBase = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${url}/registrarBD`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          motor,
          host,
          port,
          database,
          username,
          password,
          extra,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        mostrarModal("Registro exitoso", "success");
        setTimeout(() => navigate("/administradorBases"), 1200);
      } else {
        mostrarModal(data.mensaje || "Error al registrar", "error");
      }
    } catch {
      mostrarModal("Error al conectar con el servidor", "error");
    }
  };

  return (
    <div style={styles.container}>
      {modal.visible && (
        <div style={styles.modalFondo}>
          <div
            style={{
              ...styles.modal,
              ...(modal.tipo === "error"
                ? styles.modalError
                : styles.modalSuccess),
              ...(modal.animacion === "shake" ? styles.shake : {}),
              ...(modal.animacion === "fadeIn" ? styles.fadeIn : {}),
              ...(modal.animacion === "fadeOut" ? styles.fadeOut : {}),
            }}
          >
            <p style={styles.modalTexto}>{modal.mensaje}</p>
          </div>
        </div>
      )}

      <form style={styles.form} onSubmit={RegistrarBase}>
        <h2 style={styles.title}>Registrar Base de Datos</h2>

        <label style={styles.label}>Nombre</label>
        <input
          style={styles.input}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <label style={styles.label}>Motor</label>
        <select
          style={styles.select}
          value={motor}
          onChange={(e) => setMotor(e.target.value)}
          required
        >
          <option value="">Seleccione un motor</option>
          <option value="sqlserver">SQL Server</option>
          <option value="informix">IBM Informix</option>
        </select>

        {motor === "informix" && (
          <>
            <label style={styles.label}>Servidor Informix (sqlhosts)</label>
            <input
              style={styles.input}
              placeholder="informix_server"
              onChange={(e) =>
                setExtra({ ...extra, server: e.target.value })
              }
              required
            />
          </>
        )}

        {motor && motor !== "sqlite" && (
          <>
            <label style={styles.label}>Host</label>
            <input
              style={styles.input}
              value={host}
              onChange={(e) => setHost(e.target.value)}
              required
            />

            {motor !== "sqlserver" && (
              <>
                <label style={styles.label}>Puerto</label>
                <input
                  style={styles.input}
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                />
              </>
            )}

            <label style={styles.label}>Base de datos</label>
            <input
              style={styles.input}
              value={database}
              onChange={(e) => setDatabase(e.target.value)}
              required
            />

            <label style={styles.label}>Usuario</label>
            <input
              style={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label style={styles.label}>Contraseña</label>
            <input
              style={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </>
        )}

        <button type="button" style={styles.button} onClick={ProbarConexion}>
          Probar conexión
        </button>

        <button
          type="submit"
          style={{
            ...styles.button,
            opacity: conexionOk ? 1 : 0.6,
            cursor: conexionOk ? "pointer" : "not-allowed",
          }}
          disabled={!conexionOk}
        >
          Registrar
        </button>

        <button
          type="button"
          style={styles.botonSecundario}
          onClick={() => navigate("/administradorBases")}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}

export default RegistrarBD;

/* ================== ESTILOS ================== */

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "var(--bg-gradient)",
    padding: "20px",
  },

  form: {
    background: "var(--card-bg)",
    padding: "30px",
    borderRadius: "14px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  title: {
    textAlign: "center",
    color: "var(--text-primary)",
  },

  label: {
    fontWeight: "600",
    color: "var(--text-secondary)",
    fontSize: "0.9rem",
  },

  input: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid var(--input-border)",
    fontSize: "1rem",
    outline: "none",
    background: "var(--input-bg)",
    color: "var(--text-primary)",
  },

  select: {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid var(--input-border)",
    fontSize: "1rem",
    backgroundColor: "var(--input-bg)",
    color: "var(--text-primary)",
    cursor: "pointer",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 12px center",
    backgroundSize: "14px",
  },

  button: {
    marginTop: "15px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "var(--primary)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  botonSecundario: {
    background: "transparent",
    border: "none",
    color: "var(--primary)",
    fontWeight: "600",
    cursor: "pointer",
  },

  modalFondo: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  modal: {
    padding: "20px",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "1.1rem",
    textAlign: "center",
  },

  modalError: { background: "var(--error)" },
  modalSuccess: { background: "var(--success)" },

  modalTexto: { margin: 0, fontWeight: "600" },

  shake: { animation: "shake 0.4s" },
  fadeIn: { animation: "fadeIn 0.4s forwards" },
  fadeOut: { animation: "fadeOut 0.4s forwards" },
};

/* ================== ANIMACIONES ================== */

const style = document.createElement("style");
style.innerHTML = `
@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  50% { transform: translateX(6px); }
  75% { transform: translateX(-6px); }
  100% { transform: translateX(0); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes fadeOut {
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: scale(0.9); }
}
`;
document.head.appendChild(style);
