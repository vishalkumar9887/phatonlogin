import React from "react";
import "./LoginPage.css";
import '@fortawesome/fontawesome-free/css/all.min.css'; // Add this if not already

function LoginPage() {
  return (
    <>
      <header>
        <div className="logo">Phaton</div>
        <div className="signup">
          Don't have an account? <a href="#">Sign Up</a>
        </div>
      </header>
      <div className="container">
        <div className="left-section">
          <img src="image1.jpeg" alt="welcome illustration" />
        </div>
        <div className="right-section">
          <div className="login-box">
            <h1>Welcome Back!</h1>
            <p>Sign in to your account to continue</p>
            <form>
              <div className="form-group">
                <h4 className="typeo">Email</h4>
                <input type="email" placeholder="Enter your email" required />
              </div>
              <div className="form-group">
                <h4 className="typeo">Password</h4>
                <input type="password" placeholder="Enter your password" required />
              </div>
              <div className="form-options">
                <label>
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#">Forgot password?</a>
              </div>
              <button type="submit" className="login-btn">
                Sign In
              </button>
            </form>
            <div className="divider">Or</div>
            <div className="social-login">
              <div className="social-btn facebook">
                <i className="fab fa-facebook-f" />
              </div>
              <div className="social-btn linkedin">
                <i className="fab fa-linkedin-in" />
              </div>
              <div className="social-btn google">
                <i className="fab fa-google" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginPage;