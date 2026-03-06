import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { url } from "../../../config/URL";

function EditarAsignacion() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [usuarios, setUsuarios] = useState([]);
    const [bases, setBases] = useState([]);

    const [idUsuario, setIdUsuario] = useState("");
    const [idBase, setIdBase] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            document.body.classList.add("dark");
        }
    }, []);

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const [resAsignacion, resUsuarios, resBases] =
                    await Promise.all([
                        fetch(`${url}/asignacion/${id}`),
                        fetch(`${url}/usuarios`),
                        fetch(`${url}/bases`),
                    ]);

                const asignacion = await resAsignacion.json();
                const usuariosData = await resUsuarios.json();
                const basesData = await resBases.json();

                setIdUsuario(String(asignacion.id_usuario));
                setIdBase(String(asignacion.id_base));
                setUsuarios(usuariosData);
                setBases(basesData);
            } catch {
                setError("Error cargando la asignación");
            } finally {
                setLoading(false);
            }
        };

        cargarDatos();
    }, [id]);

    const guardar = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            const response = await fetch(`${url}/asignacion/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id_usuario: idUsuario,
                    id_base: idBase,
                }),
            });

            if (response.ok) {
                navigate("/asignaciones");
            } else {
                setError("Error al actualizar la asignación");
            }
        } catch {
            setError("Error de conexión");
        }
    };

    return (
        <div style={estilos.contenedor}>
            <form onSubmit={guardar} style={estilos.card}>
                <h2 style={estilos.titulo}>Editar Asignación</h2>

                {loading && <p style={estilos.cargando}>Cargando...</p>}
                {error && <div style={estilos.errorBox}>{error}</div>}

                {!loading && (
                    <>
                        <label style={estilos.label}>Usuario</label>
                        <select
                            value={idUsuario}
                            onChange={(e) => setIdUsuario(e.target.value)}
                            style={estilos.input}
                            required
                        >
                            <option value="">Seleccione un usuario</option>
                            {usuarios.map((u) => (
                                <option
                                    key={u.id_usuario}
                                    value={u.id_usuario}
                                >
                                    {u.nombre}
                                </option>
                            ))}
                        </select>

                        <label style={estilos.label}>Base de Datos</label>
                        <select
                            value={idBase}
                            onChange={(e) => setIdBase(e.target.value)}
                            style={estilos.input}
                            required
                        >
                            <option value="">Seleccione una base</option>
                            {bases.map((b) => (
                                <option key={b.id_base} value={b.id_base}>
                                    {b.nombre}
                                </option>
                            ))}
                        </select>

                        <div style={estilos.botones}>
                            <button
                                type="submit"
                                style={estilos.botonGuardar}
                            >
                                Guardar cambios
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/asignaciones")
                                }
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

export default EditarAsignacion;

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
        maxWidth: "450px",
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
        fontSize: "0.95rem",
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
