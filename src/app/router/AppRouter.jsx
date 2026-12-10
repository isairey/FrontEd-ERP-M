import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout
import MainLayout from "../../components/layout/MainLayout";

// Auth
import Login from "../../modules/auth/pages/Login";

// Dashboard
import Dashboard from "../../modules/dashboard/pages/Dashboard";

// Usuarios
import UsuariosList from "../../modules/usuarios/pages/UsuariosList";

// Roles
import RolesList from "../../modules/roles/pages/RolesList";


// ciudadanos
import CiudadanosList from "../../modules/ciudadanos/pages/CiudadanosList";

// Roles
import OficiosList from "../../modules/oficios/pages/OficiosList";

// Dependencias
import DependenciasList from "../../modules/dependencias/pages/DependenciasList";

// Tesoreria
import TesoreriaList from "../../modules/tesoreria/pages/TesoreriaList";

// Recursos Humanos
import RecursosHumanosList from "../../modules/recursoshumanos/pages/RecursosHumanosList";

// Notificaciones
import NotificacionesList from "../../modules/notifications/pages/NotificationsList";

// ProfileView
import ProfileView from "../../modules/profile/pages/ProfileView";

// SearchView
import SearchView from "../../modules/search/pages/SearchView";

// SettingView
import SettingView from "../../modules/settings/pages/SettingsView";

// DependenciasView
import DependenciasView from "../../modules/verdependencia/pages/DependenciasView";

// Módulo 2: Trámites y Constancias
import TramitesBandejaPage from "../../modules/tramites/pages/TramitesBandejaPage";
import NuevoTramitePage from "../../modules/tramites/pages/NuevoTramitePage";
import CatalogoTiposPage from "../../modules/tramites/pages/CatalogoTiposPage";
import TramiteDetallePage from "../../modules/tramites/pages/TramiteDetallePage";



export default function AppRouter() {
  // Temporalmente en true para desarrollo
  const isAuthenticated = true;

  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Rutas protegidas */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <MainLayout />
            ) : (
              <Navigate to="/" replace />
            )
          }
        >
          <Route path="dashboard" element={<Dashboard />} />

          <Route path="usuarios" element={<UsuariosList />} />

          <Route path="roles" element={<RolesList />} />

          <Route path="tesoreria" element={<TesoreriaList />} />

          <Route path="ciudadanos" element={<CiudadanosList />} />

          <Route path="oficios" element={<OficiosList />} />

          <Route path="rh" element={<RecursosHumanosList />} />

          <Route path="notificaciones" element={<NotificacionesList />} />

          <Route path="perfil" element={<ProfileView />} />

          <Route path="buscar" element={<SearchView />} />

          <Route path="configuracion" element={<SettingView />} />

          <Route
  path="/dependenciasview/:id"
  element={<DependenciasView />}
/>

          <Route
            path="dependencias"
            element={<DependenciasList />}
          />

          {/* Módulo 2: Trámites y Constancias */}
          <Route path="tramites" element={<TramitesBandejaPage />} />
          <Route path="tramites/nuevo" element={<NuevoTramitePage />} />
          <Route path="tramites/catalogo" element={<CatalogoTiposPage />} />
          <Route path="tramites/:id" element={<TramiteDetallePage />} />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                fontSize: "2rem",
              }}
            >
              404 | Página no encontrada
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}