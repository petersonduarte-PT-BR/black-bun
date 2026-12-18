// Single source of truth for the menu.
// Every component that shows or sells a product reads it from here, so a price, name,
// description or image is changed in ONE place.
//
// The cart saves the product `id`; when a saved cart is loaded, each item is matched
// against this list again (see context/cartStorage.js).

export const products = [
  {
    id: 'classic',
    category: 'burgers',
    name: 'THE CLASSIC',
    description: 'Classic beef, fresh lettuce, tomato and house sauce.',
    price: 12.90,
    image: '/images/classic-burger.jpeg',
  },
  {
    id: 'bacon',
    category: 'burgers',
    name: 'SMOKE & BACON',
    description: 'Smoky bacon, melted cheese and signature sauce.',
    price: 15.90,
    image: '/images/bacon-burger.jpeg',
  },
  {
    id: 'chicken',
    category: 'burgers',
    name: 'CRISPY CHICKEN',
    description: 'Crispy chicken, fresh lettuce and creamy sauce.',
    price: 13.90,
    image: '/images/chicken-burger.jpeg',
  },
  {
    id: 'fries',
    category: 'sides',
    name: 'GOLDEN FRIES',
    description: 'Golden and crispy classic french fries.',
    price: 5.90,
    image: '/images/french-fries.jpeg',
  },
  {
    id: 'onion',
    category: 'sides',
    name: 'ONION RINGS',
    description: 'Crispy golden onion rings.',
    price: 6.90,
    image: '/images/onion-rings.jpeg',
  },
  {
    id: 'cheese',
    category: 'extras',
    name: 'EXTRA CHEESE',
    description: 'Add an extra layer of melted cheese.',
    price: 2.00,
    image: '/images/extra-cheese.jpeg',
  },
  {
    id: 'bacon-extra',
    category: 'extras',
    name: 'EXTRA BACON',
    description: 'More smoky and crispy bacon.',
    price: 2.50,
    image: '/images/bacon-extra.jpeg',
  },
]

// The three burgers shown in the "Crowd Favorites" section, in display order.
export const bestSellerIds = ['classic', 'bacon', 'chicken']

export function getProductById(id) {
  return products.find((product) => product.id === id)
}
