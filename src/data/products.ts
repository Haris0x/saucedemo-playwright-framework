export interface Product {
  name: string;
  price: number;
}

export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
  onesie: { name: 'Sauce Labs Onesie', price: 7.99 },
  redShirt: { name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
} as const satisfies Record<string, Product>;

const catalogue: Product[] = Object.values(products);

/** Product names in the order the site should show them. */
export function namesSorted(direction: 'ascending' | 'descending'): string[] {
  const names = catalogue.map(({ name }) => name).sort((a, b) => a.localeCompare(b));
  return direction === 'ascending' ? names : names.reverse();
}

/** Prices, as shown on the page, in the order the site should show them. */
export function pricesSorted(direction: 'ascending' | 'descending'): string[] {
  const prices = catalogue.map(({ price }) => price).sort((a, b) => a - b);
  return (direction === 'ascending' ? prices : prices.reverse()).map((price) => `$${price}`);
}
