export function getWorkspaceUrl() {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim();

  if (
    url &&
    publishableKey &&
    process.env.CLERK_SECRET_KEY?.trim() &&
    /^https?:\/\//.test(url) &&
    URL.canParse(url)
  ) {
    return url;
  }
}

export function isStorageConfigured() {
  return Boolean(
    process.env.EDGE_STORE_ACCESS_KEY?.trim() &&
      process.env.EDGE_STORE_SECRET_KEY?.trim(),
  );
}
