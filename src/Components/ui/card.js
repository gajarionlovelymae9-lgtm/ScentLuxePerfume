import './card.css';

export default function Card({ image, name, brand, price }) {
  return (
    <div className="perfume-card">
      <div className="badge">New</div>
      <div className="image-container">
        <img src={image} alt={name} />
      </div>
      <div className="card-info">
        <p className="brand">{brand}</p>
        <h3>{name}</h3>
        <p className="price">₱{price}</p>
        <button className="add-btn">Add to Cart</button>
      </div>
    </div>
  );
}