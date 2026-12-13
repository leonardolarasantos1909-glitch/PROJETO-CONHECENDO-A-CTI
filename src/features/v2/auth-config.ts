export function validPublishableKey(value: string) {
  if (/^sb_publishable_[A-Za-z0-9_-]+$/.test(value)) return true;
  const segments = value.split(".");
  if (segments.length !== 3) return false;
  try {
    const payload = segments[1].replaceAll("-", "+").replaceAll("_", "/");
    return JSON.parse(atob(payload)).role === "anon";
  } catch {
    return false;
  }
}

export function validAuthUrl(url: string) {
  try {
    const endpoint = new URL(url);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(
      endpoint.hostname,
    );
    return (
      !endpoint.username &&
      !endpoint.password &&
      !endpoint.hash &&
      !endpoint.search &&
      (endpoint.protocol === "https:" ||
        (endpoint.protocol === "http:" && local))
    );
  } catch {
    return false;
  }
}

export function validAuthConfig(url: string, key: string) {
  return validAuthUrl(url) && validPublishableKey(key);
}
