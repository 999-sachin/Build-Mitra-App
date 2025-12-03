import { useState } from 'react';
import logo from '../assets/logo.jpg';
import buildingImage from '../assets/building.png';

export const LoginPage = () => {
  // --- STATE MANAGEMENT ---
  const [activeView, setActiveView] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    loginEmail: '',
    loginPassword: '',
    signupName: '',
    signupEmail: '',
    signupPassword: '',
  });

  // --- FORM HANDLING ---
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  // --- STYLES ---
  // Simple fade-in animation for a smooth transition between views
  const animationStyle = { animation: 'fadeIn 0.5s' };
  // Keyframes and new style for the password icon button
  const styles = `
    @keyframes fadeIn { 
      from { opacity: 0; } 
      to { opacity: 1; } 
    }
    
    /* Style to position the button inside the input field */
    .password-icon-button {
      position: absolute;
      top: 50%;
      right: 5px; /* Adjust spacing from the right edge */
      transform: translateY(-50%);
      z-index: 100; /* Ensures the button is on top */
      border: none; /* Optional: remove border for a cleaner look */
      background: transparent; /* Optional: make background transparent */
    }
  `;

  return (
    <>
      <style>{styles}</style>
      {/* Main container with dark theme enabled to style all child components */}
      <div className="bg-dark text-light min-vh-100 d-flex flex-column align-items-center justify-content-center p-3" data-bs-theme="dark">

        {/* Header Section */}
        <div className="d-flex align-items-center mb-4">
          <div className="bg-light p-1 rounded-2 me-3">
            <img src={logo} alt="BuildMitra Logo" style={{ height: '40px', width: '40px' }} />
          </div>
          <span className="h1 fw-bold text-white mb-0">BuildMitra</span>
        </div>

        {/* Main Card Container for a clean, contained look */}
        <div className="card bg-body-tertiary border-0 shadow-lg rounded-4 col-11 col-md-8 col-lg-6 col-xl-4">
          <div className="card-body p-4 p-md-5">
            <img src={buildingImage} alt="Illustration" className="img-fluid w-50 mb-4 mx-auto d-block" />

            {/* Modern Toggle Switch using Bootstrap's Nav Pills */}
            <div className="nav nav-pills nav-fill mb-4">
              <button className={`nav-link ${activeView === 'login' ? 'active' : ''}`} onClick={() => setActiveView('login')}>Login</button>
              <button className={`nav-link ${activeView === 'signup' ? 'active' : ''}`} onClick={() => setActiveView('signup')}>Sign Up</button>
            </div>

            {activeView === 'login' ? (
              // --- LOGIN FORM ---
              <div style={animationStyle}>
                <p className="text-muted text-center mb-4">Please sign in to continue.</p>
                <form>
                  {/* Input for Email */}
                  <div className="form-group mb-3">
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="loginEmail"
                      placeholder="Email or Mobile No"
                      value={formData.loginEmail}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Input for Password (Updated for internal icon) */}
                  <div className="form-group position-relative mb-3">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-control form-control-lg"
                      id="loginPassword"
                      placeholder="Password"
                      value={formData.loginPassword}
                      onChange={handleInputChange}
                    />
                    <button type="button" className="btn btn-outline-secondary password-icon-button" onClick={() => setShowPassword(!showPassword)}>
                      <i className={`bi ${showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'}`}></i>
                    </button>
                  </div>
                  
                  {/* Remember Me & Forgot Password Links */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="rememberMe" />
                      <label className="form-check-label small" htmlFor="rememberMe">Remember Me</label>
                    </div>
                    <a href="#" className="small text-decoration-none">Forgot Password?</a>
                  </div>
                  
                  <button type="submit" className="btn btn-success btn-lg w-100 fw-bold rounded-pill">
                    Login
                  </button>
                </form>
              </div>
            ) : (
              // --- SIGN UP FORM ---
              <div style={animationStyle}>
                 <p className="text-muted text-center mb-4">Create your account to get started.</p>
                 <form>
                    {/* Input for Full Name */}
                    <div className="form-group mb-3">
                      <input type="text" className="form-control form-control-lg" id="signupName" placeholder="Full Name" />
                    </div>
                    {/* Input for Email */}
                     <div className="form-group mb-3">
                      <input type="email" className="form-control form-control-lg" id="signupEmail" placeholder="Email Address" />
                    </div>
                    {/* Input for Password (Updated for internal icon) */}
                    <div className="form-group position-relative mb-4">
                       <input type={showPassword ? 'text' : 'password'} className="form-control form-control-lg" id="signupPassword" placeholder="Create Password" />
                       <button type="button" className="btn btn-outline-secondary password-icon-button" onClick={() => setShowPassword(!showPassword)}>
                         <i className={`bi ${showPassword ? 'bi-eye-slash-fill' : 'bi-eye-fill'}`}></i>
                       </button>
                    </div>
                    
                    {/* Terms of Service Checkbox */}
                    <div className="form-check text-center mb-4">
                      <input className="form-check-input" type="checkbox" id="termsCheck" />
                      <label className="form-check-label small" htmlFor="termsCheck">
                        I agree to the <a href="#" className="text-decoration-none">Terms of Service</a>
                      </label>
                    </div>
                    
                    <button type="submit" className="btn btn-success btn-lg w-100 fw-bold rounded-pill">
                      Create Account
                    </button>
                 </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};