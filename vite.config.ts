import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        tailwindcss(),
        react(),
        keycloakify({
            accountThemeImplementation: "none",
            keycloakVersionTargets: {
                "22-to-25": false,
                "all-other-versions": "ats-theme.jar"
            },
            startKeycloakOptions: {
                dockerImage: "harbor.vht.vn/quay-proxy/keycloak/keycloak:26.2.0",
                port: 8082
            }
        })
    ]
});
