import { FaEuroSign } from 'react-icons/fa';
import css from './CartsCars.module.css';

interface CartsCarsProps {
  price: number;
  brand: string;
  model: string;
  image: string;
}

const CartsCars = ({ price, brand, model, image }: CartsCarsProps) => {
  return (
    <div>
      <h2>{brand}</h2>
      <br />
      <p>{model}</p>
      <p>
        {price}
        <FaEuroSign className={css.icon} />
      </p>
      <img src={image} alt={model} width={800} height={500} />
    </div>
  );
};
export default CartsCars;
