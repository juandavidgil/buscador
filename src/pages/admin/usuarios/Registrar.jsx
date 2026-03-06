import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { url } from "../../../config/URL";

function Registrar() {
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [seleccion, setSeleccion] = useState("0");

    const [errores, setErrores] = useState({
        nombre: "",
        correo: "",
        contraseña: "",
    });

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
    }, []);

    const validarCorreo = (correo) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

    const validarContraseña = (password) =>
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&._\-])[A-Za-z\d@$!%*#?&._\-]{8,}$/.test(password);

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

    const opciones = [
        { value: "0", label: "Usuario" },
        { value: "1", label: "Administrador" },
    ];

    const RegistrarUsuario = async (e) => {
        e.preventDefault();

        let nuevosErrores = {};
        let hayErrores = false;

        if (!nombre.trim()) {
            nuevosErrores.nombre = "Este campo es obligatorio.";
            hayErrores = true;
        }

        if (!correo.trim()) {
            nuevosErrores.correo = "Este campo es obligatorio.";
            hayErrores = true;
        } else if (!validarCorreo(correo)) {
            nuevosErrores.correo =
                "Ingresa un correo válido ejemplo: usuario@datatools.com.co.";
            hayErrores = true;
        }

        if (!contraseña.trim()) {
            nuevosErrores.contraseña = "Este campo es obligatorio.";
            hayErrores = true;
        } else if (!validarContraseña(contraseña)) {
            nuevosErrores.contraseña =
                "La contraseña debe cumplir todos los requisitos.";
            hayErrores = true;
        }

        if (hayErrores) {
            setErrores(nuevosErrores);
            return;
        }

        try {
            const response = await fetch(`${url}/registrar`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre,
                    correo,
                    contraseña,
                    seleccion: Number(seleccion),
                }),
            });

            const data = await response.json();

            if (response.ok) {
                mostrarModal("Registro exitoso", "success");
                setTimeout(() => navigate("/administrador"), 1200);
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

            <form style={styles.form} onSubmit={RegistrarUsuario}>
                <h2 style={styles.title}>Registrar Usuario</h2>

                <label style={styles.label}>Nombre</label>
                <input
                    style={styles.input}
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />
                {errores.nombre && <p style={styles.mensajeError}>{errores.nombre}</p>}

                <label style={styles.label}>Correo electrónico</label>
                <input
                    style={styles.input}
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                />
                {errores.correo && <p style={styles.mensajeError}>{errores.correo}</p>}

                <label style={styles.label}>Contraseña</label>
                <input
                    style={styles.input}
                    type="password"
                    value={contraseña}
                    onChange={(e) => setContraseña(e.target.value)}
                />
                {errores.contraseña && (
                    <p style={styles.mensajeError}>{errores.contraseña}</p>
                )}

                <label style={styles.label}>Asignar rol</label>
                <select
                    value={seleccion}
                    onChange={(e) => setSeleccion(e.target.value)}
                    style={styles.select}
                >
                    {opciones.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>

                <button type="submit" style={styles.button}>
                    Registrar
                </button>

                <button
                    type="button"
                    style={styles.botonSecundario}
                    onClick={() => navigate("/administrador")}
                >
                    Cancelar
                </button>
            </form>
        </div>
    );
}

export default Registrar;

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
        background: "var(--input-bg)",
        color: "var(--text-primary)",
        fontSize: "1rem",
        outline: "none",
    },

    select: {
        padding: "10px 12px",
        borderRadius: "8px",
        border: "1px solid var(--input-border)",
        background: "var(--input-bg)",
        color: "var(--text-primary)",
        fontSize: "1rem",
        cursor: "pointer",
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

    modalError: { background: "#ef4444" },
    modalSuccess: { background: "#22c55e" },

    modalTexto: { margin: 0, fontWeight: "600" },

    mensajeError: {
        color: "#ef4444",
        fontSize: "0.85rem",
        marginTop: "-6px",
        marginBottom: "4px",
        fontWeight: "600",
    },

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
