import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTrashCan } from "react-icons/fa6";
import { FaPencilAlt } from "react-icons/fa";
import { url } from "../../../config/URL";

function AdministradorBases() {
    const navigate = useNavigate();

    const [bases, setBases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [modalConfirm, setModalConfirm] = useState({
        visible: false,
        id_base: null,
    });

    useEffect(() => {
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            document.body.classList.add("dark");
        }
    }, []);

    const irRegistrarBD = () => navigate("/registrarBD");

    useEffect(() => {
        const fetchBases = async () => {
            try {
                const response = await fetch(`${url}/bases`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Error al obtener bases de datos");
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

    const EliminarBases = (id_base) => {
        setModalConfirm({ visible: true, id_base });
    };

    const confirmarEliminacion = async () => {
        try {
            const response = await fetch(`${url}/eliminarBase`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id_base: modalConfirm.id_base }),
            });

            if (!response.ok) return;

            setBases((prev) =>
                prev.filter((b) => b.id_base !== modalConfirm.id_base)
            );
        } catch (error) {
            console.error("Error al eliminar:", error);
        } finally {
            setModalConfirm({ visible: false, id_base: null });
        }
    };

    return (
        <div style={estilos.fondo}>
            <div style={estilos.card}>
                <div style={estilos.header}>
                    <h2 style={estilos.titulo}>Bases de datos</h2>

                    <div style={estilos.acciones}>
                        <button
                            style={estilos.botonSecundario}
                            onClick={() => navigate("/administrador")}
                        >
                            Volver
                        </button>

                        <button
                            style={estilos.boton}
                            onClick={irRegistrarBD}
                        >
                            Registrar BD
                        </button>
                    </div>
                </div>

                {loading && <p style={estilos.texto}>Cargando bases...</p>}
                {error && <div style={estilos.errorBox}>{error}</div>}

                {!loading && !error && (
                    <table style={estilos.tabla}>
                        <thead>
                            <tr>
                                <th style={estilos.th}>ID</th>
                                <th style={estilos.th}>Nombre</th>
                                <th style={estilos.th}>Motor</th>
                                <th style={estilos.th}>Host</th>
                                <th style={estilos.th}>Puerto</th>
                                <th style={estilos.th}>Nombre_bd</th>
                                <th style={estilos.th}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bases.length === 0 ? (
                                <tr>
                                    <td colSpan="7" style={estilos.vacio}>
                                        No hay bases de datos registradas
                                    </td>
                                </tr>
                            ) : (
                                bases.map((b) => (
                                    <tr key={b.id_base}>
                                        <td style={estilos.td}>{b.id_base}</td>
                                        <td style={estilos.td}>{b.nombre}</td>
                                        <td style={estilos.td}>{b.motor}</td>
                                        <td style={estilos.td}>{b.host}</td>
                                        <td style={estilos.td}>{b.puerto}</td>
                                        <td style={estilos.td}>{b.nombre_bd}</td>
                                        <td style={estilos.tdAcciones}>
                                            <button
                                                style={estilos.iconoTd}
                                                onClick={() => EliminarBases(b.id_base)}
                                            >
                                                <FaTrashCan style={estilos.iconoEliminar} />
                                            </button>

                                            <button
                                                style={estilos.iconoTd}
                                                onClick={() =>
                                                    navigate(`/editarBase/${b.id_base}`)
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
                        <h3 style={estilos.modalTitulo}>¿Eliminar base?</h3>
                        <p style={estilos.modalTexto}>
                            Esta acción no se puede deshacer.
                        </p>

                        <div style={estilos.modalBotones}>
                            <button
                                style={estilos.botonCancelar}
                                onClick={() =>
                                    setModalConfirm({ visible: false, id_base: null })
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

export default AdministradorBases;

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
        boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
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
        color: "var(--text-secondary)",
        textTransform: "uppercase",
        fontSize: "0.85rem",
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

    texto: {
        color: "var(--text-secondary)",
    },

    errorBox: {
        background: "#ffe5e5",
        color: "#c0392b",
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
        background: "rgba(0,0,0,0.55)",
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
        boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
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
        background: "var(--input-border)",
        cursor: "pointer",
        fontWeight: "600",
    },

    botonEliminar: {
        padding: "10px 18px",
        borderRadius: "8px",
        border: "none",
        background: "#d61d1d",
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

