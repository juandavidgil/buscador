import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { url } from "../../../config/URL";

function EditarBase() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [motor, setMotor] = useState("");
    const [host, setHost] = useState("");
    const [puerto, setPuerto] = useState("");
    const [nombreBd, setNombreBd] = useState("");
    const [usuarioBd, setUsuarioBd] = useState("");
    const [passwordBd, setPasswordBd] = useState("");
    const [extra, setExtra] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`${url}/base/${id}`)
            .then(res => res.json())
            .then(data => {
                setNombre(data.nombre);
                setMotor(data.motor);
                setHost(data.host);
                setPuerto(data.puerto);
                setNombreBd(data.nombre_bd);
                setUsuarioBd(data.usuario_bd || "");
                setPasswordBd(data.password_bd || "");
                setExtra(data.extra || "");
                setLoading(false);
            })
            .catch(() => {
                setError("Error cargando la base de datos");
                setLoading(false);
            });
    }, [id]);

    const guardar = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            const response = await fetch(`${url}/base/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre,
                    motor,
                    host,
                    puerto,
                    nombre_bd: nombreBd,
                    usuario_bd: usuarioBd,
                    password_bd: passwordBd,
                    extra
                }),
            });

            if (response.ok) {
                navigate("/administradorBases");
            } else {
                setError("Error al actualizar la base de datos");
            }
        } catch {
            setError("Error de conexión con el servidor");
        }
    };

    return (
        <div style={estilos.contenedor}>
            <form onSubmit={guardar} style={estilos.card}>
                <h2 style={estilos.titulo}>Editar Base de Datos</h2>

                {loading && <p style={estilos.cargando}>Cargando datos...</p>}
                {error && <div style={estilos.errorBox}>{error}</div>}

                {!loading && (
                    <>
                        <label style={estilos.label}>Nombre</label>
                        <input
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            style={estilos.input}
                            required
                        />

                        <label style={estilos.label}>Motor</label>
                        <select
                            value={motor}
                            onChange={(e) => setMotor(e.target.value)}
                            style={estilos.input}
                            required
                        >
                            <option value="">Seleccione un motor</option>
                            <option value="postgres">PostgreSQL</option>
                            <option value="mysql">MySQL / MariaDB</option>
                            <option value="sqlserver">SQL Server</option>
                            <option value="sqlite">SQLite</option>
                        </select>

                        <label style={estilos.label}>Host</label>
                        <input
                            value={host}
                            onChange={(e) => setHost(e.target.value)}
                            style={estilos.input}
                        />

                        <label style={estilos.label}>Puerto</label>
                        <input
                            value={puerto}
                            onChange={(e) => setPuerto(e.target.value)}
                            style={estilos.input}
                        />

                        <label style={estilos.label}>Nombre Base de Datos</label>
                        <input
                            value={nombreBd}
                            onChange={(e) => setNombreBd(e.target.value)}
                            style={estilos.input}
                        />

                        <label style={estilos.label}>Usuario BD</label>
                        <input
                            value={usuarioBd}
                            onChange={(e) => setUsuarioBd(e.target.value)}
                            style={estilos.input}
                        />

                        <label style={estilos.label}>Password BD</label>
                        <input
                            type="text"
                            value={passwordBd}
                            onChange={(e) => setPasswordBd(e.target.value)}
                            style={estilos.input}
                        />

                        <label style={estilos.label}>Extra</label>
                        <input
                            value={extra}
                            onChange={(e) => setExtra(e.target.value)}
                            style={estilos.input}
                        />

                        <div style={estilos.botones}>
                            <button type="submit" style={estilos.botonGuardar}>
                                Guardar cambios
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/administradorBases")}
                                style={estilos.botonCancelar}
                            >
                                Cancelar
                            </button>
                        </div>
                    </>
                )}
            </form>
        </div>
    );
}

export default EditarBase;

const estilos = {
    contenedor: {
        minHeight: "100vh",
        width: "100%",
        background: "var(--bg-gradient)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
    },

    card: {
        width: "100%",
        maxWidth: "420px",
        background: "var(--card-bg)",
        padding: "35px 30px",
        borderRadius: "14px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
        display: "flex",
        flexDirection: "column",
        animation: "fadeIn 0.4s ease",
    },

    titulo: {
        textAlign: "center",
        marginBottom: "20px",
        fontSize: "1.7rem",
        color: "var(--text-primary)",
        fontWeight: "bold",
    },

    label: {
        marginTop: "10px",
        fontWeight: "600",
        fontSize: "0.9rem",
        color: "var(--text-secondary)",
    },

    input: {
        marginTop: "5px",
        padding: "12px",
        fontSize: "1rem",
        borderRadius: "8px",
        border: "1px solid var(--input-border)",
        background: "var(--input-bg)",
        color: "var(--text-primary)",
        outline: "none",
    },

    select: {
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid var(--input-border)",
        background: "var(--input-bg)",
        color: "var(--text-primary)",
        fontSize: "1rem",
    },

    botones: {
        display: "flex",
        gap: "10px",
        marginTop: "25px",
    },

    botonGuardar: {
        flex: 1,
        padding: "12px",
        fontSize: "1rem",
        background: "var(--primary)",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    botonCancelar: {
        flex: 1,
        padding: "12px",
        fontSize: "1rem",
        background: "var(--secondary)",
        color: "var(--text-primary)",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    cargando: {
        textAlign: "center",
        color: "var(--text-muted)",
    },

    errorBox: {
        background: "var(--error-bg)",
        color: "var(--error-text)",
        padding: "12px",
        borderRadius: "8px",
        fontWeight: "600",
        marginBottom: "10px",
        textAlign: "center",
    },

    mensajeError: {
        color: "var(--danger)",
        fontSize: "0.85rem",
        marginTop: "4px",
        fontWeight: "600",
    },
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
