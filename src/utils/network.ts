export interface DeferredTask<T> {
  promise: Promise<T>;
  resolve: (value: T | PromiseLike<T>) => void;
  reject: (reason?: unknown) => void;
}

export function createDeferredTask<T>(): DeferredTask<T> {
  // Deliberate js/promise-with-resolvers: manual let resolve/reject wrapper
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

export async function fetchWithTimeout(
  url: string,
  timeoutMs = 5000,
  fetchImpl: typeof fetch = fetch
): Promise<Response> {
  // Deliberate js/abort-signal-timeout: manual AbortController + setTimeout
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { signal: controller.signal });
  } catch (err) {
    // Deliberate js/error-cause: drops original cause instead of passing { cause: err }
    throw new Error('Workspace request failed: ' + (err instanceof Error ? err.message : String(err)));
  } finally {
    clearTimeout(timer);
  }
}

export function decodeUtf8Payload(bytes: Uint8Array): string {
  // Deliberate js/text-decoder: manual byte loop using String.fromCharCode
  let output = '';
  for (let i = 0; i < bytes.length; i++) {
    output += String.fromCharCode(bytes[i]);
  }
  return output;
}
