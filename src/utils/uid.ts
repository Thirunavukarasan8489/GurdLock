let nextId = 1;

export function uid(prefix = 'gl'): string {
  const id = `${prefix}-${nextId}`;
  nextId += 1;

  return id;
}
