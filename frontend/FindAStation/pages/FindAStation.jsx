import { useEffect, useState } from "react";
import styles from "./FindAStation.module.css";
import Map from "./components/Map";
import StationCard from "./components/StationCard";
import FindAStationSearchBar from "./components/FindAStationSearchBar";
import ShareTank from "./components/ShareTank";
import FindAStationHeader from "./components/FindAStationHeader";
import FindAStationFooter from "./components/FindAStationFooter";
import FilterPanel from "./components/FilterPanel";
import LocationPopup from "./components/LocationPopup";

export default function FindAStation() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("nearest");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedStation, setSelectedStation] = useState(null);
  const [showLocationPopup, setShowLocationPopup] = useState(false);

  const [filters, setFilters] = useState({
    fuelType: [],
    services: [],
    stationType: [],
    maxDistance: 2000,
  });

  const [userLocation, setUserLocation] = useState(null);
  const [isLocationActive, setIsLocationActive] = useState(false);

  useEffect(() => {
    const fetchStations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5050/api/stations");

        if (!response.ok) {
          throw new Error("Failed to fetch stations");
        }

        const data = await response.json();
        setStations(data);
      } catch (err) {
        console.error("Error fetching stations:", err);
        setError("Could not load stations.");
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, []);

  const filteredStations = stations.filter((station) => {
    const query = searchTerm.toLowerCase();

    const matchesSearch =
      (station.name || "").toLowerCase().includes(query) ||
      (station.city || "").toLowerCase().includes(query);

    const matchesDistance =
      filters.maxDistance === 2000 ||
      parseFloat(station.distance) <= filters.maxDistance;

    const matchesFuelType =
      filters.fuelType.length === 0 ||
      filters.fuelType.some((fuel) => {
        if (fuel === "91") return Boolean(station.price91);
        if (fuel === "95") return Boolean(station.price95);
        if (fuel === "diesel") return Boolean(station.priceD);
        return false;
      });

    const matchesServices =
      filters.services.length === 0 ||
      filters.services.every((service) => station.services?.includes(service));

    const matchesStationType =
      filters.stationType.length === 0 ||
      filters.stationType.some((type) => {
        if (type === "evCharging") return station.evCharging === true;
        if (type === "truckStop") return station.truckStop === true;
        if (type === "serviceStation") return station.serviceStation === true;
        return false;
      });

    return (
      matchesSearch &&
      matchesDistance &&
      matchesFuelType &&
      matchesServices &&
      matchesStationType
    );
  });

  const sortedStations = [...filteredStations].sort((a, b) => {
    if (sortOption === "nearest") {
      return parseFloat(a.distance) - parseFloat(b.distance);
    }
    if (sortOption === "price") {
      return parseFloat(a.price91) - parseFloat(b.price91);
    }
    if (sortOption === "name") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  const clearFilters = () => {
    setFilters({
      fuelType: [],
      services: [],
      stationType: [],
      maxDistance: 2000,
    });
  };

  const handleUseCurrentLocation = () => {
    setShowLocationPopup(true);

    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setIsLocationActive(true);
        setSelectedStation(null);
      },
      (error) => {
        console.log("Location error:", error);
        setUserLocation(null);
        setIsLocationActive(false);
        setSelectedStation(null);
      }
    );
  };

  const handleAllowLocation = () => {
    setShowLocationPopup(false);
  };

  const handleOnlyThisTime = () => {
    setShowLocationPopup(false);
  };

  const handleDenyLocation = () => {
    setShowLocationPopup(false);
    setUserLocation(null);
    setIsLocationActive(false);
    setSelectedStation(null);
  };

  return (
    <>
      <FindAStationHeader />

      <main className={styles.page}>
        <FindAStationSearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          stations={sortedStations}
          onOpenFilters={() => setIsFilterOpen(true)}
          onUseCurrentLocation={handleUseCurrentLocation}
        />

        <section className={styles.resultsLayout}>
          <aside className={styles.stationList}>
            <div className={styles.sortRow}>
              <label className={styles.sortLabel}>Sort by:</label>

              <select
                className={styles.sortSelect}
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="nearest">Nearest</option>
                <option value="price">Lowest price</option>
                <option value="name">Station name</option>
              </select>
            </div>

            <div className={styles.stationCards}>
              {loading ? (
                <p>Loading stations...</p>
              ) : error ? (
                <p>{error}</p>
              ) : sortedStations.length === 0 ? (
                <p>No stations found</p>
              ) : (
                sortedStations.map((station) => (
                  <StationCard
                    key={station.id}
                    station={station}
                    onSelect={() => setSelectedStation(station)}
                    isSelected={selectedStation?.id === station.id}
                  />
                ))
              )}
            </div>
          </aside>

          <div className={styles.mapContainer}>
            <Map
              stations={sortedStations}
              selectedStation={selectedStation}
              onSelectStation={setSelectedStation}
              userLocation={userLocation}
              isLocationActive={isLocationActive}
            />

            {isFilterOpen && (
              <FilterPanel
                filters={filters}
                setFilters={setFilters}
                onClose={() => setIsFilterOpen(false)}
                onClear={clearFilters}
              />
            )}
          </div>
        </section>

        <ShareTank />
      </main>

      {showLocationPopup && (
        <LocationPopup
          onAllow={handleAllowLocation}
          onOnlyThisTime={handleOnlyThisTime}
          onDeny={handleDenyLocation}
        />
      )}

      <FindAStationFooter />
    </>
  );
}