import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

import Box from "@mui/material/Box";

export default function MainLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#FAFAFC",
      }}
    >
      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENIDO */}
      <Box
        sx={{
          flex: 1,

          display: "flex",
          flexDirection: "column",

          minWidth: 0,
        }}
      >
        {/* HEADER */}
        <Header />

        {/* CONTENIDO CENTRAL */}
        <Box
          sx={{
            flex: 1,

            backgroundColor: "#FAFAFC",

            p: {
              xs: 2,
              md: 4,
            },

            overflow: "auto",
          }}
        >
          <Box
            sx={{
              width: "100%",

              maxWidth: "1600px",

              mx: "auto",
            }}
          >
            <Outlet />
          </Box>
        </Box>

        {/* FOOTER */}
        <Footer />
      </Box>
    </Box>
  );
}