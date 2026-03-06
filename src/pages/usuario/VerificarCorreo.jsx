import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { url } from "../../config/URL";

function VerificarCorreo() {
    const navigate = useNavigate();
    const [correo, setCorreo] = useState("");

    const [errores, setErrores] = useState({
        correo: '',
        contraseña: '',
    });

    const validarCorreo = (correo) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(correo);
    };

    const [modal, setModal] = useState({
        visible: false,
        mensaje: "",
        tipo: "error",
        animacion: ""
    });

    useEffect(() => {
        localStorage.clear();
        setCorreo('');

        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark');
        }
    }, []);

    const mostrarModal = (mensaje, tipo) => {
        setModal({
            visible: true,
            mensaje,
            tipo,
            animacion: tipo === "error" ? "shake" : "fadeIn"
        });

        setTimeout(() => {
            setModal(prev => ({ ...prev, animacion: "fadeOut" }));
        }, 900);

        setTimeout(() => {
            setModal({ visible: false, mensaje: "", tipo: "error", animacion: "" });
        }, 1200);
    };

    const VerificarCorreoSubmit = async (e) => {
        e.preventDefault();
        let nuevosErrores = { correo: '', contraseña: '' };
        let hayErrores = false;

        if (!correo.trim()) {
            nuevosErrores.correo = 'Este campo es obligatorio.';
            hayErrores = true;
        } else if (!validarCorreo(correo)) {
            nuevosErrores.correo =
                'Ingresa un correo valido ejemplo: usuario@datatools.com.co.';
            hayErrores = true;
        }

        if (hayErrores) {
            setErrores(nuevosErrores);
            return;
        }

        try {
            const response = await fetch(`${url}/verificarCorreo`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ correo }),
            });

            const data = await response.json();

            if (response.ok) {
                mostrarModal(`Cambio de contraseña para ${data.usuario.nombre}`, "success");

                setTimeout(() => {
                    localStorage.setItem('usuario', JSON.stringify(data.usuario));
                    navigate('/cambiarContraseña');
                }, 1200);
            } else {
                setErrores(prev => ({
                    ...prev,
                    correo: 'Correo no registrado.'
                }));
            }
        } catch (error) {
            mostrarModal("Error al conectar con el servidor", "error");
        }
    };

    return (
        <div style={estilos.contenedor}>
            {modal.visible && (
                <div style={estilos.modalFondo}>
                    <div
                        style={{
                            ...estilos.modal,
                            ...(modal.tipo === "error" ? estilos.modalError : estilos.modalSuccess),
                            ...(modal.animacion === "shake" ? estilos.shake : {}),
                            ...(modal.animacion === "fadeIn" ? estilos.fadeIn : {}),
                            ...(modal.animacion === "fadeOut" ? estilos.fadeOut : {}),
                        }}
                    >
                        <p style={estilos.modalTexto}>{modal.mensaje}</p>
                    </div>
                </div>
            )}

            <div style={estilos.card}>
                <h2 style={estilos.titulo}>Verificar correo</h2>

                <p style={estilos.descripcion}>
                    Ingresa tu correo electrónico para continuar con el cambio de contraseña.
                </p>

                <label style={estilos.label}>Correo electrónico</label>
                <input
                    type="email"
                    placeholder="usuario@datatools.com.co"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    style={estilos.input}
                />
                {errores.correo && <p style={estilos.mensajeError}>{errores.correo}</p>}

                <button
                    style={estilos.botonPrincipal}
                    onClick={VerificarCorreoSubmit}
                >
                    Verificar
                </button>

                <button
                    style={estilos.botonSecundario}
                    onClick={() => navigate("/")}
                >
                    Volver al inicio
                </button>
            </div>
        </div>
    );
}

export default VerificarCorreo;

/* =========================
   ESTILOS CON DARK MODE
========================= */

const estilos = {
    contenedor: {
        height: "100vh",
        width: "100%",
        background: "var(--bg-gradient)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
    },

    card: {
        width: "100%",
        maxWidth: "380px",
        background: "var(--card-bg)",
        padding: "35px 30px",
        borderRadius: "14px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
    },

    titulo: {
        textAlign: "center",
        marginBottom: "10px",
        fontSize: "1.7rem",
        color: "var(--text-primary)",
        fontWeight: "bold",
    },

    descripcion: {
        textAlign: "center",
        fontSize: "0.9rem",
        color: "var(--text-secondary)",
        marginBottom: "20px",
    },

    label: {
        marginTop: "10px",
        fontWeight: "600",
        fontSize: "0.9rem",
        color: "var(--text-primary)",
    },

    input: {
        marginTop: "5px",
        padding: "12px",
        fontSize: "1rem",
        borderRadius: "8px",
        border: "1px solid var(--input-border)",
        background: "var(--input-bg)",
        color: "var(--input-text)",
        outline: "none",
    },

    botonPrincipal: {
        marginTop: "25px",
        padding: "12px",
        fontSize: "1rem",
        background: "var(--primary)",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    botonSecundario: {
        marginTop: "10px",
        padding: "10px",
        fontSize: "0.9rem",
        background: "transparent",
        color: "var(--primary)",
        border: "none",
        cursor: "pointer",
        fontWeight: "600",
    },

    modalFondo: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
    },

    modal: {
        minWidth: "260px",
        maxWidth: "90%",
        padding: "20px 25px",
        borderRadius: "12px",
        textAlign: "center",
        fontSize: "1.1rem",
        color: "#fff",
        transition: "all 0.4s ease",
    },

    modalError: { background: "#d63031" },
    modalSuccess: { background: "#2ecc71" },

    modalTexto: {
        margin: 0,
        fontWeight: "600",
    },

    shake: { animation: "shake 0.4s" },
    fadeIn: { animation: "fadeIn 0.4s forwards" },
    fadeOut: { animation: "fadeOut 0.4s forwards" },

    mensajeError: {
        marginTop: "4px",
        fontSize: "0.8rem",
        color: "#ef4444",
        fontWeight: "600",
    },
};

/* =========================
   VARIABLES GLOBALES
========================= */

const style = document.createElement("style");
style.innerHTML = `
:root {
  --bg-gradient: linear-gradient(135deg, #e5e7eb, #c7d2fe);
  --card-bg: #ffffff;
  --text-primary: #111827;
  --text-secondary: #4b5563;
  --input-bg: #ffffff;
  --input-text: #111827;
  --input-border: #d1d5db;
  --primary: #4a60f0;
}

.dark {
  --bg-gradient: linear-gradient(135deg, #020617, #0f172a);
  --card-bg: #020617;
  --text-primary: #e5e7eb;
  --text-secondary: #9ca3af;
  --input-bg: #020617;
  --input-text: #f9fafb;
  --input-border: #334155;
}
`;
document.head.appendChild(style);
