import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { url } from "../../config/URL";

function CambiarContraseña() {
    const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');
    const navigate = useNavigate();
    const [contraseña, setContraseña] = useState("");
    const [contraseñaNueva, setContraseñaNueva] = useState("");
    const [confirmarContraseña, setConfirmarContraseña] = useState("");

    const [errores, setErrores] = useState({
        contraseña: '',
        contraseñaNueva: '',
        confirmarContraseña: '',
    });

    const validarContraseña = (password) => {
        const regex =
            /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&._\-])[A-Za-z\d@$!%*#?&._\-]{8,}$/;
        return regex.test(password);
    };

    const [modal, setModal] = useState({
        visible: false,
        mensaje: "",
        tipo: "error",
        animacion: ""
    });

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

    useEffect(() => {
        if (!usuario?.id_usuario) {
            alert("No hay usuario autenticado");
            navigate('/');
        }

        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark');
        }
    }, []);

    const actualizar = async (e) => {
        e.preventDefault();
        let nuevosErrores = { contraseña: '', contraseñaNueva: '', confirmarContraseña: '' };
        let hayErrores = false;

        if (!contraseña.trim()) {
            nuevosErrores.contraseña = 'Este campo es obligatorio.';
            hayErrores = true;
        }

        if (!contraseñaNueva.trim()) {
            nuevosErrores.contraseñaNueva = 'Este campo es obligatorio.';
            hayErrores = true;
        } else if (!validarContraseña(contraseñaNueva)) {
            nuevosErrores.contraseñaNueva =
                'Debe tener mínimo 8 caracteres, mayúscula, minúscula, número y caracter especial.';
            hayErrores = true;
        }

        if (!confirmarContraseña.trim()) {
            nuevosErrores.confirmarContraseña = 'Este campo es obligatorio.';
            hayErrores = true;
        }

        if (contraseñaNueva && confirmarContraseña && contraseñaNueva !== confirmarContraseña) {
            nuevosErrores.contraseñaNueva = 'Las contraseñas no coinciden.';
            nuevosErrores.confirmarContraseña = 'Las contraseñas no coinciden.';
            hayErrores = true;
        }

        if (hayErrores) {
            setErrores(nuevosErrores);
            return;
        }

        try {
            const response = await fetch(`${url}/cambiarContrasena/${usuario.id_usuario}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    actual: contraseña,
                    nueva: contraseñaNueva
                }),
            });

            const data = await response.json();

            if (response.ok) {
                mostrarModal("Contraseña actualizada correctamente", "success");
                setTimeout(() => navigate('/'), 1600);
            } else {
                setErrores(prev => ({
                    ...prev,
                    contraseña: 'Contraseña incorrecta.'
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
                <h2 style={estilos.titulo}>Cambiar contraseña</h2>

                <p style={estilos.descripcion}>
                    Ingresa tu contraseña actual y define una nueva contraseña segura.
                </p>

                <form onSubmit={actualizar} style={{ display: "flex", flexDirection: "column" }}>
                    <label style={estilos.label}>Contraseña actual</label>
                    <input
                        type="password"
                        placeholder="********"
                        value={contraseña}
                        onChange={(e) => setContraseña(e.target.value)}
                        style={estilos.input}
                    />
                    {errores.contraseña && <p style={estilos.mensajeError}>{errores.contraseña}</p>}

                    <label style={estilos.label}>Nueva contraseña</label>
                    <input
                        type="password"
                        placeholder="********"
                        value={contraseñaNueva}
                        onChange={(e) => setContraseñaNueva(e.target.value)}
                        style={estilos.input}
                    />
                    {errores.contraseñaNueva && (
                        <p style={estilos.mensajeError}>{errores.contraseñaNueva}</p>
                    )}

                    <label style={estilos.label}>Confirmar nueva contraseña</label>
                    <input
                        type="password"
                        placeholder="********"
                        value={confirmarContraseña}
                        onChange={(e) => setConfirmarContraseña(e.target.value)}
                        style={estilos.input}
                    />
                    {errores.confirmarContraseña && (
                        <p style={estilos.mensajeError}>{errores.confirmarContraseña}</p>
                    )}

                    <button type="submit" style={estilos.botonPrincipal}>
                        Actualizar contraseña
                    </button>

                    <button
                        type="button"
                        style={estilos.botonSecundario}
                        onClick={() => navigate("/")}
                    >
                        Cancelar
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CambiarContraseña;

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
        maxWidth: "400px",
        background: "var(--card-bg)",
        padding: "35px 30px",
        borderRadius: "14px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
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
        marginTop: "12px",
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
