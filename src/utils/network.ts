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
  try {
    return await fetchImpl(url, { signal: AbortSignal.timeout(timeoutMs) });
  } catch (err) {
    throw new Error('Workspace request failed: ' + (err instanceof Error ? err.message : String(err)), { cause: err });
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
