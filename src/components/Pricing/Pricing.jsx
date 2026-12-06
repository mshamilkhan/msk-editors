import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Pricing.module.css";
import PlanIcon from "./PlanIcon";
import PaymentModal from "./PaymentModal";
import diamondIcon from "../../assets/diamond.png";

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);
  // The payment modal is wired up but not opened anywhere yet (all buttons link to /booknow)
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState({ plan: "Free", amount: 0 });

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = "auto";
  };

  const toggleBilling = () => {
    setIsYearly(!isYearly);
  };

  return (
      <>
        <div className={styles.pricingSplitBackground}>
          <div className={styles.pricingContainer}>
            <div className={styles.pricingHeader}>
              <Link to="/booknow">
                <button className={styles.transparentBtn}>Enjoy Free</button>
              </Link>
              <h2>Our Pricing</h2>
              <p>Get started with exploring MSK Editors</p>
              <div className={styles.pricingToggle}>
                <span>Pay monthly</span>
                <div className={styles.toggleSwitch}>
                  <input
                    type="checkbox"
                    id="pricing-toggle"
                    checked={isYearly}
                    onChange={toggleBilling}
                  />
                  <label htmlFor="pricing-toggle" />
                </div>
                <span>
                  {"Pay yearly "}
                  <br /> <small>Save up to 20%</small>
                </span>
              </div>
            </div>
            <div className={styles.pricingCards}>
              <div className={`${styles.card} ${styles.freePlan}`}>
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <h3>Essential Yield</h3>
                    <PlanIcon circleSize={30} circleColor="rgba(0, 149, 205, 1)" />
                  </div>
                  <h4>
                    {isYearly ? "$4800" : "$499"}{" "}
                    <small>
                      {"/ "}
                      {isYearly ? "year" : "month"}
                    </small>
                  </h4>
                  <p>Get started with exploring MSK Editors Budget Friendly.</p>
                  <ul>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        {"8 Social Media Static Post OR 4 reels "}
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        1 Reel
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Google Business Management
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Free Website (Soon this offer will get finish)
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Free Hosting
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Social Media Posting
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Profiles Audit
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Profiles Optimisation
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        1 time SEO
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Monthly Analytics
                      </div>
                    </li>
                  </ul>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Link to="/booknow">
                    <button>Buy Now</button>
                  </Link>
                </div>
              </div>
              <div
                className={`${styles.card} ${styles.proPlan}`}
                style={{
                  border: "3px solid white",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <h3>Growth Portfolio</h3>
                    <img src={diamondIcon} alt="diamond" />
                  </div>
                  <h4>
                    {isYearly ? "$9600" : "$999"}{" "}
                    <small
                      style={{
                        color: "white",
                      }}
                    >
                      {"/ "}
                      {isYearly ? "year" : "month"}
                    </small>
                  </h4>
                  <p
                    style={{
                      borderBottom: "2px solid white",
                    }}
                  >
                    Get started with Business Premium plan
                  </p>
                  <ul>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        {"15 Social Media static Post OR 7 reels "}
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        2 Reel
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Google Business Management
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        15 Google Business Posts
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Free Website
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Free Hosting
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Social Media Posting
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Social Media Engagement
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Profiles Audit
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Profiles Optimisation
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Weekly SEO
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Monthly Analytics
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(0, 149, 205, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        4 blogs
                      </div>
                    </li>
                  </ul>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Link to="/booknow">
                    <button>Buy Now</button>
                  </Link>
                </div>
              </div>
              <div className={`${styles.card} ${styles.basicPlan}`}>
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <h3>Market Dominance</h3>
                    <PlanIcon circleSize={30} circleColor="rgba(211, 159, 25, 1)" />
                  </div>
                  <h4>
                    {isYearly ? "$19200" : "$1999"}{" "}
                    <small>
                      {"/ "}
                      {isYearly ? "year" : "month"}
                    </small>
                  </h4>
                  <p>Make your Business a Brand</p>
                  <ul>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        {"30 Social Media Static Post OR 15 reels "}
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        4 Reel
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Google Business Management
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        30 Google Business Posts
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Free Website
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Free Hosting
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Social Media Posting
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Social Media Engagement
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Profiles Audit
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Profiles Optimisation
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Weekly SEO
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Monthly Analytics
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        8 blogs
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        AI Agents Integration
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Business Automation
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        1:1 Consultancy
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Dedicated Full Time Person for SMM
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Influencer Collaborations
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Webinars Management
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Marketing Ads Campaigns
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Email Marketing
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Google Ads
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        SEO, GEO, AEO
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        1st Page Google Rank Guarantee
                      </div>
                    </li>
                    <li>
                      <PlanIcon circleColor=" rgba(154, 120, 9, 1)" />
                      <div
                        style={{
                          flex: "1",
                        }}
                      >
                        Priority Support
                      </div>
                    </li>
                  </ul>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <Link to="/booknow">
                    <button>Buy Now</button>
                  </Link>
                </div>
              </div>
            </div>
            <Link to="/booknow">
              <button className={styles.trialButton}>Book My Subscription</button>
            </Link>
          </div>
          {showModal && (
            <PaymentModal plan={selectedPlan.plan} amount={selectedPlan.amount} onClose={closeModal} />
          )}
        </div>
      </>
  );
};

export default Pricing;
