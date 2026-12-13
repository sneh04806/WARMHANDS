import React from "react";
import Navbar from "../components/Navbar";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <p className="tagline">SPREAD WARMTH THIS WINTER</p>

          <h1>
            Share Warmth,
            <br />
            Spread Hope.
          </h1>

          <p className="hero-description">
            Your unused winter clothes can bring warmth
            and happiness to someone who needs them.
          </p>
          <img
          src="/images/winter.jpg"
          alt="Winter donation"
          className="hero-image"
          />

          <div className="hero-buttons">
            <button>Donate Now</button>
            <button className="secondary-button">
              Request Help
            </button>
          </div>
        </div>
      </section>
      <section className="how-it-works">
  <h2>How WarmHands Works</h2>
  <p className="section-description">
    Three simple steps to spread warmth this winter.
  </p>

  <div className="steps-container">

    <div className="step-card">
      <div className="step-icon">🧥</div>
      <h3>1. Donate</h3>
      <p>Share your unused winter clothes and blankets.</p>
    </div>

    <div className="step-card">
      <div className="step-icon">🤝</div>
      <h3>2. Connect</h3>
      <p>Connect with people who need winter essentials.</p>
    </div>

    <div className="step-card">
      <div className="step-icon">❤️</div>
      <h3>3. Spread Warmth</h3>
      <p>Help someone stay warm and comfortable.</p>
    </div>

  </div>
</section>
<section className="why-warmhands">
  <h2>Why Choose WarmHands?</h2>

  <p className="section-description">
    Together, we can make winter warmer for everyone.
  </p>

  <div className="why-container">

    <div className="why-card">
      <span>🌍</span>
      <h3>Community Support</h3>
      <p>
        Bring donors and people in need together
        through one platform.
      </p>
    </div>

    <div className="why-card">
      <span>❤️</span>
      <h3>Make a Difference</h3>
      <p>
        Every blanket, jacket and sweater
        can help someone stay warm.
      </p>
    </div>

    <div className="why-card">
      <span>🤝</span>
      <h3>Easy Connections</h3>
      <p>
        Make donating and requesting winter
        essentials simple.
      </p>
    </div>

  </div>
</section>
{/* Featured Donations */}
<section className="featured-donations">
  <h2>Featured Donations</h2>

  <p className="section-description">
    Every small contribution can bring warmth
    to someone's life.
  </p>

  <div className="donation-cards">

    <div className="donation-card">
      <div className="donation-icon">🧣</div>
      <h3>Warm Blankets</h3>
      <p>Help keep someone warm during chilly winter nights.</p>
      <button>Donate Now</button>
    </div>

    <div className="donation-card">
      <div className="donation-icon">🧥</div>
      <h3>Winter Clothes</h3>
      <p>Share jackets, sweaters and other warm clothing.</p>
      <button>Donate Now</button>
    </div>

    <div className="donation-card">
      <div className="donation-icon">🧤</div>
      <h3>Warm Accessories</h3>
      <p>Donate scarves, gloves and woollen caps.</p>
      <button>Donate Now</button>
    </div>

  </div>
</section>
{/* Our Impact */}
<section className="our-impact">
  <h2>Together, We Can Make a Difference</h2>

  <p>
    Every donation is a step towards a warmer,
    kinder and more caring community.
  </p>

  <div className="impact-cards">
    <div>
      <h3>Warmth</h3>
      <p>Helping people stay warm in winter.</p>
    </div>

    <div>
      <h3>Kindness</h3>
      <p>Bringing communities together through giving.</p>
    </div>

    <div>
      <h3>Hope</h3>
      <p>Making support easier to find and share.</p>
    </div>
  </div>
</section>
{/* Call to Action */}
<section className="home-cta">
  <h2>Be Someone's Reason to Smile</h2>

  <p>
    Your unused winter essentials can make
    someone's winter a little warmer.
  </p>

  <div className="cta-buttons">
    <button onClick={() => window.location.href = "/donate"}>
      Donate Items
    </button>

    <button onClick={() => window.location.href = "/request"}>
      Request Help
    </button>
  </div>
</section>
{/* Footer */}
<footer className="home-footer">
  <h2>WarmHands</h2>

  <p>Sharing warmth. Spreading hope.</p>

  <div className="footer-links">
    <a href="/">Home</a>
    <a href="/browse">Browse Donations</a>
    <a href="/about">About</a>
    <a href="/login">Login</a>
  </div>

  <p className="copyright">
    © 2026 WarmHands. All rights reserved.
  </p>
</footer>
    </>
  );
}

export default Home;