import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { url } from '../../config/URL';

function InicioSesion() {
    const navigate = useNavigate();
    const [correo, setCorreo] = useState('');
    const [contraseña, setContraseña] = useState('');

    const [errores, setErrores] = useState({
        correo: '',
        contraseña: '',
    });

    const validarCorreo = (correo) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(correo);
    };

    const irAdministrador = () => {
        navigate('/filtroAdministrador');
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
        setContraseña('');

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

    const Ingresar = async (e) => {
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

        if (!contraseña.trim()) {
            nuevosErrores.contraseña = 'Este campo es obligatorio.';
            hayErrores = true;
        }

        if (hayErrores) {
            setErrores(nuevosErrores);
            return;
        }

        try {
            const response = await fetch(`${url}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ correo, contraseña }),
            });

            const data = await response.json();

            if (response.ok) {
                mostrarModal("Inicio de sesión exitoso", "success");
                setTimeout(() => {
                    localStorage.setItem('usuario', JSON.stringify(data.usuario));
                    navigate('/buscador');
                }, 1200);
            } else {
                setErrores(prev => ({
                    ...prev,
                    contraseña: 'Contraseña incorrecta.'
                }));
            }
        } catch {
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
                <h2 style={estilos.titulo}>Iniciar Sesión</h2>

                <label style={estilos.label}>Correo electrónico</label>
                <input
                    type="email"
                    placeholder="Ingrese su correo electrónico"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    style={estilos.input}
                />
                {errores.correo && <p style={estilos.mensajeError}>{errores.correo}</p>}

                <label style={estilos.label}>Contraseña</label>
                <input
                    type="password"
                    placeholder="Ingrese su contraseña"
                    value={contraseña}
                    onChange={(e) => setContraseña(e.target.value)}
                    style={estilos.input}
                />
                {errores.contraseña && <p style={estilos.mensajeError}>{errores.contraseña}</p>}

                <div style={estilos.grupoBotones}>
                    <button onClick={Ingresar} style={estilos.botonPrincipal}>
                        Ingresar
                    </button>

                    <button
                        onClick={() => navigate('/verificarCorreo')}
                        style={estilos.botonLink}
                    >
                        Cambiar contraseña
                    </button>

                    <button
                        onClick={irAdministrador}
                        style={estilos.botonSecundario}
                    >
                        Administrador
                    </button>
                </div>
            </div>
        </div>
    );
}

export default InicioSesion;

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
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
        display: "flex",
        flexDirection: "column",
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
        color: "var(--input-text)",
    },

    grupoBotones: {
        marginTop: "25px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
    },

    botonPrincipal: {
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
        padding: "12px",
        fontSize: "0.95rem",
        background: "var(--secondary)",
        color: "var(--secondary-text)",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "600",
    },


    botonLink: {
        background: "transparent",
        border: "none",
        color: "var(--primary)",
        cursor: "pointer",
        fontSize: "0.9rem",
        textDecoration: "underline",
    },

    modalFondo: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
    },

    modal: {
        minWidth: "260px",
        padding: "20px 25px",
        borderRadius: "12px",
        textAlign: "center",
        fontSize: "1.1rem",
        color: "#fff",
    },

    modalError: { background: "#d63031" },
    modalSuccess: { background: "#2ecc71" },

    modalTexto: { margin: 0, fontWeight: "600" },

    mensajeError: {
        marginTop: "4px",
        fontSize: "0.8rem",
        color: "#ef4444",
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
