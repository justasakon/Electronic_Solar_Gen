import React from 'react';
import { product } from '../../data';
import './product.css';

const Product = () => {
  return (
    <div id='product'>
      {product.map((p, index) => (
        <div className='product_section' key={index}>
          <div className='image_container'>
            <img src={p.image} alt={p.description} />
          </div>
          <h2>{p.description}</h2>
          <p>Price: {p.price} FCFA</p>
        </div>
      ))}
    </div>
  );
};

export default Product;