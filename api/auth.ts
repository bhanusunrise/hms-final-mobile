import api from "./client";

export const loginApi = async (email: string, password: string) => {
  const res = await api.post("/users/login", { email, password });
  return res.data;
};

export const verifyLoginOtpApi = async (email: string, otp: string) => {
  const res = await api.post("/users/verify-login-otp", {
    email,
    otp,
  });

  return res.data; // { accessToken, refreshToken, user }
};

export const logoutApi = async (refreshToken: string) => {
  const res = await api.post("/auth/mobile-logout", {
    refreshToken,
  });

  return res.data;
};
