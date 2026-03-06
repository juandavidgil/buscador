import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { url } from "../../../config/URL";

function EditarUsuario() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [seleccion, setSeleccion] = useState("0");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const [errores, setErrores] = useState({
        nombre: "",
        correo: "",
        contraseña: "",
    });

    useEffect(() => {
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            document.body.classList.add("dark");
        }
    }, []);

    const validarCorreo = (correo) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(correo);
    };

    const validarContraseña = (password) => {
        const regex =
            /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&._\-])[A-Za-z\d@$!%*#?&._\-]{8,}$/;
        return regex.test(password);
    };

    useEffect(() => {
        fetch(`${url}/usuario/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setNombre(data.nombre);
                setCorreo(data.correo);
                setContraseña(data.contraseña);
                setSeleccion(String(data.estado));
                setLoading(false);
            })
            .catch(() => {
                setError("Error cargando usuario");
                setLoading(false);
            });
    }, [id]);

    const opciones = [
        { value: "0", label: "Usuario" },
        { value: "1", label: "Administrador" },
    ];

    const guardar = async (e) => {
        e.preventDefault();
        setError(null);

        let nuevosErrores = { nombre: "", correo: "", contraseña: "" };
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
            const response = await fetch(`${url}/usuario/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre,
                    correo,
                    contraseña,
                    seleccion: Number(seleccion),
                }),
            });

            if (response.ok) {
                navigate("/administrador");
            } else {
                setError("Error al actualizar usuario");
            }
        } catch {
            setError("Error de conexión con el servidor");
        }
    };

    return (
        <div style={estilos.contenedor}>
            <form onSubmit={guardar} style={estilos.card}>
                <h2 style={estilos.titulo}>Editar Usuario</h2>

                {loading && <p style={estilos.cargando}>Cargando datos...</p>}

                {error && <div style={estilos.errorBox}>{error}</div>}

                {!loading && (
                    <>
                        <label style={estilos.label}>Nombre</label>
                        <input
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            style={estilos.input}
                        />
                        {errores.nombre && (
                            <p style={estilos.mensajeError}>{errores.nombre}</p>
                        )}

                        <label style={estilos.label}>Correo</label>
                        <input
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            style={estilos.input}
                        />
                        {errores.correo && (
                            <p style={estilos.mensajeError}>{errores.correo}</p>
                        )}

                        <label style={estilos.label}>Contraseña</label>
                        <input
                            value={contraseña}
                            onChange={(e) => setContraseña(e.target.value)}
                            style={estilos.input}
                        />
                        {errores.contraseña && (
                            <p style={estilos.mensajeError}>
                                {errores.contraseña}
                            </p>
                        )}

                        <label style={estilos.label}>Asignar rol</label>
                        <select
                            value={seleccion}
                            onChange={(e) => setSeleccion(e.target.value)}
                            style={estilos.select}
                        >
                            {opciones.map((op) => (
                                <option key={op.value} value={op.value}>
                                    {op.label}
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
                                onClick={() => navigate("/administrador")}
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

export default EditarUsuario;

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
