import React, { useState } from 'react';

const coffeeItems = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Rich and bold espresso shot',
    price: 2.5,
    image:
      './public/e.jpg',
  },
  {
    id: 2,
    name: 'Cappuccino',
    description: 'Creamy milk foam with a shot of espresso',
    price: 3.75,
    image:
      './public/c.jpg',
  },
  {
    id: 3,
    name: 'Latte',
    description: 'Smooth espresso with steamed milk',
    price: 4.0,
    image:
      './public/l.jpg',
  },
  {
    id: 4,
    name: 'Mocha',
    description: 'Chocolatey espresso drink with steamed milk',
    price: 4.5,
    image:
      './public/m.jpg',
  },
  {
    id: 5,
    name: 'Cookie',
    description: 'Packed with rich, gooey chocolate chips and baked to golden perfection',
    price: 2.0,
    image:
      './public/cookie.jpg',
  },
  {
    id: 6,
    name: 'Croissant',
    description: 'Experience the rich aroma and buttery flavor of our flaky crescent pastry',
    price: 3.00,
    image:
      './public/cro.jpg',
  },
  {
    id: 7,
    name: 'Muffin',
    description: 'packed with chocolate chips and blueberries',
    price: 2.50,
    image:
      './public/muffins.avif',
  },
  {
    id: 8,
    name: 'Hot Chocolate',
    description: 'Steamed milk combined with rich cocoa, finished with a generous dollop of whipped cream and a chocolate drizzle',
    price: 4.00,
    image:
      './public/hot.jpg',
  },
];

function Menu() {
  const [cart, setCart] = useState([]);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const addToCart = (item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...currentCart, { ...item, quantity: 1 }];
    });
    setCheckoutMessage('');
  };

  const removeFromCart = (itemId) => {
    setCart((currentCart) => currentCart.filter((cartItem) => cartItem.id !== itemId));
  };

  const decrementItem = (itemId) => {
    setCart((currentCart) =>
      currentCart
        .map((cartItem) =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: Math.max(cartItem.quantity - 1, 0) }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      setCheckoutMessage('Add items to the cart before checkout.');
      return;
    }
    setCheckoutMessage(`Checkout complete! Total: $${totalPrice.toFixed(2)}`);
    setCart([]);
  };

  return (
    <section id="menu" className="">
    <section id="menu1" className=" p-20 bg-[#FFF8F0] min-h-162.5">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <p className="text-sm text-black font-semibold uppercase tracking-wide mb-2">Fresh roasted coffee</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Coffee Menu</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Explore our flavorful coffee selection, add your favorites to the cart, and checkout quickly.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4 mb-10">
          {coffeeItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
              <div className="h-40 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-xs mb-3">{item.description}</p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-lg font-bold text-black">${item.price.toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="inline-flex items-center justify-center rounded-full bg-[#558467] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#5e4d31] focus:outline-none"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="bg-[#558467] rounded-3xl shadow-lg p-6">
            <h3 className="text-3xl font-bol  text-gray-900 mb-4">Your Cart</h3>
            {cart.length === 0 ? (
              <div className="text-center py-20 rounded-3xl border border-dashed border-gray-300">
                <p className="text-black">Your cart is empty. Add a few favorites to get started.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold text-black">{item.name}</h4>
                      <p className="text-black text-sm">${item.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => decrementItem(item.id)}
                        className="h-10 w-10 rounded-full  text-gray-800 hover:bg-gray-200"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        -
                      </button>
                      <span className="min-w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => addToCart(item)}
                        className="h-10 w-10 rounded-full  text-black hover:bg-gray-200"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="mt-2 text-sm text-black hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className="bg-white rounded-3xl shadow-lg p-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Checkout</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-gray-700">
                <span>Items</span>
                <span>{cart.reduce((count, item) => count + item.quantity, 0)}</span>
              </div>
              <div className="flex items-center justify-between text-gray-700">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="rounded-3xl bg-gray-100 p-4 text-gray-700">
                <p className="text-sm">Shipping and taxes calculated at checkout.</p>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full rounded-3xl bg-[#558467] py-3 text-white font-semibold transition hover:bg-[#33503e]"
              >
                Complete Checkout
              </button>
              {checkoutMessage && (
                <p className="text-sm text-center text-[#558467]">{checkoutMessage}</p>
              )}
            </div>
          </aside>
        </div>
      </div>
      </section>
    </section>
  );
}

export default Menu;
