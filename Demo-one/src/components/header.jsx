import React from "react";

const Header = () => {
  return (
    <div className="body">
      <div className="header">
        <div className="logo">
          <img
            src="https://scontent.fpnh8-2.fna.fbcdn.net/v/t1.15752-9/520999739_768467705751418_8554767411962753885_n.jpg?stp=dst-jpg_s480x480_tt6&_nc_cat=100&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeHDIULXOBISj-U1y6FjwnwFAczNT6xIX4MBzM1PrEhfg3b3D_MOTCO9Dco4yTzm4bqQFcFvdjMiT1o_GGXJMzW1&_nc_ohc=04BrryO5ooYQ7kNvwH0Sagx&_nc_oc=AdnXB4l4FvvnOoyl4ykm_3Etsl_bE8uRVI453mKVPxEmy3Xxf2OvneYQIdO_-XeuA4A&_nc_zt=23&_nc_ht=scontent.fpnh8-2.fna&oh=03_Q7cD4AHfpexyuqpC9TPHl4xZ20Nf342WE0ll2ZkV9ocLZzOj6A&oe=697070D6"
            alt="Logo"
          />
        </div>
        <div className="nav">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Service</a>
          <a href="#">Contact</a>
          <a href="#">Info</a>
        </div>
      </div>
      <div className="middle"></div>
      <footer className="footer">
        <div className="footer-top">
          <div className="col">
            <div className="col-header">
              <img
                src="https://scontent.fpnh8-2.fna.fbcdn.net/v/t1.15752-9/520999739_768467705751418_8554767411962753885_n.jpg?stp=dst-jpg_s480x480_tt6&_nc_cat=100&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeHDIULXOBISj-U1y6FjwnwFAczNT6xIX4MBzM1PrEhfg3b3D_MOTCO9Dco4yTzm4bqQFcFvdjMiT1o_GGXJMzW1&_nc_ohc=04BrryO5ooYQ7kNvwH0Sagx&_nc_oc=AdnXB4l4FvvnOoyl4ykm_3Etsl_bE8uRVI453mKVPxEmy3Xxf2OvneYQIdO_-XeuA4A&_nc_zt=23&_nc_ht=scontent.fpnh8-2.fna&oh=03_Q7cD4AHfpexyuqpC9TPHl4xZ20Nf342WE0ll2ZkV9ocLZzOj6A&oe=697070D6"
                alt=""
              />
              <h3>ETEC CENTER</h3>
            </div>
            <p>
              Empowering learners worldwide with high-quality online courses.
              Learn new skills, advance your career, and achieve your goals.
            </p>
            <ul>
              <li>
                <a href="#">support@learnhub.com</a>
              </li>
              <li>
                <a href="#">+1 (555) 123-4567</a>
              </li>
              <li>
                <a href="#">123 Learning St, Education City</a>
              </li>
            </ul>
          </div>
          <div className="col">
            <h4>Quick Links</h4>
            <ul>
              <li>About Us</li>
              <li>Courses</li>
              <li>Instructors</li>
              <li>Pricing</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="col">
            <h4>Categories</h4>
            <ul>
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>Data Science</li>
              <li>Design</li>
              <li>Marketing</li>
            </ul>
          </div>
          <div className="col">
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>FAQs</li>
              <li>Career</li>
            </ul>
            <h4>Subscribe to Newsletter</h4>
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 LearnHub. All rights reserved.</p>
          <div className="social-icons">
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
          </div>
          <div className="accept-cards">
            <p>We Accept:</p>
            <img
              src="https://i.pinimg.com/736x/db/e7/16/dbe716c953a6eb5637adb9aa283441c4.jpg"
              alt=""
            />
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Header;
