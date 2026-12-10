export const url = (chemin: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${chemin.replace(/^\//, '')}`;