export function useApi() {
  const config = useRuntimeConfig();

  const get = async <T>(path: string) => {
    return await $fetch<T>(`${config.public.apiBase}${path}`);
  };

  const post = async <T>(path: string, body: unknown) => {
    return await $fetch<T>(`${config.public.apiBase}${path}`, {
      method: 'POST',
      body,
    });
  };

  return { get, post };
}
