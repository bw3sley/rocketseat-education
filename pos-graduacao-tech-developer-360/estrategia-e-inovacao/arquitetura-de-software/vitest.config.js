import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        include: ["src/**/*.spec.js"],
        exclude: ["src/tests/examples/**/*.spec.js"],
    },
});
