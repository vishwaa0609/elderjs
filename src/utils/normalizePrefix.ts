const normalizePrefix = (prefix: string) => {
  if (!prefix) return '';

  // remove trailing slashes using a non-backtracking approach to satisfy S8786
  let lastIdx = prefix.length - 1;
  while (lastIdx >= 0 && prefix[lastIdx] === '/') {
    lastIdx--;
  }
  const trimmed = prefix.slice(0, lastIdx + 1);

  // add leading slash
  return trimmed[0] === '/' ? trimmed : `/${trimmed}`;
};

export default normalizePrefix;
