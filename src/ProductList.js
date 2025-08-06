import { products } from './products';
import "./ProductList.css";

const ProductList = () => {
    return (
        <div className="product-list">
            {products.map(({ id, name, description, price }) => (
                <div className="product-card" key={id} data-testid="product-card">
                    <h2>{name}</h2>
                    <p>{description}</p>
                    <p className="price">${price.toLocaleString()}</p>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
