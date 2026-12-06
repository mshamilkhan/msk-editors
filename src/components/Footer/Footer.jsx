import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footerContainer}>
    <div className={styles.footerContentGrid}>
      <div className={styles.footerLogoColumn}>
        <img src="logo.png" alt="MSK Editors" className={styles.footerLogo} />
        <p className={styles.logoContact}>+92-3091543115</p>
      </div>

      <div className={styles.footerColumn}>
        <h4 className={styles.footerHeading}>Pages</h4>
        <ul className={styles.footerList}>
          <li>
            <a href="#" className={styles.footerLink}>Home</a>
          </li>
          <li>
            <a href="#" className={styles.footerLink}>Services</a>
          </li>
          <li>
            <a href="#" className={styles.footerLink}>About Us</a>
          </li>
          <li>
            <a href="#" className={styles.footerLink}>Contact Us</a>
          </li>
          <li>
            <a href="#" className={styles.footerLink}>Blogs</a>
          </li>
        </ul>
      </div>

      <div className={styles.footerColumn}>
        <h4 className={styles.footerHeading}>Contact</h4>
        <ul className={styles.footerList}>
          <li>+92-3091543115</li>
          <li>contact@mskeditors.com</li>
          <li>@mskeditors</li>
          <li>MSK Editors Office Motra,EMANS Educational System Scool, Sialkot</li>
        </ul>
      </div>

      <div className={styles.footerColumn}>
        <h4 className={styles.footerHeading}>Blogs</h4>
        <ul className={styles.footerList}>
          <li>{" Graphic Designing"}</li>
          <li>How we help to get customers</li>
          <li>Who is Shamil</li>
          <li>Social Media Management</li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
