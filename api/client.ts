import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const baseURL = process.env.EXPO_PUBLIC_API_URL;

const api = axios.create({
  baseURL,
});

// 🔐 Attach access token
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('accessToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 🔁 Refresh token logic
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ❗ prevent infinite loop
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes('/auth/refresh')
    ) {
      originalRequest._retry = true;

      const refreshToken = await AsyncStorage.getItem('refreshToken');

      console.log('REFRESH TOKEN:', refreshToken);

      if (!refreshToken) {
        return Promise.reject(error);
      }

      try {
        const res = await axios.post(`${baseURL}/auth/refresh`, {
          refreshToken,
        });

        const newAccessToken = res.data.accessToken;

        console.log('NEW ACCESS TOKEN:', newAccessToken);

        // 🔥 store new token
        await AsyncStorage.setItem('accessToken', newAccessToken);

        // 🔁 retry original request
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (err) {
        console.log('REFRESH FAILED');

        await AsyncStorage.multiRemove(['accessToken', 'refreshToken']);

        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default api;