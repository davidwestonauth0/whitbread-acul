import { FaLock, FaShoppingBag } from 'react-icons/fa'; // For bag and user icons (assuming you have react-icons installed)
import './Header.css'; // We'll create this CSS file

const TopBanner = () => {
  return (
    <header className="next-header">
      <div className="header-top">
        <div className="header-icons">
          <FaLock className="icon" />
        </div>
        <div className="header-logo">
          <img src="https://www.premierinn.com/content/dam/pi/websites/desktop/icons/brand/pi-logo-rest-easy.svg" alt="NEXT" className="logo" /> {/* Replace with your logo path */}
        </div>
        <div className="header-right">
          <span className="help-text">Help</span>
        </div>
      </div>
      <nav className="header-nav">
        {/* Navigation items can go here if needed, but the image shows a login section */}
      </nav>
    </header>
  );
};

export default TopBanner;