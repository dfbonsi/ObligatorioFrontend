import axios from "axios";

const URL_BASE = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const customError = {
            message:
                error.response?.data?.message ||
                error.message ||
                "Error desconocido",
            status:
                error.response?.status || 500,
            data:
                error.response?.data || null,
            originalError: error,
        };
        return Promise.reject(customError);
    }
);

// Api usuarios
export const obtenerRolesApi = async () => {
    try {
        const response = await axios.get(
            `${URL_BASE}/users/roles`,
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
        return response.data;
    } catch (error) {
        throw error.response?.data.message || error.message;
    }
};
export const updateUserPlan = async (signal) =>{
    const response = await api.patch(
        `users/updateUserPlan`,
        {
            signal,
        }
    );
    return response.data;
}
export const registerUserApi = async (user) => {
     try {
        const response = await axios.post(
            `${URL_BASE}/auth/register`,
            user,
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
        return response.data;
    } catch (error) {
        throw error.response?.data.message || error.message;
    }
};

export const LoginApi = async (email, password) => {
    try {
        const response = await axios.post(
            `${URL_BASE}/auth/login`,
            {
                email,
                password
            },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
        return response.data;
    } catch (error) {
        throw error.response?.data.message || error.message;
    }
};

// Api propiedades
export const obtenerPropiedadesApi = async (signal) => {
    const response = await api.get("/propiedades", {
        signal,
    });
    return response?.data?.propiedades || [];
};

export const agregarPropiedadApi = async (data, signal) => {
    const response = await api.post(
        "/propiedades",
        data,
        { signal }
    );
    return response.data;
};

export const generarDescripcionIaApi = async (data, signal) => {
    const response = await api.post(
        "/propiedades/generar-descripcion",
        data,
        { signal }
    );
    return response.data;
};

export const editarPropiedadApi = async (id, data, signal) => {
    const response = await api.patch(
        `/propiedades/${id}`,
        data,
        {
            signal,
        }
    );
    return response.data;
};

export const eliminarPropiedadApi = async (id, signal) => {
    const response = await api.delete(
        `/propiedades/${id}`,
        {
            signal,
        }
    );
    return response.data;
};

// Api categorias
export const obtenerCategoriasApi = async (signal) => {
    const response = await api.get("/categorias", {
        signal,
    });
    return response?.data?.categorias || [];
};

export const agregarCategoriaApi = async (data, signal) => {
    const response = await api.post(
        "/categorias",
        data,
        { signal }
    );
    return response.data;
};

export const editarCategoriaApi = async (id, data, signal) => {
    const response = await api.patch(
        `/categorias/${id}`,
        data,
        {
            signal,
        }
    );
    return response.data;
};

export const eliminarCategoriaApi = async (id, signal) => {
    const response = await api.delete(
        `/categorias/${id}`,
        {
            signal,
        }
    );
    return response.data;
};

// Imagenes Api
export const getImageSignature = async (signal) => {
    const response = await api.get("/cloudinary/signature", {
        signal,
    });
    return response?.data;
};

export const eliminarImagenApi = async (id, signal) => {
    const response = await api.delete(
        `/cloudinary/destroy`, 
        {
            data: { publicId : id },
            signal,
        }
    );
    return response.data;
};

