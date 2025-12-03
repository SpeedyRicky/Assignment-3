import React from "react";
import dog from "../images/dog.jpg";
import girls from "../images/girls.webp.jpg";
import eggs from "../images/egg.png.jpg";
import mans from "../images/man.png.png";
import mountains from "../images/mountains.png.jpg";

function Index() {
  return (
    <div className="reactbody">
      <header className="topbar">
        <h1 className="brand">Benjamas</h1>
        <div className="top-actions">
          <button className="button primary">Add to cart</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-left">
          <h2>Samurai king Resting</h2>
          <p className="hero-description">
            Short product subtitle or tagline goes here.
          </p>
          <button className="button primary">ADD TO CART</button>

          <h3 className="about-title">About The Samurai King Resting</h3>
          <h4 className="category">Pets</h4>

          <h5 className="long-copy">
            So how did Latin become so incoherent? According to McClintock, a 15th
            century typesetter likely scrambled part of Cicero's De Finibus in
            order to provide placeholder text to mockup various fonts for a type specimen
            book. So how did the classical Latin become so incoherent? According
            to McClintock, a 15th century typesetter likely scrambled part of
            Cicero's De in order to provide placeholder text to mockup various
            fonts for a type specimen book. So how did the classical Latin become
            so incoherent.
          </h5>
        </div>

        <div className="hero-right">
          <img className="dog" src={dog} alt="Samurai King Resting" />
        </div>
      </section>

      <section className="gallery-section">
        <h2>Photography / Premium Photo</h2>

        <div className="gallery">
          <figure className="card">
            <img className="girl" src={girls} alt="girls" />
            <figcaption>
              <button className="button">ADD TO CART</button>
            </figcaption>
          </figure>

          <figure className="card">
            <img className="egg" src={eggs} alt="egg" />
            <figcaption>
              <button className="button">ADD TO CART</button>
            </figcaption>
          </figure>

          <figure className="card">
            <img className="egg" src={eggs} alt="egg duplicate" />
            <figcaption>
              <button className="button">ADD TO CART</button>
            </figcaption>
          </figure>

          <figure className="card">
            <img className="man" src={mans} alt="man" />
            <figcaption>
              <button className="button">ADD TO CART</button>
            </figcaption>
          </figure>

          <figure className="card">
            <img className="mountain" src={mountains} alt="mountains" />
            <figcaption>
              <button className="button">ADD TO CART</button>
            </figcaption>
          </figure>

          <figure className="card">
            <img className="mountain" src={mountains} alt="mountains duplicate" />
            <figcaption>
              <button className="button">ADD TO CART</button>
            </figcaption>
          </figure>
        </div>
      </section>

      <aside className="sidebar">
        <h3>Category</h3>
        <ul className="category-list">
          <li>people</li>
          <li>premium</li>
          <li>pets</li>
          <li>food</li>
          <li>landmarks</li>
          <li>cities</li>
          <li>nature</li>
        </ul>

        <h3>Price Range</h3>
        <ul className="price-list">
          <li>Lower than $20</li>
          <li>$20 - $100</li>
          <li>$100 - $200</li>
          <li>More than $200</li>
        </ul>
      </aside>
    </div>
  );
}

export default Index;