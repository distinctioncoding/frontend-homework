import { ApiResponse } from "../types/ApiResponse";

export async function fetchApi<T>(
  url: string,
  options: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        data: null,
        error: errorData?.message || "An unknown error occurred.",
      };
    }

    const data = await response.json();
    return {
      success: true,
      data,
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: (error as Error).message || "A network error occurred.",
    };
  }
}