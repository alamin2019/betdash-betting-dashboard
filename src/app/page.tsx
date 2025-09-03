import Link from "next/link";
import { Zap, Target, Smartphone, TrendingUp, Users, Clock, Shield } from "lucide-react";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.homePage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Welcome to <span className={styles.brandName}>BetDash</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Your premier destination for football betting with real-time odds, 
              comprehensive match analysis, and seamless betting experience.
            </p>
            <div className={styles.heroActions}>
              <Link href="/matches" className="btn btn--primary btn--large">
                View Matches
              </Link>
              <Link href="#features" className="btn btn--secondary btn--large">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Why Choose BetDash?</h2>
                      <div className="grid grid-cols-1 md-grid-cols-3 gap-6">
            <div className="card">
              <div className="card__body">
                <div className={styles.featureIcon}>
                  <Zap size={32} />
                </div>
                <h3 className={styles.featureTitle}>Real-Time Odds</h3>
                <p className={styles.featureDescription}>
                  Get the latest odds updated in real-time for all major football leagues 
                  and competitions worldwide.
                </p>
              </div>
            </div>
            
            <div className="card">
              <div className="card__body">
                <div className={styles.featureIcon}>
                  <Target size={32} />
                </div>
                <h3 className={styles.featureTitle}>Smart Betting Slip</h3>
                <p className={styles.featureDescription}>
                  Advanced betting slip with automatic calculations, stake management, 
                  and potential win projections.
                </p>
              </div>
            </div>
            
            <div className="card">
              <div className="card__body">
                <div className={styles.featureIcon}>
                  <Smartphone size={32} />
                </div>
                <h3 className={styles.featureTitle}>Mobile Optimized</h3>
                <p className={styles.featureDescription}>
                  Fully responsive design that works perfectly on all devices, 
                  from desktop to mobile phones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className="container">
          <div className="grid grid-cols-2 md-grid-cols-4 gap-6">
            <div className={styles.statItem}>
              <div className={styles.statIcon}>
                <TrendingUp size={24} />
              </div>
              <div className={styles.statNumber}>500+</div>
              <div className={styles.statLabel}>Matches Daily</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIcon}>
                <Users size={24} />
              </div>
              <div className={styles.statNumber}>50+</div>
              <div className={styles.statLabel}>Leagues Covered</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIcon}>
                <Shield size={24} />
              </div>
              <div className={styles.statNumber}>99.9%</div>
              <div className={styles.statLabel}>Uptime</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statIcon}>
                <Clock size={24} />
              </div>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to Start Betting?</h2>
            <p className={styles.ctaDescription}>
              Join thousands of users who trust BetDash for their football betting needs.
            </p>
            <Link href="/matches" className="btn btn--primary btn--large">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
