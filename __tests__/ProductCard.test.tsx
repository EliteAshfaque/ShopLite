import { render, screen, userEvent } from '@testing-library/react-native';

import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/types/product';

const product: Product = {
  id: '1',
  name: 'Wireless Headphones',
  description: 'Noise-cancelling over-ear wireless headphones.',
  price: 59.99,
  image: 'https://picsum.photos/id/1010/300/200',
};

describe('ProductCard', () => {
  it('renders the product name and price', async () => {
    await render(<ProductCard product={product} onPress={jest.fn()} />);

    expect(screen.getByText('Wireless Headphones')).toBeTruthy();
    expect(screen.getByText('$59.99')).toBeTruthy();
  });

  it('calls onToggleFavorite when the heart is pressed', async () => {
    const onToggleFavorite = jest.fn();
    const user = userEvent.setup();

    await render(
      <ProductCard
        product={product}
        onPress={jest.fn()}
        onToggleFavorite={onToggleFavorite}
      />,
    );
    await user.press(
      screen.getByRole('button', {
        name: 'Add Wireless Headphones to favorites',
      }),
    );

    expect(onToggleFavorite).toHaveBeenCalledWith(product);
  });

  it('calls onPress when the product is pressed', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();

    await render(<ProductCard product={product} onPress={onPress} />);
    await user.press(
      screen.getByRole('button', { name: 'Wireless Headphones, $59.99' }),
    );

    expect(onPress).toHaveBeenCalledWith(product);
  });
});
