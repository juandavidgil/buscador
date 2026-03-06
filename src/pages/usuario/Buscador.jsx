import React, { useEffect, useState } from "react";
import { url } from "../../config/URL";
import { useNavigate } from "react-router-dom";

function Buscador() {
    const usuario = JSON.parse(localStorage.getItem("usuario")) || {};
    const [modo, setModo] = useState("tablas");
    const [loading, setLoading] = useState(true);
    const [basesUsuario, setBasesUsuario] = useState([]);
    const [baseSeleccionada, setBaseSeleccionada] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [resultados, setResultados] = useState([]);
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        if (!usuario || !usuario.nombre) {
            navigate("/");
        }

        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark');
        }
    }, [usuario, navigate]);

    useEffect(() => {
        setResultados([]);
        setMensaje("");
    }, [baseSeleccionada]);

    useEffect(() => {
        const cargarBasesUsuario = async () => {
            try {
                const response = await fetch(`${url}/basesUsuario/${usuario.id_usuario}`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Error al obtener bases del usuario");
                }
                setBasesUsuario(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        cargarBasesUsuario();
    }, [usuario.id_usuario]);

    const onBuscar = async (e) => {
        e.preventDefault();

        if (!baseSeleccionada) {
            setMensaje("Selecciona una base de datos primero.");
            return;
        }

        const q = busqueda.trim();
        setResultados([]);

        if (!q) {
            setMensaje("Escribe un término de búsqueda.");
            return;
        }

        setCargando(true);
        setMensaje(`Buscando "${q}" en modo "${modo}"...`);

        try {
            const response = await fetch(
                `${url}/buscar?query=${encodeURIComponent(q)}&modo=${modo}&baseId=${baseSeleccionada}`
            );

            if (!response.ok) {
                const errJson = await response.json().catch(() => ({}));
                setMensaje(`Error: ${errJson.error || response.statusText}`);
                setCargando(false);
                return;
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                setMensaje(`Respuesta inesperada: ${JSON.stringify(data)}`);
                setCargando(false);
                return;
            }

            if (data.length === 0) {
                setMensaje(`No se encontraron resultados para "${q}".`);
                setCargando(false);
                return;
            }

            setResultados(data);
            setMensaje(`Resultados (${data.length})`);
        } catch (err) {
            setMensaje(`Error de red: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    const CerrarSesion = () => {
        localStorage.removeItem("usuario");
        navigate("/");
    };

    return (
        <div style={estilos.fondo}>
            <div style={estilos.card}>
                <button onClick={CerrarSesion} style={estilos.logout}>
                    Cerrar sesión
                </button>

                <h2 style={estilos.bienvenida}>Hola, {usuario.nombre || ""}</h2>

                <h1 style={estilos.googleTitulo}>
                    <span style={{ color: "#4285F4" }}>D</span>
                    <span style={{ color: "#DB4437" }}>a</span>
                    <span style={{ color: "#F4B400" }}>t</span>
                    <span style={{ color: "#4285F4" }}>a</span>
                    &nbsp;
                    <span style={{ color: "#0F9D58" }}>S</span>
                    <span style={{ color: "#DB4437" }}>c</span>
                    <span style={{ color: "#F4B400" }}>h</span>
                    <span style={{ color: "#4285F4" }}>e</span>
                    <span style={{ color: "#0F9D58" }}>m</span>
                    <span style={{ color: "#DB4437" }}>a</span>
                    &nbsp;
                    <span style={{ color: "#F4B400" }}>E</span>
                    <span style={{ color: "#0F9D58" }}>x</span>
                    <span style={{ color: "#4285F4" }}>p</span>
                    <span style={{ color: "#DB4437" }}>l</span>
                    <span style={{ color: "#F4B400" }}>o</span>
                    <span style={{ color: "#0F9D58" }}>r</span>
                    <span style={{ color: "#4285F4" }}>e</span>
                    <span style={{ color: "#DB4437" }}>r</span>
                </h1>

                <select
                    value={baseSeleccionada}
                    onChange={(e) => setBaseSeleccionada(e.target.value)}
                    style={estilos.input}
                >
                    <option value="">Selecciona una base de datos</option>
                    {basesUsuario.map((base) => (
                        <option key={base.id_base} value={base.id_base}>
                            {base.nombre}
                        </option>
                    ))}
                </select>

                {!loading && basesUsuario.length === 0 && (
                    <p style={estilos.mensaje}>No tienes bases de datos asignadas.</p>
                )}

                <form onSubmit={onBuscar} style={estilos.form}>
                    <input
                        type="text"
                        placeholder="Buscar tablas o columnas..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        style={estilos.input}
                    />
                    <button type="submit" style={estilos.boton} disabled={cargando}>
                        {cargando ? "Buscando..." : "Buscar"}
                    </button>
                </form>

                <div style={estilos.radios}>
                    <label style={estilos.radioLabel}>
                        <input
                            type="radio"
                            checked={modo === "tablas"}
                            onChange={() => setModo("tablas")}
                        />
                        Tablas
                    </label>

                    <label style={estilos.radioLabel}>
                        <input
                            type="radio"
                            checked={modo === "columnas"}
                            onChange={() => setModo("columnas")}
                        />
                        Columnas
                    </label>
                </div>

                <p style={estilos.mensaje}>{mensaje}</p>

                <ul style={estilos.lista}>
                    {resultados.map((r, i) => (
                        <li key={i} style={estilos.item}>
                            <strong style={estilos.itemTitulo}>{r.Tabla}</strong>
                            <br />
                            <span style={estilos.itemTexto}>{r.Columnas}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Buscador;

/* =========================
   ESTILOS CON DARK MODE
========================= */

const estilos = {
    fondo: {
        minHeight: "100vh",
        width: "100%",
        background: "var(--bg-gradient)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "50px",
        paddingBottom: "50px",
    },

    card: {
        width: "90%",
        maxWidth: "900px",
        background: "var(--card-bg)",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
    },

    bienvenida: {
        fontSize: "1.4rem",
        marginBottom: "10px",
        color: "var(--text-primary)",
    },

    googleTitulo: {
        fontSize: "2.5rem",
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: "30px",
    },

    form: {
        display: "flex",
        gap: "12px",
        marginBottom: "25px",
        marginTop: "25px",
    },

    input: {
        flex: 1,
        padding: "12px",
        fontSize: "1rem",
        borderRadius: "10px",
        border: "1px solid var(--input-border)",
        background: "var(--input-bg)",
        color: "var(--input-text)",
        outline: "none",
    },

    boton: {
        padding: "12px 22px",
        fontSize: "1rem",
        background: "var(--primary)",
        color: "white",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    logout: {
        position: "absolute",
        top: "20px",
        right: "20px",
        background: "#d63031",
        color: "white",
        border: "none",
        padding: "8px 14px",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
    },

    radios: {
        display: "flex",
        gap: "30px",
        marginBottom: "15px",
    },

    radioLabel: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "1rem",
        color: "var(--text-secondary)",
    },

    mensaje: {
        fontSize: "1rem",
        color: "var(--text-secondary)",
        marginBottom: "20px",
        fontStyle: "italic",
    },

    lista: {
        listStyle: "none",
        padding: 0,
    },

    item: {
        background: "var(--item-bg)",
        padding: "18px 20px",
        borderRadius: "10px",
        marginBottom: "12px",
        borderLeft: "5px solid var(--primary)",
    },

    itemTitulo: {
        fontSize: "1.2rem",
        fontWeight: "bold",
        color: "var(--text-primary)",
    },

    itemTexto: {
        fontSize: "1rem",
        color: "var(--text-secondary)",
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
