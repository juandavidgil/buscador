import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import RutaProtegida from '../RutaProtegida';
//usuarios
import InicioSesion from "./pages/usuario/InicioSesion";
import Buscador from "./pages/usuario/Buscador";
import VerificarCorreo from "./pages/usuario/VerificarCorreo";
import CambiarContraseña from "./pages/usuario/CambiarContraseña";

//admin
import FiltroAdministrador from "./pages/admin/FiltroAdministrador";
import Administrador from "./pages/admin/usuarios/Administrador";
import Registrar from "./pages/admin/usuarios/Registrar";
import EditarUsuario from "./pages/admin/usuarios/EditarUsuario";

import AdministradorBases from "./pages/admin/bases/AdministradorBases";
import RegistrarBD from "./pages/admin/bases/RegistrarBD";
import EditarBase from "./pages/admin/bases/EditarBase";

import Asignaciones from "./pages/admin/permisos/Asignaciones";
import EditarAsignacion from "./pages/admin/permisos/EditarAsignacion";
import AsignarBD from "./pages/admin/permisos/AsignarBD";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"
          element={
            <InicioSesion />
          } />

        <Route path="/buscador"
          element={
            <RutaProtegida>
              <Buscador />
            </RutaProtegida>
          } />

        <Route path="/verificarCorreo"
          element={
            <VerificarCorreo />
          } />

        <Route path="/cambiarContraseña"
          element={

            <CambiarContraseña />

          } />
        <Route path="/filtroAdministrador"
          element={
            <FiltroAdministrador />
          } />

        <Route path="/administrador"
          element={
            <RutaProtegida>
              <Administrador />
            </RutaProtegida>
          } />

        <Route path="/administradorBases"
          element={
            <RutaProtegida>
              <AdministradorBases />
            </RutaProtegida>
          } />


        <Route path="/editar/:id"
          element={
            <RutaProtegida>
              <EditarUsuario />
            </RutaProtegida>
          } />


        <Route path="/editarBase/:id"
          element={
            <RutaProtegida>
              <EditarBase />
            </RutaProtegida>
          } />


        <Route path="/registrar"
          element={
            <RutaProtegida>
              <Registrar />
            </RutaProtegida>
          } />

        <Route path="/registrarBD"
          element={
            <RutaProtegida>
              <RegistrarBD />
            </RutaProtegida>
          } />

        <Route path="/asignarBD"
          element={
            <RutaProtegida>
              <AsignarBD />
            </RutaProtegida>
          } />

        <Route path="/asignaciones"
          element={
            <RutaProtegida>
              <Asignaciones />
            </RutaProtegida>
          } />

        <Route path="/editarAsignacion/:id"
          element={
            <RutaProtegida>
              <EditarAsignacion />
            </RutaProtegida>
          } />
      </Routes>
    </Router>
  )
}
export default App