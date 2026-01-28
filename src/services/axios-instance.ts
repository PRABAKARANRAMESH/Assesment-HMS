/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import { POST_REFRESH_URL } from './api-constants';
import { jwtDecode } from 'jwt-decode';

const baseURL = import.meta.env.VITE_REACT_CLIENT_URL;
const instance = axios.create({
  baseURL: baseURL
});
let requestsCounter = 0;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const apiPost = async (url: string, data?: any,config?:any) => instance({
  method: 'post',
  url: baseURL + url,
  data,
  ...config
  
});


export const apiGet = async (url: string) => instance({
  method: 'GET',
  url: url,
});

export const apiDownload = async (url: string) => instance({
  method: 'GET',
  url: url,
  responseType: 'blob'
});

export const apiUpdate = async (url: string, data?: any) => instance({
  method: 'PUT',
  url: url,
  data
});

  export const apiDelete = async (url: string) =>instance({
    method: 'DELETE',
    url: url
  });
 



export const refreshToken = async (data: any) => {
  try {
    const response = await axios.post(
      baseURL + POST_REFRESH_URL,
      data,
      { headers: { 'Content-Type': 'application/json' } }
    );
    if (response?.data?.token) {
          sessionStorage.setItem('accessToken', response.data.token);
          sessionStorage.setItem('refreshToken', response.data.refreshToken);
    }
    return response.data;
  } catch (err: any) {
    return Promise.reject(err);
  }
};
function isTokenExpired(token: string | null): boolean {
  if (!token) return true;
  try {
    const decoded: any = jwtDecode(token);
    if (!decoded?.exp) return true;

    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  } catch {
    return true;
  }
}
let snackbarHandler: ((message: string, severity?: 'success' | 'error' | 'info' | 'warning') => void) | null = null;

export const setSnackbar = (fn: typeof snackbarHandler) => {
  snackbarHandler = fn;
};

// ✅ Redirect to login if session expired
function handleSessionExpired() {
  sessionStorage.clear();
  snackbarHandler?.("Session expired, please login again", "error");
  window.location.href = '/auth/login'; 
}


instance.interceptors.request.use(function (config: any) {
  if (config.url.endsWith('login')) { 
    config.headers['Content-Type'] = 'application/json'; 
  }
  const token = sessionStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  requestsCounter++;
  showLoadingIndicator();

  return config;
}, function (error) {
  requestsCounter--;
  hideLoadingIndicator();
  if (error.response.status === 500) {
    snackbarHandler?.(error.message, "error");

  }
  return Promise.reject(error);
});

instance.interceptors.response.use(
  function (response) {
    requestsCounter--;
    hideLoadingIndicator();

    // ✅ Success response handling
    if (response.data) {
      const { statusCode, successMessage, statusMessage } = response.data;

      // show success snackbar only for non-GET requests
      if (response.config.method !== "get") {
        if (successMessage) {
          snackbarHandler?.(successMessage, "success");
        } else if (statusMessage) {
          snackbarHandler?.(statusMessage, "success");
        }
      }

      // ✅ Standardize return for success
      if (
        statusCode === 200 ||
        statusCode === 201 ||
        response.status === 200 ||
        response.status === 201
      ) {
        return response.data;
      }

      return Promise.reject(response.data);
    }

    return Promise.reject(response);
  },
  async function (error) {
    requestsCounter--;
    hideLoadingIndicator();

    const originalRequest = error.config;
    const data = error.response?.data;

    // ✅ Handle token expiry as before
    const statusMessage = data?.statusMessage;
    if (statusMessage === "Access Token has expired" && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshTokenValue = sessionStorage.getItem("refreshToken");
        if (!refreshTokenValue) {
          snackbarHandler?.("No refresh token found", "error");
          return Promise.reject(error);
        }
        if (isTokenExpired(refreshTokenValue)) {
          handleSessionExpired();
          return Promise.reject("Session expired");
        }
        const refreshResponse: any = await refreshToken({
          refreshToken: refreshTokenValue,
        });
        if (refreshResponse?.statusCode === 200) {
          const newAccessToken = refreshResponse.data?.accessToken;
          if (newAccessToken) {
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return instance(originalRequest);
          }
        }
        return Promise.reject(error);
      } catch (refreshError) {
        snackbarHandler?.("Session expired, please login again", "error");
        return Promise.reject(refreshError);
      }
    }

    // ✅ New backend error format
    if (data?.description) {
      snackbarHandler?.(data.description, "error");
      return Promise.reject(data.description);
    }

    // ✅ Old format fallback
    snackbarHandler?.(data?.message || error.message, "error");
    return Promise.reject(data?.message || error.message);
  }
);


function showLoadingIndicator() {
  document.body.classList.add('loading-indicator');
}

function hideLoadingIndicator() {
  if (requestsCounter <= 2) {
    requestsCounter = 0;
    setTimeout(() => {
      document.body.classList.remove('loading-indicator');
    }, 100);
  }
}

export default instance;
