const ProductCard = ({ productInfo }) => {
  const { title, images, price, rating } = productInfo;
  return (
    <div className="product-card">
      <img className="product-img" alt={title} src={images[0]} />
      <h1 className="product-title ">{title}</h1>
      <p>
        Rs. {price} | ⭐{rating}
      </p>
    </div>
  );
};

export default ProductCard;
