
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

type CsrfResponse = {
  token: string;
  headerName: string;
};

export async function getCsrfToken(): Promise<CsrfResponse> {
  const response = await fetch(`${API_BASE_URL}/api/admin/csrf`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to obtain CSRF token.");
  }

  return response.json();
}

export async function getCsrfHeaders(): Promise<Record<string, string>> {
  const csrf = await getCsrfToken();

  return {
    [csrf.headerName]: csrf.token,
  };
}
