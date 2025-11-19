import React from "react";
import "./Featuredpage.css";
import Search from "../assets/search.png";
import Frame12 from "../assets/Frame 12.png";
import Location from "../assets/location.png";

const Featuredpage = () => {
  return (
    <div id="Featuredpage">
      <div className="Featured-pg">
        <div className="Featured-content">
          <div className="Featured-headings">
            <div className="Featured-heading-top">
              <h2>Featured Billboards</h2>
              <p>Prime location with maximum visibiltiy</p>
            </div>
            <div className="Featured-heading-bottom">
              <div className="Featured-heading-bottom-left">
                <img className="img" src={Search} alt="" />
                <input type="text" placeholder="Search by location" />
              </div>
              <div className="Featured-heading-bottom-right">
                <p>Price:</p>
                <select name="" id="">
                  <option value="">Low to High</option>
                  <option value="">High to Low</option>
                </select>
              </div>
            </div>
          </div>
          <div className="Featured-contents-grid">
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>
            <div className="Featured-contents-grid-product">
              <div className="product-img">
                <img src={Frame12} alt="" />
              </div>
              <div className="product-content">
                <div className="product-location">
                  <img src={Location} alt="" />
                  <p>
                    Lagos-Ibadan Expressway, Opposite Berger Bus Stop, Ojodu,
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="product-price">
                  <p>from: N850,000.00</p>
                </div>
                <div className="product-booking">
                  <button className="book-now">Book now</button>
                  <button className="learn-more">Learn more</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Featuredpage;
