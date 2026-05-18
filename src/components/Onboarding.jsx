import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import './Onboarding.css';

const Onboarding = ({ updateUserData, userData }) => {
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="onboarding-card glass-panel">
        <div className="onboarding-icon-container">
          <MapPin size={48} className="text-gradient" />
        </div>
        
        <h1 className="onboarding-title">Discover Your Path</h1>
        <p className="onboarding-subtitle">
          Let AI guide your educational and career journey based on your unique profile.
        </p>

        <form onSubmit={handleStart} className="onboarding-form">
          <div className="input-group">
            <label className="input-label" htmlFor="country">Where are you based?</label>
            <select 
              id="country" 
              className="input-field"
              value={userData.country}
              onChange={(e) => updateUserData({ country: e.target.value })}
            >
              <option value="Sri Lanka">Sri Lanka</option>
              <option value="India">India</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="United States">United States</option>
              <option value="Australia">Australia</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button type="submit" className="btn-primary start-btn mt-4">
            Start My Journey <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
