<template>
  <div class="public-homepage">
    <!-- Navigation -->
    <nav class="public-nav">
      <div class="nav-container">
        <div class="nav-logo">
          <div class="logo-icon">🚀</div>
          <span class="logo-text">Startup Builder AI</span>
        </div>
        <div class="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#pricing">Pricing</a>
          <button @click="$emit('show-login')" class="nav-login-btn">Sign In</button>
          <button @click="$emit('show-register')" class="nav-signup-btn">Get Started</button>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="public-hero">
      <div class="hero-content">
        <div class="hero-badge">✨ AI-Powered Business Generation</div>
        <h1 class="hero-title">Turn Your Startup Idea Into a <span class="gradient-text">Complete Business Plan</span> in Minutes</h1>
        <p class="hero-description">Join 10,000+ entrepreneurs who have generated professional business plans using our multi-agent AI system.</p>
        <div class="hero-buttons">
          <button @click="$emit('show-register')" class="hero-primary-btn">Start Free →</button>
          <button @click="scrollToFeatures" class="hero-secondary-btn">Watch Demo</button>
        </div>
        <div class="hero-stats">
          <div class="stat"><span>10,000+</span><p>Business Plans</p></div>
          <div class="stat"><span>2.4 min</span><p>Avg Generation</p></div>
          <div class="stat"><span>4.9/5</span><p>User Rating</p></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="visual-card">
          <div class="visual-header">🤖 AI Agents Working</div>
          <div class="visual-agents">
            <div class="agent-node">Idea Agent</div>
            <div class="agent-node">Market Agent</div>
            <div class="agent-node">Strategy Agent</div>
            <div class="agent-node">Pitch Agent</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="public-features">
      <h2 class="section-title">Powerful Features for <span class="gradient-text">Startup Success</span></h2>
      <div class="features-grid">
        <div class="feature-card"><div class="feature-icon">🤖</div><h3>4 Specialized AI Agents</h3><p>Idea analysis, market research, strategy, and pitch generation</p></div>
        <div class="feature-card"><div class="feature-icon">📊</div><h3>Market Intelligence</h3><p>Real-time TAM, SAM, SOM calculations</p></div>
        <div class="feature-card"><div class="feature-icon">💰</div><h3>Financial Modeling</h3><p>Automated revenue projections and forecasts</p></div>
        <div class="feature-card"><div class="feature-icon">🎯</div><h3>Investor Pitch Deck</h3><p>Professional 15-slide presentation</p></div>
      </div>
    </section>

    <!-- How It Works -->
    <section id="how-it-works" class="public-how-it-works">
      <h2 class="section-title">How <span class="gradient-text">It Works</span></h2>
      <div class="steps-container">
        <div class="step"><div class="step-number">1</div><h3>Describe Your Idea</h3><p>Tell us about your startup vision</p></div>
        <div class="step-arrow">→</div>
        <div class="step"><div class="step-number">2</div><h3>AI Agents Analyze</h3><p>4 agents research your concept</p></div>
        <div class="step-arrow">→</div>
        <div class="step"><div class="step-number">3</div><h3>Get Complete Plan</h3><p>Receive analysis and pitch deck</p></div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="public-pricing">
      <h2 class="section-title">Simple, <span class="gradient-text">Transparent</span> Pricing</h2>
      <div class="pricing-grid">
        <div class="pricing-card"><h3>Free</h3><div class="price">$0</div><p>Perfect for trying out</p><ul><li>✓ 1 Business Plan</li><li>✓ Basic Analysis</li><li>✓ PDF Export</li></ul><button @click="$emit('show-register')" class="pricing-btn">Get Started</button></div>
        <div class="pricing-card popular"><div class="popular-badge">Most Popular</div><h3>Pro</h3><div class="price">$29<span>/month</span></div><p>For serious founders</p><ul><li>✓ Unlimited Plans</li><li>✓ Advanced Analysis</li><li>✓ Pitch Deck</li></ul><button @click="$emit('show-register')" class="pricing-btn primary">Start Free Trial</button></div>
        <div class="pricing-card"><h3>Enterprise</h3><div class="price">Custom</div><p>For organizations</p><ul><li>✓ Team Collaboration</li><li>✓ API Access</li><li>✓ Dedicated Support</li></ul><button class="pricing-btn">Contact Sales</button></div>
      </div>
    </section>

    <!-- CTA -->
    <section class="public-cta">
      <h2>Ready to Build Your Startup?</h2>
      <button @click="$emit('show-register')" class="cta-button">Get Started Free →</button>
    </section>

    <!-- Footer -->
    <footer class="public-footer">
      <div class="footer-content">
        <div class="footer-logo"><div class="logo-icon">🚀</div><span>Startup Builder AI</span></div>
        <div class="footer-links"><a href="#features">Features</a><a href="#how-it-works">How It Works</a><a href="#pricing">Pricing</a></div>
        <div class="footer-copyright">© 2024 Startup Builder AI. All rights reserved.</div>
      </div>
    </footer>
  </div>
</template>

<script setup>
defineEmits(['show-login', 'show-register'])

const scrollToFeatures = () => {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.public-homepage {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.public-nav {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo { display: flex; align-items: center; gap: 0.5rem; }
.logo-icon { font-size: 1.5rem; }
.logo-text { font-size: 1.25rem; font-weight: 700; color: white; }

.nav-links { display: flex; gap: 2rem; align-items: center; }
.nav-links a { color: white; text-decoration: none; font-weight: 500; }
.nav-login-btn { background: transparent; border: 1px solid white; color: white; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; }
.nav-signup-btn { background: white; color: #667eea; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-weight: 600; }

.public-hero {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-badge { display: inline-block; background: rgba(255,255,255,0.2); padding: 0.5rem 1rem; border-radius: 50px; font-size: 0.875rem; color: white; margin-bottom: 1rem; }
.hero-title { font-size: 3rem; font-weight: 800; color: white; margin-bottom: 1rem; line-height: 1.2; }
.gradient-text { background: linear-gradient(135deg, #fff, #f3a8ff); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero-description { font-size: 1.125rem; color: rgba(255,255,255,0.9); margin-bottom: 2rem; }
.hero-buttons { display: flex; gap: 1rem; margin-bottom: 2rem; }
.hero-primary-btn { background: white; color: #667eea; padding: 0.75rem 1.5rem; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; }
.hero-secondary-btn { background: transparent; border: 2px solid white; color: white; padding: 0.75rem 1.5rem; border-radius: 12px; cursor: pointer; }
.hero-stats { display: flex; gap: 2rem; }
.stat span { font-size: 1.5rem; font-weight: 700; color: white; display: block; }
.stat p { color: rgba(255,255,255,0.8); font-size: 0.875rem; }

.hero-visual .visual-card { background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: 24px; padding: 2rem; }
.visual-header { font-size: 1.25rem; font-weight: 600; color: white; margin-bottom: 1rem; }
.visual-agents { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.agent-node { background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 12px; text-align: center; color: white; }

.public-features, .public-how-it-works, .public-pricing, .public-cta {
  background: white;
  padding: 4rem 2rem;
}

.section-title { text-align: center; font-size: 2.5rem; margin-bottom: 3rem; color: #1f2937; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
.feature-card { text-align: center; padding: 2rem; border-radius: 16px; background: #f9fafb; }
.feature-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.feature-card h3 { margin-bottom: 0.5rem; }
.feature-card p { color: #6b7280; }

.steps-container { display: flex; justify-content: center; align-items: center; gap: 2rem; max-width: 1000px; margin: 0 auto; }
.step { text-align: center; flex: 1; }
.step-number { width: 50px; height: 50px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; margin: 0 auto 1rem; }
.step-arrow { font-size: 2rem; color: #667eea; }

.pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
.pricing-card { background: #f9fafb; border-radius: 16px; padding: 2rem; text-align: center; position: relative; }
.pricing-card.popular { border: 2px solid #667eea; transform: scale(1.05); }
.popular-badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 0.25rem 1rem; border-radius: 20px; font-size: 0.75rem; }
.price { font-size: 2rem; font-weight: bold; color: #667eea; margin: 1rem 0; }
.price span { font-size: 0.875rem; color: #6b7280; }
.pricing-card ul { text-align: left; margin: 1.5rem 0; list-style: none; }
.pricing-card li { margin-bottom: 0.5rem; color: #6b7280; }
.pricing-btn { width: 100%; padding: 0.75rem; background: #e5e7eb; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
.pricing-btn.primary { background: linear-gradient(135deg, #667eea, #764ba2); color: white; }

.public-cta { text-align: center; background: linear-gradient(135deg, #667eea, #764ba2); color: white; }
.public-cta h2 { font-size: 2rem; margin-bottom: 1rem; }
.cta-button { background: white; color: #667eea; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.125rem; font-weight: 600; cursor: pointer; }

.public-footer { background: #1f2937; color: white; padding: 2rem; text-align: center; }
.footer-content { max-width: 1200px; margin: 0 auto; }
.footer-logo { display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 1rem; }
.footer-links { display: flex; justify-content: center; gap: 2rem; margin-bottom: 1rem; }
.footer-links a { color: #9ca3af; text-decoration: none; }
.footer-copyright { color: #6b7280; font-size: 0.875rem; }

@media (max-width: 768px) {
  .public-hero { grid-template-columns: 1fr; text-align: center; }
  .hero-title { font-size: 2rem; }
  .steps-container { flex-direction: column; }
  .step-arrow { transform: rotate(90deg); }
}
</style>