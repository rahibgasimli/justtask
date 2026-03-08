const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card fade-in">
            <div className="product-image-container">
                <span className="product-category-badge">{product.category}</span>
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                />
            </div>

            <div className="product-info">
                <h3 className="product-name" title={product.name}>
                    {product.name}
                </h3>

                <div className="product-footer">
                    <div className="product-price">
                        <span className="product-price-symbol">₼</span>
                        {product.price}
                    </div>

                    <button
                        className="add-to-cart-btn"
                        onClick={() => onAddToCart(product)}
                        aria-label={`Səhifəyə əlavə et: ${product.name}`}
                    >
                        <svg
                            className="btn-icon"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Səbətə at
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;