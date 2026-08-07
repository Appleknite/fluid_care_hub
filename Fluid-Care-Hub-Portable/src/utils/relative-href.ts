export function relativeHref(currentPath: string, target: string) {
  if (!target.startsWith("/")) {
    return target;
  }
  if (target.startsWith("//")) {
    return target;
  }

  const normalizedPath = currentPath.endsWith("/") ? currentPath : `${currentPath}/`;
  const url = new URL(target, "http://example.com");
  const targetPath = url.pathname;
  const suffix = `${url.search}${url.hash}`;

  const fromSegments = normalizedPath.split("/").filter(Boolean);
  const toSegments = targetPath.split("/").filter(Boolean);

  let common = 0;
  while (common < fromSegments.length && common < toSegments.length && fromSegments[common] === toSegments[common]) {
    common += 1;
  }

  const up = fromSegments.length - common;
  let result = "";

  if (up > 0) {
    result = "../".repeat(up);
  }

  const down = toSegments.slice(common).join("/");
  if (down) {
    result += `${down}/`;
  }

  if (!result) {
    result = "./";
  }

  return `${result}${suffix}`;
}
