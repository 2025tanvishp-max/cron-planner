import "./Loader.css";
import logo from "../assets/juventus-logo.png";

function Loader() {
  return (
    <div className="loader">

      {/* Luxury Background */}
      <div className="loader-pattern"></div>
      <div className="loader-border"></div>

      {/* Floating Dust */}
      <div className="dust dust-1"></div>
      <div className="dust dust-2"></div>
      <div className="dust dust-3"></div>
      <div className="dust dust-4"></div>
      <div className="dust dust-5"></div>

      {/* Decorative Gold Threads */}
      <div className="gold-thread thread-left"></div>
      <div className="gold-thread thread-right"></div>

      {/* Floating Particles */}
      <div className="gold-particle p1"></div>
      <div className="gold-particle p2"></div>
      <div className="gold-particle p3"></div>

      {/* Venetian Sparkle */}
      <div className="sparkle">✦</div>

      {/* Light Rays */}
      <div className="light-rays"></div>

      {/* Logo Section */}
      <div className="loader-logo-wrap">

        <div className="star-left">★</div>
        <div className="star-right">★</div>

        <div className="gold-ring"></div>

        <img
          src={logo}
          alt="Juventus"
          className="loader-logo"
        />

      </div>

      {/* Main Text */}
      <div className="loader-text">
        <span className="forza">Forza</span>
        <span className="juve">Juve</span>
      </div>

      <div className="loader-line"></div>

      <div className="loader-symbol">
        ⚜
      </div>

      <div className="loader-est">
        TORINO • 1897
      </div>

      <div className="loader-product">
        CRON PLANNER
      </div>

      <div className="loader-status">
        PREPARAZIONE...
      </div>

      {/* Progress Bar */}
      <div className="progress-track">
        <div className="progress-shimmer"></div>
      </div>

    </div>
  );
}

export default Loader;