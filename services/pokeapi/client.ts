const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';

export type FetchOptions = {
  signal?: AbortSignal;
};

export async function pokeApiFetch<T>(path: string, options?: FetchOptions): Promise<T> {
  const response = await fetch(`${POKEAPI_BASE_URL}${path}`, {
    method: 'GET',
    signal: options?.signal,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`PokéAPI request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}
