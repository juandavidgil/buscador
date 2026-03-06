import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrashCan } from "react-icons/fa6";
import { FaPencilAlt } from "react-icons/fa";
import { url } from "../../../config/URL";

function Asignaciones() {
    const navigate = useNavigate();

    const [bases, setBases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [modalConfirm, setModalConfirm] = useState({
        visible: false,
        id_permiso: null,
    });

    const irAsignarBD = () => navigate("/asignarBD");

    useEffect(() => {
        const fetchBases = async () => {
            try {
                const response = await fetch(`${url}/asignaciones`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Error al obtener asignaciones");
                }

                setBases(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBases();
    }, []);

    const EliminarPermisos = (id_permiso) => {
        setModalConfirm({
            visible: true,
            id_permiso,
        });
    };

    const confirmarEliminacion = async () => {
        try {
            const response = await fetch(`${url}/eliminarAsignacion`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id_permiso: modalConfirm.id_permiso,
                }),
            });

            if (!response.ok) return;

            setBases((prev) =>
                prev.filter((p) => p.id_permiso !== modalConfirm.id_permiso)
            );
        } catch (error) {
            console.error("Error al eliminar:", error);
        } finally {
            setModalConfirm({ visible: false, id_permiso: null });
        }
    };

    return (
        <div style={estilos.fondo}>
            <div style={estilos.card}>
                <div style={estilos.header}>
                    <h2 style={estilos.titulo}>Asignaciones</h2>

                    <div style={estilos.acciones}>
                        <button
                            style={estilos.botonSecundario}
                            onClick={() => navigate("/administrador")}
                        >
                            Volver
                        </button>

                        <button
                            style={estilos.boton}
                            onClick={irAsignarBD}
                        >
                            Asignar BD
                        </button>
                    </div>
                </div>

                {loading && <p style={estilos.texto}>Cargando permisos...</p>}
                {error && <div style={estilos.errorBox}>{error}</div>}

                {!loading && !error && (
                    <table style={estilos.tabla}>
                        <thead>
                            <tr>
                                <th style={estilos.th}>ID</th>
                                <th style={estilos.th}>Usuario</th>
                                <th style={estilos.th}>Base de Datos</th>
                                <th style={estilos.th}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bases.length === 0 ? (
                                <tr>
                                    <td colSpan="4" style={estilos.vacio}>
                                        No hay permisos registrados
                                    </td>
                                </tr>
                            ) : (
                                bases.map((p) => (
                                    <tr key={p.id_permiso}>
                                        <td style={estilos.td}>{p.id_permiso}</td>
                                        <td style={estilos.td}>{p.nombre_usuario}</td>
                                        <td style={estilos.td}>{p.nombre_base}</td>
                                        <td style={estilos.tdAcciones}>
                                            <button
                                                style={estilos.iconoTd}
                                                onClick={() => EliminarPermisos(p.id_permiso)}
                                            >
                                                <FaTrashCan style={estilos.iconoEliminar} />
                                            </button>

                                            <button
                                                style={estilos.iconoTd}
                                                onClick={() =>
                                                    navigate(`/editarAsignacion/${p.id_permiso}`)
                                                }
                                            >
                                                <FaPencilAlt style={estilos.iconoEditar} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {modalConfirm.visible && (
                <div style={estilos.modalFondo}>
                    <div style={estilos.modal}>
                        <h3 style={estilos.modalTitulo}>¿Eliminar permiso?</h3>

                        <p style={estilos.modalTexto}>
                            Esta acción no se puede deshacer.
                        </p>

                        <div style={estilos.modalBotones}>
                            <button
                                style={estilos.botonCancelar}
                                onClick={() =>
                                    setModalConfirm({ visible: false, id_permiso: null })
                                }
                            >
                                Cancelar
                            </button>

                            <button
                                style={estilos.botonEliminar}
                                onClick={confirmarEliminacion}
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Asignaciones;

const estilos = {
    fondo: {
        minHeight: "100vh",
        background: "var(--bg-gradient)",
        display: "flex",
        justifyContent: "center",
        padding: "40px 20px",
    },

    card: {
        width: "100%",
        maxWidth: "1100px",
        background: "var(--card-bg)",
        padding: "30px",
        borderRadius: "14px",
        boxShadow: "var(--card-shadow)",
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px",
        flexWrap: "wrap",
        gap: "12px",
    },

    acciones: {
        display: "flex",
        gap: "12px",
    },

    titulo: {
        fontSize: "1.8rem",
        fontWeight: "bold",
        color: "var(--text-primary)",
    },

    boton: {
        padding: "12px 18px",
        background: "var(--primary)",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "600",
    },

    botonSecundario: {
        background: "transparent",
        border: "none",
        color: "var(--primary)",
        cursor: "pointer",
        fontWeight: "600",
    },

    tabla: {
        width: "100%",
        borderCollapse: "collapse",
    },

    th: {
        padding: "14px",
        background: "var(--input-bg)",
        textAlign: "left",
        textTransform: "uppercase",
        fontSize: "0.85rem",
        color: "var(--text-secondary)",
    },

    td: {
        padding: "14px",
        borderBottom: "1px solid var(--input-border)",
        color: "var(--text-primary)",
    },

    tdAcciones: {
        display: "flex",
        gap: "10px",
    },

    vacio: {
        padding: "20px",
        textAlign: "center",
        color: "var(--text-secondary)",
        fontStyle: "italic",
    },

    texto: {
        color: "var(--text-secondary)",
    },

    errorBox: {
        background: "var(--error-bg)",
        color: "var(--error-text)",
        padding: "12px",
        borderRadius: "8px",
        fontWeight: "600",
    },

    iconoTd: {
        background: "transparent",
        border: "none",
        cursor: "pointer",
    },

    iconoEliminar: {
        fontSize: "1.3rem",
        color: "var(--danger)",
    },

    iconoEditar: {
        fontSize: "1.3rem",
        color: "var(--warning)",
    },

    modalFondo: {
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
    },

    modal: {
        background: "var(--card-bg)",
        padding: "30px",
        borderRadius: "14px",
        width: "100%",
        maxWidth: "380px",
        textAlign: "center",
        boxShadow: "var(--card-shadow)",
    },

    modalTitulo: {
        fontSize: "1.4rem",
        fontWeight: "700",
        marginBottom: "10px",
        color: "var(--text-primary)",
    },

    modalTexto: {
        fontSize: "0.95rem",
        color: "var(--text-secondary)",
        marginBottom: "25px",
    },

    modalBotones: {
        display: "flex",
        justifyContent: "center",
        gap: "12px",
    },

    botonCancelar: {
        padding: "10px 18px",
        borderRadius: "8px",
        border: "none",
        background: "var(--input-bg)",
        color: "var(--text-primary)",
        cursor: "pointer",
        fontWeight: "600",
    },

    botonEliminar: {
        padding: "10px 18px",
        borderRadius: "8px",
        border: "none",
        background: "var(--danger)",
        color: "#fff",
        cursor: "pointer",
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
