import { useState } from "react";
import { LoginFormData, LoginResponse } from "../types/LoginResponse.ts";
import { fetchApi } from "../utils/fetchApi.ts";

export function useLogin() {
  const [formData, setFormData] = useState<LoginFormData>({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<LoginResponse | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const response = await fetchApi<LoginResponse>(
      "https://dummyjson.com/auth/login",
      {
        method: "POST",
        body: JSON.stringify(formData),
      }
    );

    if (response.success && response.data) {
      setSuccessData(response.data);
    } else {
      setError(response.error);
    }

    setLoading(false);
  };

  const resetForm = () => {
    setFormData({ username: "", password: "" });
    setError(null);
    setSuccessData(null);
    setLoading(false);
  };

  return {
    formData,
    loading,
    error,
    successData,
    handleChange,
    handleSubmit,
    resetForm,
  };
}