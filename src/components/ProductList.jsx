import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../features/CartSlice.jsx';

const products = [
  {
    id: 1,
    name: 'Snake Plant',
    category: 'Indoor Plants',
    price: 15,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b18?auto=format&fit=crop&w=600&q=80',
    description: 'A low-maintenance indoor plant that helps purify the air.',
  },
  {
    id: 2,
    name: 'Peace Lily',
    category: 'Indoor Plants',
    price: 18,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
    description: 'A beautiful indoor plant with elegant white flowers.',
  },
  {
    id: 3,
    name: 'Aloe Vera',
    category: 'Succulents',
    price: 12,
    image: 'https://images.unsplash.com/photo-1596547619652-9cf5d8e7ebc1?auto=format&fit=crop&w=600&q=80',
    description: 'A useful succulent plant known for its soothing gel.',
  },
  {
    id: 4,
    name: 'Echeveria',
    category: 'Succulents',
    price: 10,
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=80',
    description: 'A compact succulent with attractive rosette-shaped leaves.',
  },
  {
    id: 5,
    name: 'Rose Plant',
    category: 'Flowering Plants',
    price: 20,
    image: 'https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&w=600&q=80',
    description: 'A classic flowering plant that adds beauty and fragrance.',
  },
  {
    id: 6,
    name: 'Hibiscus',
    category: 'Flowering Plants',
    price: 22,
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80',
    description: 'A tropical flowering plant with bright and colorful blooms.',
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const categories = [...new Set(products.map((product) => product.category))];

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  return (
    <section className="product-list">
      <h1>Plant Shop Products</h1>
      <p className="product-intro">
        Browse our collection of beautiful plants and add your favorites to the cart.
      </p>

      {categories.map((category) => (
        <div key={category}>
          <h2 className="category-title">{category}</h2>
          <div className="products-grid">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <div className="product-card" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <p className="price">${product.price}</p>
                  <button
                    onClick={() => dispatch(addItem(product))}
                    disabled={isInCart(product.id)}
                  >
                    {isInCart(product.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default ProductList;
