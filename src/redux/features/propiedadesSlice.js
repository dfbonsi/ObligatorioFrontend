import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const propiedadesSlice = createSlice({
  name: "propiedades",
  initialState,
  reducers: {
    cargaInicialPropiedades: (state, action) => {
      return action.payload;
    },
    agregarPropiedadRedux: (state, action) => {
        state.push(action.payload);
    },
    editarPropiedadRedux: (state, action) => {
      const propiedadActualizada = action.payload;
      const propiedad = state.find(
          (t) => t.id === propiedadActualizada.id
      );
      if (propiedad) {
          Object.assign(propiedad, propiedadActualizada);
      }
    },
    editarCategoriaEnPropiedadesRedux: (state, action) => {
      const categoriaActualizada = action.payload;
      state.forEach((propiedad) => {
        if (propiedad.categoryId?.id === categoriaActualizada.id) {
          propiedad.categoryId = categoriaActualizada;
        }
      });
    },
    eliminarPropiedadRedux: (state, action) => {
      const id = action.payload;
      const index = state.findIndex((propiedad) => propiedad.id == id);
      const encontro = index !== -1;
      if (encontro) {
          state.splice(index, 1);
      }
    },
    eliminarCategoriaEnPropiedadesRedux: (state, action) => {
      const categoriaId = action.payload;
      state.forEach((propiedad) => {
        if (propiedad.categoryId?.id === categoriaId) {
          propiedad.categoryId = null;
        }
      });
    }
  },
});
export const {
  cargaInicialPropiedades,editarPropiedadRedux,
  agregarPropiedadRedux,eliminarPropiedadRedux,
  editarCategoriaEnPropiedadesRedux,eliminarCategoriaEnPropiedadesRedux
} = propiedadesSlice.actions;
export default propiedadesSlice.reducer;
