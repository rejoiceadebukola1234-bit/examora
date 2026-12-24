

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8001";

export type AuthResponse = {
  message: string;
  student: {
    id: number;
    full_name: string;
    email: string;
  };
  access: string;
  refresh: string;
};

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
};


export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const isFormData =
    typeof FormData !== "undefined" &&
    options.body instanceof FormData;

  const headers: Record<string, string> = {};

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: options.method || "GET",
    headers,
    body: isFormData
      ? options.body as FormData
      : options.body !== undefined
        ? JSON.stringify(options.body)
        : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.detail ||
      data.message ||
      Object.values(data).flat().join(" ") ||
      "Something went wrong. Please try again.";

    throw new Error(message);
  }

  return data as T;
}


  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: options.method || "GET",
    headers,
    body:
      options.body !== undefined
        ? JSON.stringify(options.body)
        : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.detail ||
      data.message ||
      Object.values(data).flat().join(" ") ||
      "Something went wrong. Please try again.";

    throw new Error(message);
  }

  return data as T;
}

export type RegisterData = {
  full_name: string;
  email: string;
  password: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export function registerStudent(data: RegisterData) {
  return apiRequest<AuthResponse>("/api/accounts/register/", {
    method: "POST",
    body: data,
  });
}

export function loginStudent(data: LoginData) {
  return apiRequest<AuthResponse>("/api/accounts/login/", {
    method: "POST",
    body: data,
  });
}

export function getStudentProfile(token: string) {
  return apiRequest<AuthResponse["student"]>(
    "/api/accounts/profile/",
    { token }
  );
}
