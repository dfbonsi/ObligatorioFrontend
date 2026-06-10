import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const categoriasSlice = createSlice({
  name: "categorias",
  initialState,
  reducers: {
    cargaInicialCategorias: (state, action) => {
      return action.payload;
    },
    agregarCategoriaRedux: (state, action) => {
      const categoria = action.payload.category;
      state.push(categoria);
    },
    editarCategoriaRedux: (state, action) => {
      const categoriaActualizada = action.payload;
      const categoria = state.find(
          (t) => t.id === categoriaActualizada.id
      );
      if (categoria) {
          Object.assign(categoria, categoriaActualizada);
      }
    },
    eliminarCategoriaRedux: (state, action) => {
      const id = action.payload;
      const index = state.findIndex((categoria) => categoria.id == id);
      const encontro = index !== -1;
      if (encontro) {
          state.splice(index, 1);
      }
    }
  },
});
export const {
  cargaInicialCategorias,editarCategoriaRedux,eliminarCategoriaRedux,agregarCategoriaRedux
} = categoriasSlice.actions;
export default categoriasSlice.reducer;