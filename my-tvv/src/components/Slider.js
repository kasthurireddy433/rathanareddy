import React, { useState } from "react";

function CardSlider() {
  const cards = [
    {
      id: 1,
      text1: <> <div className="fde">Financing</div>  Pay over time, interest-free.</>,
      text3: "When you choose to check out at Apple with Apple Card Monthly Installments.",
      img: "https://www.apple.com/v/watch/bs/images/overview/incentive/incentive_card__ed4ymox3k9ua_small_2x.jpg",
    },
    {
      id: 2,
      text1: <>  <div className="fde"Apple> Trade In </div> on a new Apple Watch with a trade‑in.</>,
      text3: <>Get credit toward your next Apple Watch when you trade in an eligible device.<sup>2</sup></>,
      img: "https://www.apple.com/v/watch/bs/images/overview/incentive/incentive_trade_in__dj8ydvx9fx4y_small_2x.jpg",
    },
    {
      id: 3,
      text1: <> <div className="fde">FDelivery and Pickup</div> Get your order quickly and easily.</>,
      text3: "Choose two‑hour delivery from an Apple Store, free delivery, or easy pickup options.",
      img: "https://www.apple.com/v/watch/bs/images/overview/incentive/incentive_delivery_and_pickup__ljtapj0ry7ey_small_2x.jpg",
    },
    {
      id: 4,
      text1: <> <div className="fde">Personal Setup</div> Make the most of your Apple Watch with an online session.</>,
      text3: "Talk one on one with a Specialist to set up your device and discover new features.",
      img: "https://www.apple.com/v/watch/bs/images/overview/incentive/incentive_personal_session__tc2rfkamj3ey_small_2x.jpg",
    },
    {
      id: 5,
      text1: <> <div className="fde"> Guided Video Shopping</div>Shop live with a Specialist.</>,
      text3: "Let us help you find what you need and answer all of your questions, one on one over video.",
      img: "https://www.apple.com/v/watch/bs/images/overview/incentive/incentive_support__dzrqlvvn1cia_small_2x.jpg",
    },
     {
      id: 6,
      text1: <> <div className="fde">Apple Store App </div> Explore a shopping experience designed around you.</>,
      text3: "Use the app to get a more personal way to shop.",
      img: "https://www.apple.com/v/watch/bs/images/overview/incentive/incentive_store_app__e1rh3xt10p6q_small_2x.jpg",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    if (current < cards.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prevSlide = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  return (
    <div style={{ width: "100%", overflow: "hidden", position: "relative" }}>
      <h2
        style={{
          
          marginBottom: "25px",
          fontSize: "clamp(24px, 5vw, 50Spx)",
          fontFamily:"SF Pro Display, SF Pro Icons, Helvetica Neue, Helvetica, Arial, sans-serif",
          fontWeight: "700",
          letterSpacing: ".004em",
          lineHeight: "1",
        }}
      >
        Why Apple is the best <br/>place to buy Apple Watch.
        <h3> <a href="https://www.apple.com/us/shop/goto/buy_watch">Shop Apple Watch > </a> </h3>
   </h2>

      <div
        style={{
          display: "flex",
          transition: "transform 0.5s ease",
          transform: `translateX(-${current * 320}px)`,
        }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            style={{
              minWidth: "300px",
              margin: "10px",
              padding: "20px",
              background: "#fff",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
            }}
             onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
          }}
          >
            <h1>{card.text1}</h1>
            {card.text3 && <p>{card.text3}</p>}

            {card.img && (
              <img
                src={card.img}
                alt={card.text1}
                style={{
                  width: "100%",
                  marginTop: "10px",
                  borderRadius: "8px",
                  height: "300px",
                  objectFit: "cover",
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{ paddingLeft: "70em", marginTop: "10px" }}>
        <button
          onClick={prevSlide}
          style={{
            background: "#fff",
            color: "black",
            borderColor: "black",
            fontSize: "15px",
            borderRadius: "30px",
            margin: "20px",
            padding: "8px 15px",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
        >
          &lt;
        </button>
        <button
          onClick={nextSlide}
          style={{
            background: "#fff",
            color: "black",
            borderColor: "black",
            fontSize: "15px",
            borderRadius: "30px",
            padding: "8px 15px",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
        >
          &gt;
        </button>
      </div>
    </div>
  );
}
export default CardSlider;
