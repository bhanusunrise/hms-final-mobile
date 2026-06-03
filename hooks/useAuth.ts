import { useState } from "react";
import { loginApi, logoutApi, verifyLoginOtpApi } from "../api/auth";
import { clearTokens, getRefreshToken, setTokens } from "../utils/authStorge";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      await loginApi(email, password);

      return true;
    } catch (err: any) {
      console.log("LOGIN ERROR:", err?.response?.data);
      setError(err?.response?.data?.message || "Login failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (email: string, otp: string) => {
    try {
      setLoading(true);
      setError(null);

      const { accessToken, refreshToken } = await verifyLoginOtpApi(email, otp);

      console.log("TOKENS:", accessToken, refreshToken);

      await setTokens(accessToken, refreshToken);

      return true;
    } catch (err: any) {
      console.log("OTP ERROR:", err?.response?.data);
      setError(err?.response?.data?.message || "OTP failed");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      setError(null);

      const refreshToken = await getRefreshToken();

      if (refreshToken) {
        await logoutApi(refreshToken);
      }

      await clearTokens();

      return true;
    } catch (err: any) {
      console.log("LOGOUT ERROR:", err?.response?.data);

      // Still clear local tokens even if API fails
      await clearTokens();

      setError(err?.response?.data?.message || "Logout failed");

      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    verifyOtp,
    logout,
    loading,
    error,
  };
}
