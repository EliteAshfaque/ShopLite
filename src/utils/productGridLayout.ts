export function getProductCardWidth(
  listWidth: number,
  columns: number,
  gap: number,
  horizontalPadding: number,
): number {
  const innerWidth = listWidth - horizontalPadding * 2;
  const totalGap = columns > 1 ? gap * (columns - 1) : 0;
  if (columns <= 0 || innerWidth <= 0) {
    return 0;
  }

  return Math.floor((innerWidth - totalGap) / columns);
}
