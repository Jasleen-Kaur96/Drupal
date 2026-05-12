export async function POST(url: string, payload: any, token?: string|null) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}${url}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      cache: "no-store",
      body: JSON.stringify(payload),
    }
  );
  console.log("Response from POST request:", res); // Debug log
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data?.error || data?.message || "Request failed");
    (error as any).status = res.status;
    throw error;
  }

  return data;
}