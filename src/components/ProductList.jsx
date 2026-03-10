// Presentational Component: Only cares about props
const ProductCard = ({ title, price, thumbnail, category }) => (
  <div className="card product-card">
    <div className="image-wrapper">
      <img src={thumbnail} alt={title} />
    </div>
    <div className="card-content">
      <span className="category-tag">{category}</span>
      <h3>{title}</h3>
      <p className="price">{price} Galleons</p>
      <button className="magic-button">Add to Trunk</button>
    </div>
  </div>
);

const ProductList = ({ products }) => (
  <div className="grid">
    {products.map(product => (
      <ProductCard key={product.id} {...product} />
    ))}
  </div>
);

export default ProductList;