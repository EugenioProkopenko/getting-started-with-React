// src/App.tsx
import { PiAndroidLogo } from 'react-icons/pi';

import Books from '../Book/Book';
import CartsCars from '../CartsCars/CartsCars';
import Product from '../Product/Product';
import data from '../../assets/cartsCars.json';

export default function App() {
  return (
    <>
      <h2>
        <PiAndroidLogo />
        Samcing 1
      </h2>
      <h3>Samcing 2</h3>
      {data.map(item => (
        <CartsCars
          key={item.id}
          brand={item.brand}
          model={item.model}
          price={item.price}
          image={item.image}
        />
      ))}

      {Books()}
      <h1>Products</h1>

      <Product
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
        price={10.99}
      />
      <Product
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      />
      <Product
        name="Buenas noches"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      />
    </>
  );
}
