/** Keeps the layout steady while a lazily loaded page downloads. */
export function PageLoader() {
  return <div role="status" aria-label="Loading page" style={{ minHeight: '100vh' }} />;
}
