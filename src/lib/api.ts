import type { Release } from "./types";

// 简单的内存缓存实现
interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const CACHE_TTL = 3 * 60 * 1000; // 3 分钟

function getCached<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;

  const now = Date.now();
  if (now - entry.timestamp > CACHE_TTL) {
    cache.delete(key);
    return null;
  }

  return entry.data;
}

function setCache<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() });
}

function normalizeBaseUrl(input: string): string {
  return input.replace(/\/+$/, "");
}

const baseUrl = normalizeBaseUrl(
  (import.meta.env.VITE_NUKE_API_BASE_URL as string | undefined) ?? "https://nuke.zred.net"
);

const DEFAULT_TIMEOUT = 10_000; // 10 秒
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000; // 基础延迟 1 秒

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${baseUrl}${path}`;
  const method = init?.method ?? "GET";

  // 只为 GET 请求启用缓存
  if (method === "GET") {
    const cached = getCached<T>(path);
    if (cached !== null) return cached;
  }

  // 只为非 GET 请求设置 Content-Type，避免触发 CORS 预检
  const headers = new Headers(init?.headers as HeadersInit);
  if (method !== "GET" && method !== "HEAD") {
    headers.set("Content-Type", "application/json");
  }

  const maxRetries = method === "GET" ? MAX_RETRIES : 0;
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT);

    try {
      const res = await fetch(url, {
        ...init,
        headers,
        signal: controller.signal,
      });

      if (!res.ok) {
        let details: unknown = null;
        try { details = await res.json(); } catch { /* ignore */ }
        const message = `Request failed (${res.status}) ${path}`;
        throw Object.assign(new Error(message), { status: res.status, details });
      }

      const data = (await res.json()) as T;

      if (method === "GET") {
        setCache(path, data);
      }

      return data;
    } catch (e) {
      lastError = e;

      // 不重试：非 GET 请求 或 已是最后一次尝试
      if (method !== "GET" || attempt === maxRetries) break;

      // 指数退避延迟
      const delay = RETRY_DELAY * Math.pow(2, attempt);
      await new Promise((r) => setTimeout(r, delay));
    } finally {
      clearTimeout(timeoutId);
    }
  }

  throw lastError;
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

export function clearCache(): void {
  cache.clear();
}
