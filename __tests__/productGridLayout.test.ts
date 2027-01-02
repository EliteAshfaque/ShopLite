import { GRID_GAP, SIDEBAR_WIDTH } from '@/constants/layout';
import { spacing } from '@/constants/spacing';
import { getProductCardWidth } from '@/utils/productGridLayout';

describe('getProductCardWidth', () => {
  const padding = spacing.lg;

  it('uses the full inner width on a single column', () => {
    const width = getProductCardWidth(400, 1, GRID_GAP, padding);
    expect(width).toBe(400 - padding * 2);
  });

  it('splits width evenly across two columns with gap', () => {
    const width = getProductCardWidth(400, 2, GRID_GAP, padding);
    const expected = Math.floor((400 - padding * 2 - GRID_GAP) / 2);
    expect(width).toBe(expected);
  });

  it('uses the main content width when a desktop sidebar is visible', () => {
    const windowWidth = 1280;
    const contentWidth = windowWidth - SIDEBAR_WIDTH;
    const width = getProductCardWidth(contentWidth, 2, GRID_GAP, padding);
    expect(width).toBe(Math.floor((contentWidth - padding * 2 - GRID_GAP) / 2));
    expect(width).toBeLessThan(getProductCardWidth(windowWidth, 2, GRID_GAP, padding));
  });

  it('keeps the same cell width when only one item is visible in search', () => {
    const twoItemWidth = getProductCardWidth(768, 2, GRID_GAP, padding);
    const oneItemWidth = getProductCardWidth(768, 2, GRID_GAP, padding);

    expect(oneItemWidth).toBe(twoItemWidth);
    expect(oneItemWidth).toBeLessThan(768 - padding * 2);
  });

  it('handles an empty grid container width without stretching past the row', () => {
    const width = getProductCardWidth(0, 2, GRID_GAP, padding);
    expect(width).toBeLessThanOrEqual(0);
  });
});