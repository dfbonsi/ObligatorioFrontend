import { createSlice } from "@reduxjs/toolkit";
const initialState = [];

const usuarioSlice = createSlice({
  name: "usuarios",
  initialState,
  reducers: {
    cargaUsuarioLogueado: (state, action) => {
      return action.payload;
    }
  },
});
export const {
  cargaUsuarioLogueado
} = usuarioSlice.actions;
export default usuarioSlice.reducer;
