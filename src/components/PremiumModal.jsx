import React from 'react';
import { Check, X, ShieldAlert, Sparkles } from 'lucide-react';
import Modal from './Modal';
import './PremiumModal.css';

const PremiumModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Unlock Shopeers Premium" width="60vw">
      <div className="premium-modal-content">
        <div className="premium-features-comparison">
          <div className="feature-list free">
            <h4>Free Version</h4>
            <ul>
              <li><Check size={16} /> Basic Dashboard Metrics</li>
              <li><Check size={16} /> Max 100 Orders/Month</li>
              <li><Check size={16} /> Standard Email Support</li>
              <li><X size={16} className="missing" /> No PDF Exports</li>
              <li><X size={16} className="missing" /> No AI Assistant</li>
            </ul>
          </div>
          <div className="feature-list premium">
            <h4>Premium Version <Sparkles size={18} fill="currentColor" /></h4>
            <ul>
              <li><Check size={16} /> Advanced Live Analytics</li>
              <li><Check size={16} /> Unlimited Orders</li>
              <li><Check size={16} /> 24/7 Priority Support</li>
              <li><Check size={16} /> Custom PDF & Excel Exports</li>
              <li><Check size={16} /> Full AI Assistant Access</li>
            </ul>
          </div>
        </div>

        <h3 className="pricing-title">Choose Your Perfect Plan</h3>
        <p className="pricing-subtitle">Scale your business with our flexible pricing options.</p>
        
        <div className="pricing-carousel">
          <div className="pricing-card day">
            <h5>Daily Pass</h5>
            <h2>$1.99<span>/day</span></h2>
            <p>Perfect for quick exports</p>
            <button className="btn-primary" onClick={onClose}>Select Daily</button>
          </div>
          <div className="pricing-card week">
            <h5>Weekly Plan</h5>
            <h2>$8.99<span>/week</span></h2>
            <p>Short-term projects</p>
            <button className="btn-primary" onClick={onClose}>Select Weekly</button>
          </div>
          <div className="pricing-card month popular">
            <div className="badge">Most Popular</div>
            <h5>Monthly Plan</h5>
            <h2>$24.99<span>/mo</span></h2>
            <p>Billed every 30 days</p>
            <button className="btn-primary" onClick={onClose}>Select Monthly</button>
          </div>
          <div className="pricing-card year">
            <h5>Annual Plan</h5>
            <h2>$199.99<span>/yr</span></h2>
            <p>Save 33% annually</p>
            <button className="btn-primary" onClick={onClose}>Select Yearly</button>
          </div>
          <div className="pricing-card lifetime">
            <h5>Lifetime</h5>
            <h2>$499.00<span>/once</span></h2>
            <p>Pay once, keep forever</p>
            <button className="btn-primary" onClick={onClose}>Select Lifetime</button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default PremiumModal;
