import React from 'react';
import Link from 'next/link';
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo & About */}
        <div className="footer-section">
          <h2 className="footer-logo">Oppapost</h2>
          <p className="footer-text">
            Reliable warehouse and shipping partner. Manage, track, and receive your global packages safely and easily.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-list">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3 className="footer-title">Support</h3>
          <ul className="footer-list">
            <li><Link href="/faqs">FAQs</Link></li>
            <li><Link href="/terms">Terms & Conditions</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>
          <p className="footer-text">Seoul, South Korea</p>
          <p className="footer-text">Email: support@oppapost.net</p>
          <p className="footer-text">Phone: +82 10-0000-0000</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Oppapost. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
