import { useNavigate } from "react-router-dom";
import styles from "./LocationPopup.module.css";

import icon91 from "../../../assets/icons/91.png";
import icon95 from "../../../assets/icons/95.png";
import iconDiesel from "../../../assets/icons/diesel.png";

import directionIcon from "../../../assets/icons/direction-btn.svg";

import carWashIcon from "../../../assets/icons/car-wash.svg";
import atmIcon from "../../../assets/icons/atm.svg";
import chargingStnIcon from "../../../assets/icons/charging-stn.svg";
import coffeeIcon from "../../../assets/icons/coffee.svg";
import restroomsIcon from "../../../assets/icons/restrooms.svg";

export default function LocationPopup({ station }) {
  const navigate = useNavigate();

  if (!station) return null;

  const handleDirectionsClick = (e) => {
    e.stopPropagation();

    let destination = "";

    if (station.lat != null && station.lng != null) {
      destination = `${station.lat},${station.lng}`;
    } else if (station.address) {
      destination = encodeURIComponent(station.address);
    } else {
      return;
    }

    const url = `https://www.google.com/maps/dir/?api=1&origin=Current+Location&destination=${destination}&travelmode=driving`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const heroImage =
    station.image ||
    "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80";

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={heroImage} alt={station.name} className={styles.heroImage} />
      </div>

      <div className={styles.infoPill}>
        <span>Near you</span>
        <span className={styles.separator}>|</span>
        <span>{station.distance || "8.4km away"}</span>
        <span className={styles.separator}>|</span>
        <span>{station.status || "Open now"}</span>
        <span className={styles.dropdown}>▼</span>
      </div>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{station.name}</h3>

          <button
            className={styles.directionButton}
            type="button"
            onClick={handleDirectionsClick}
            aria-label={`Get directions to ${station.name}`}
          >
            <img
              src={directionIcon}
              alt="Directions"
              className={styles.directionIcon}
            />
          </button>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaIcon}>📍</span>
          <p className={styles.address}>{station.address}</p>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaIcon}>⌕</span>
          <p className={styles.phone}>{station.phone}</p>
        </div>

        <div className={styles.priceRow}>
          <div className={styles.priceBox}>
            <img src={icon91} alt="91 fuel" className={styles.fuelIcon} />
            <span className={styles.price}>{station.price91}</span>
          </div>

          <div className={styles.priceBox}>
            <img src={icon95} alt="95 fuel" className={styles.fuelIcon} />
            <span className={styles.price}>{station.price95}</span>
          </div>

          <div className={styles.priceBox}>
            <img src={iconDiesel} alt="Diesel" className={styles.fuelIcon} />
            <span className={styles.price}>{station.priceD}</span>
          </div>
        </div>

        <div className={styles.servicesSection}>
          <p className={styles.servicesTitle}>Services:</p>

          <div className={styles.iconRow}>
            <img src={carWashIcon} alt="Car wash" className={styles.serviceIcon} />
            <img src={atmIcon} alt="ATM" className={styles.serviceIcon} />
            <img src={chargingStnIcon} alt="EV charging" className={styles.serviceIcon} />
            <img src={coffeeIcon} alt="Coffee" className={styles.serviceIcon} />
            <img src={restroomsIcon} alt="Restrooms" className={styles.serviceIcon} />
          </div>
        </div>

        <div className={styles.statusBlock}>
          <div className={styles.statusRowTop}>
            <span className={styles.busyNow}>Busy Now</span>
          </div>

          <div className={styles.statusRowMiddle}>
            <div className={styles.dots}>
              <span className={`${styles.dot} ${styles.dotRed}`}></span>
              <span className={`${styles.dot} ${styles.dotRed}`}></span>
              <span className={`${styles.dot} ${styles.dotRed}`}></span>
              <span className={`${styles.dot} ${styles.dotRed}`}></span>
              <span className={`${styles.dot} ${styles.dotGrey}`}></span>
            </div>
          </div>

          <div className={styles.statusRowBottom}>
            <div className={styles.openLeft}>
              <span className={`${styles.dot} ${styles.dotGreen}`}></span>
              <span className={styles.openNow}>Open Now</span>
            </div>

            <span className={styles.quiteBusy}>Quite Busy</span>
          </div>
        </div>

        <button
          className={styles.moreInfoButton}
          type="button"
          onClick={() =>
            navigate("/station-info", { state: { station } })
          }
        >
          More information
        </button>
      </div>
    </article>
  );
}