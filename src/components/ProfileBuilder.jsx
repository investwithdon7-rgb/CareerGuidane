import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Award, Heart, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import './ProfileBuilder.css';

const ProfileBuilder = ({ updateUserData, userData }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsAnalyzing(true);
      // Simulate AI Analysis delay
      setTimeout(() => {
        navigate('/guidance');
      }, 3000);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate('/');
  };

  if (isAnalyzing) {
    return (
      <div className="page-container align-center justify-center">
        <div className="analysis-state text-center animate-fade-in">
          <div className="pulse-circle">
            <Sparkles size={48} className="text-gradient" />
          </div>
          <h2 className="mt-4 text-2xl font-bold mb-2">Analyzing Your Profile</h2>
          <p className="text-secondary">Our AI is mapping out the best educational paths and scholarships for you in {userData.country}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="profile-card glass-panel">
        
        <div className="step-indicator">
          <div className={`step ${step >= 1 ? 'active' : ''}`}></div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}></div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}></div>
        </div>

        <button type="button" className="back-btn" onClick={handleBack}>
          <ArrowLeft size={20} /> Back
        </button>

        <form onSubmit={handleNext} className="profile-form mt-4">
          
          {step === 1 && (
            <div className="form-step animate-fade-in">
              <div className="step-header">
                <div className="icon-wrapper"><BookOpen size={24} /></div>
                <h2>Current Qualification</h2>
              </div>
              <p className="step-desc">What is your most recent educational milestone?</p>
              
              <div className="input-group">
                <label className="input-label">Qualification Level</label>
                <select 
                  className="input-field"
                  value={userData.qualification}
                  onChange={(e) => updateUserData({ qualification: e.target.value })}
                  required
                >
                  <option value="" disabled>Select Qualification</option>
                  <option value="O/L">G.C.E. Ordinary Level (O/L)</option>
                  <option value="A/L">G.C.E. Advanced Level (A/L)</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Degree">Undergraduate Degree</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {userData.qualification === 'A/L' && (
                <div className="input-group mt-3 animate-fade-in">
                  <label className="input-label">A/L Stream</label>
                  <select 
                    className="input-field"
                    onChange={(e) => updateUserData({ stream: e.target.value })}
                    required
                  >
                    <option value="" disabled>Select Stream</option>
                    <option value="Physical Science (Maths)">Physical Science (Maths)</option>
                    <option value="Biological Science">Biological Science</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Arts">Arts</option>
                    <option value="Technology">Technology</option>
                  </select>
                </div>
              )}

              {userData.qualification && (
                <div className="input-group mt-3 animate-fade-in">
                  <label className="input-label">
                    {userData.qualification === 'A/L' ? 'A/L Results (Subjects & Grades or Z-Score)' : 
                     userData.qualification === 'O/L' ? 'Best O/L Subjects & Grades' :
                     `${userData.qualification} Grade / GPA / Class`}
                  </label>
                  <textarea 
                    className="input-field"
                    rows="3"
                    placeholder={
                      userData.qualification === 'A/L' ? "e.g., Physics: B, Chemistry: C, Combined Maths: C (Z-Score: 1.2)" : 
                      userData.qualification === 'O/L' ? "e.g., Mathematics: A, Science: B, English: A" :
                      "e.g., GPA: 3.5, Second Class Upper, Pass..."
                    }
                    value={userData.results || ''}
                    onChange={(e) => updateUserData({ results: e.target.value })}
                    required
                  ></textarea>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="form-step animate-fade-in">
              <div className="step-header">
                <div className="icon-wrapper"><Award size={24} /></div>
                <h2>Additional Credentials</h2>
              </div>
              <p className="step-desc">List any extra courses, diplomas, or certifications you hold.</p>
              
              <div className="input-group">
                <textarea 
                  className="input-field"
                  rows="4"
                  placeholder="e.g., Diploma in English, Charted Accountancy Foundation, Certificate in IT..."
                  value={userData.certifications}
                  onChange={(e) => updateUserData({ certifications: e.target.value })}
                ></textarea>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step animate-fade-in">
              <div className="step-header">
                <div className="icon-wrapper"><Heart size={24} /></div>
                <h2>Your Interests</h2>
              </div>
              <p className="step-desc">What are you passionate about? What kind of work excites you?</p>
              
              <div className="input-group">
                <textarea 
                  className="input-field"
                  rows="4"
                  placeholder="e.g., I love building computers, I want to help people, I enjoy creative writing, I am interested in AI..."
                  value={userData.interests}
                  onChange={(e) => updateUserData({ interests: e.target.value })}
                  required
                ></textarea>
              </div>
            </div>
          )}

          <div className="form-actions mt-4">
            <button type="submit" className="btn-primary flex-center">
              {step === 3 ? 'Generate My Guide' : 'Next Step'} <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileBuilder;
