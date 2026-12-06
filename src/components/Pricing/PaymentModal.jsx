import { useState } from "react";
import "./PaymentModal.css";

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "Japan",
];

const isValidCardNumber = (value) => /^\d{16}$/.test(value);
const isValidMonth = (value) =>
  /^\d{2}$/.test(value) && parseInt(value) >= 1 && parseInt(value) <= 12;
const isValidYear = (value) =>
  /^\d{2}$/.test(value) && parseInt(value) >= new Date().getFullYear() % 100;
const isValidCvc = (value) => /^\d{3,4}$/.test(value);

const PaymentModal = ({ plan, amount, onClose }) => {
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [country, setCountry] = useState("");
  const [cvc, setCvc] = useState("");
  const [promoCode, setPromoCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidCardNumber(cardNumber)) {
      alert("Please enter a valid 16-digit card number.");
      return;
    }
    if (!isValidMonth(expMonth)) {
      alert("Please enter a valid expiration month (MM).");
      return;
    }
    if (!isValidYear(expYear)) {
      alert("Please enter a valid expiration year (YY).");
      return;
    }
    if (!isValidCvc(cvc)) {
      alert("Please enter a valid 3 or 4-digit CVC.");
      return;
    }
    if (!country) {
      alert("Please select a country.");
      return;
    }
    console.log({ name, cardNumber, expMonth, expYear, country, cvc, promoCode });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="payment-modal">
        <div className="modal-header">
          <button className="close-button" onClick={onClose}>
            X
          </button>
        </div>
        <div className="modal-body">
          <div className="form-container">
            <div className="payment-details">
              <h2>Payment Details</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name on card</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="texts"
                  />
                </div>
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    className="texts"
                  />
                </div>
                <div className="form-group expiration-group">
                  <div>
                    <label>Expiration Date (MM)</label>
                    <input
                      type="text"
                      placeholder="MM"
                      value={expMonth}
                      onChange={(e) => setExpMonth(e.target.value)}
                      required
                      className="texts"
                    />
                  </div>
                  <div>
                    <label>Expiration Date (YY)</label>
                    <input
                      type="text"
                      placeholder="YY"
                      value={expYear}
                      onChange={(e) => setExpYear(e.target.value)}
                      required
                      className="texts"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <select value={country} onChange={(e) => setCountry(e.target.value)} required>
                    <option value="">Select your country</option>
                    {countries.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>CVC</label>
                  <input
                    type="text"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    required
                    className="texts"
                  />
                </div>
                <button type="submit" className="pay-button">
                  Pay ${amount}
                </button>
              </form>
            </div>

            <div className="plan-summary">
              <h2>Try Threand 7 days for free</h2>
              <p className="plan-type">{plan}</p>
              <p className="plan-price">${amount}</p>
              <div className="promo-code-group">
                <label>
                  Enter Promo Code <span>(optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter Promo Code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="texts"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
