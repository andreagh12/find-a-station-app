import styles from "./FindAStationHeader.module.css";
import logo from "../../../assets/logos/z-logo.png";

export default function FindAStationHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.topContainer}>
        <div className={styles.logo}>
          <img src={logo} alt="Z Logo" />
        </div>

        <div className={styles.searchWrapper}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            className={styles.search}
            type="text"
            placeholder="Type to search..."
          />
        </div>

        <div className={styles.actionsContainer}>
          <button className={styles.personalButton}>For personal</button>
          <button className={styles.businessButton}>For business</button>
        </div>
      </div>

      <div className={styles.spacer}></div>

      <div className={styles.navContainer}>
        <nav className={styles.leftNav}>
          <a href="#">At the station</a>
          <a href="#">Rewards and Promotions</a>
          <a href="#">Z App</a>
        </nav>

        <nav className={styles.rightNav}>
          <a href="#">Locations</a>
          <a href="#">About Z</a>
        </nav>
      </div>
    </header>
  );
}