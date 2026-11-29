
import { Link } from "react-router-dom";
import "./Deals.css";

const deals = [
  {
    title: "Web Development Course",
    oldPrice: "$50",
    newPrice: "$25",
    discount: "50% OFF",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    title: "UI/UX Design Course",
    oldPrice: "$40",
    newPrice: "$20",
    discount: "50% OFF",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    title: "Python Programming",
    oldPrice: "$44",
    newPrice: "$22",
    discount: "50% OFF",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
  },
];

function Deals() {
  return (
    <section className="deals-section">
      <div className="deals-heading">
        <h1>Special Deals & Offers</h1>
        <p>Improve your skills with our special discounted courses.</p>
      </div>

      <div className="deals-container">
        {deals.map((deal, index) => (
          <div className="deal-card" key={index}>
            <div className="discount-badge">{deal.discount}</div>

            <img src={deal.image} alt={deal.title} />

            <div className="deal-info">
              <h3>{deal.title}</h3>

              <div className="deal-price">
                <span className="old-price">{deal.oldPrice}</span>
                <span className="new-price">{deal.newPrice}</span>
              </div>

              <Link to="/register" className="deal-btn">
                Get This Deal
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Deals;
