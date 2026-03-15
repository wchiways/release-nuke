import type { Release } from "./types";

function normalizeBaseUrl(input: string): string {
  return input.replace(/\/+$/, "");
}

const baseUrl = normalizeBaseUrl(
  (import.meta.env.VITE_NUKE_API_BASE_URL as string | undefined) ?? "https://nuke.zred.net"
);

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${baseUrl}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    let details: unknown = null;
    try {
      details = await res.json();
    } catch {
      // ignore
    }
    const message = `Request failed (${res.status}) ${path}`;
    throw Object.assign(new Error(message), { status: res.status, details });
  }

  return (await res.json()) as T;
}

export function getLatest(): Promise<Release> {
  return requestJson<Release>("/api/public/latest");
}

export function getChangelog(): Promise<Release[]> {
  return requestJson<Release[]>("/api/public/changelog");
}

export function getDownloadLatestUrl(platform: "windows" | "mac" | "linux"): string {
  const url = new URL(`${baseUrl}/api/public/download/latest`);
  url.searchParams.set("platform", platform);
  return url.toString();
}
