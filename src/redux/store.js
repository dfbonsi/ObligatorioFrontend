import { configureStore } from '@reduxjs/toolkit'
import usuarioSlice from "./features/usuarioSlice.js";
import propiedadesSlice from "./features/propiedadesSlice.js";
import categoriasSlice from "./features/categoriasSlice.js";

export const store = configureStore({
    reducer: {
        usuarioSlice,
        propiedadesSlice,
        categoriasSlice
    }
})
