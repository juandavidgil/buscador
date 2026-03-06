import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { url } from "../../../config/URL";

function AsignarBD() {
    const navigate = useNavigate();

    const [usuarios, setUsuarios] = useState([]);
    const [bases, setBases] = useState([]);

    const [usuarioSeleccionado, setUsuarioSeleccionado] = useState("");
    const [baseSeleccionada, setBaseSeleccionada] = useState("");

    const [modal, setModal] = useState({
        visible: false,
        mensaje: "",
        tipo: "error",
        animacion: "",
    });

    useEffect(() => {
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            document.body.classList.add("dark");
        }

        cargarUsuarios();
        cargarBases();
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

    const cargarUsuarios = async () => {
        try {
            const response = await fetch(`${url}/usuarios`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Error al obtener usuarios");
            }

            setUsuarios(data);
        } catch (err) {
            mostrarModal(err.message, "error");
        }
    };

    const cargarBases = async () => {
        try {
            const response = await fetch(`${url}/bases`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Error al obtener bases");
            }

            setBases(data);
        } catch (err) {
            mostrarModal(err.message, "error");
        }
    };

    const asignar = async (e) => {
        e.preventDefault();

        if (!usuarioSeleccionado || !baseSeleccionada) {
            mostrarModal("Debe seleccionar usuario y base de datos", "error");
            return;
        }

        try {
            const response = await fetch(`${url}/asignarBD`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id_usuario: usuarioSeleccionado,
                    id_base: baseSeleccionada,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                mostrarModal("Base asignada correctamente", "success");
                setTimeout(() => navigate("/asignaciones"), 1200);
            } else {
                mostrarModal(data.mensaje || "Error al asignar", "error");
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

            <form style={styles.form} onSubmit={asignar}>
                <h2 style={styles.title}>Asignar Base de Datos</h2>

                <label style={styles.label}>Usuario</label>
                <select
                    style={styles.select}
                    value={usuarioSeleccionado}
                    onChange={(e) => setUsuarioSeleccionado(e.target.value)}
                >
                    <option value="">Seleccione un usuario</option>
                    {usuarios.map((u) => (
                        <option key={u.id_usuario} value={u.id_usuario}>
                            {u.nombre} ({u.correo})
                        </option>
                    ))}
                </select>

                <label style={styles.label}>Base de datos</label>
                <select
                    style={styles.select}
                    value={baseSeleccionada}
                    onChange={(e) => setBaseSeleccionada(e.target.value)}
                >
                    <option value="">Seleccione una base</option>
                    {bases.map((b) => (
                        <option key={b.id_base} value={b.id_base}>
                            {b.nombre} ({b.motor})
                        </option>
                    ))}
                </select>

                <button type="submit" style={styles.button}>
                    Asignar
                </button>

                <button
                    type="button"
                    style={styles.botonSecundario}
                    onClick={() => navigate("/asignaciones")}
                >
                    Cancelar
                </button>
            </form>
        </div>
    );
}

export default AsignarBD;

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
