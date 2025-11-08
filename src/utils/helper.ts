export const parsePublicAssetsPath = (path: string): string => {
  return new URL(path, import.meta.url).href;
};
