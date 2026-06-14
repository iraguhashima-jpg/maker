<template>
  <div>
    <!-- PUBLIC HOMEPAGE (Before Login) -->
    <div v-if="!isLoggedIn && !showAuthForms" class="public-homepage">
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
            <button @click="showAuthForms = true; authView = 'login'" class="nav-login-btn">Sign In</button>
            <button @click="showAuthForms = true; authView = 'register'" class="nav-signup-btn">Get Started</button>
          </div>
        </div>
      </nav>

      <section class="public-hero">
        <div class="hero-content">
          <div class="hero-badge">✨ AI-Powered Business Generation</div>
          <h1 class="hero-title">Turn Your Startup Idea Into a <span class="gradient-text">Complete Business Plan</span> in Minutes</h1>
          <p class="hero-description">Join 10,000+ entrepreneurs who have generated professional business plans using our multi-agent AI system.</p>
          <div class="hero-buttons">
            <button @click="showAuthForms = true; authView = 'register'" class="hero-primary-btn">Start Free →</button>
            <button class="hero-secondary-btn">Watch Demo</button>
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

      <section id="features" class="public-features">
        <h2 class="section-title">Powerful Features for <span class="gradient-text">Startup Success</span></h2>
        <div class="features-grid">
          <div class="feature-card"><div class="feature-icon">🤖</div><h3>4 Specialized AI Agents</h3><p>Idea analysis, market research, strategy, and pitch generation</p></div>
          <div class="feature-card"><div class="feature-icon">📊</div><h3>Market Intelligence</h3><p>Real-time TAM, SAM, SOM calculations</p></div>
          <div class="feature-card"><div class="feature-icon">💰</div><h3>Financial Modeling</h3><p>Automated revenue projections and forecasts</p></div>
          <div class="feature-card"><div class="feature-icon">🎯</div><h3>Investor Pitch Deck</h3><p>Professional 15-slide presentation</p></div>
        </div>
      </section>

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

      <section id="pricing" class="public-pricing">
        <h2 class="section-title">Simple, <span class="gradient-text">Transparent</span> Pricing</h2>
        <div class="pricing-grid">
          <div class="pricing-card"><h3>Free</h3><div class="price">$0</div><p>Perfect for trying out</p><ul><li>✓ 1 Business Plan</li><li>✓ Basic Analysis</li><li>✓ PDF Export</li></ul><button @click="showAuthForms = true; authView = 'register'" class="pricing-btn">Get Started</button></div>
          <div class="pricing-card popular"><div class="popular-badge">Most Popular</div><h3>Pro</h3><div class="price">$29<span>/month</span></div><p>For serious founders</p><ul><li>✓ Unlimited Plans</li><li>✓ Advanced Analysis</li><li>✓ Pitch Deck</li></ul><button @click="showAuthForms = true; authView = 'register'" class="pricing-btn primary">Start Free Trial</button></div>
          <div class="pricing-card"><h3>Enterprise</h3><div class="price">Custom</div><p>For organizations</p><ul><li>✓ Team Collaboration</li><li>✓ API Access</li><li>✓ Dedicated Support</li></ul><button class="pricing-btn">Contact Sales</button></div>
        </div>
      </section>

      <section class="public-cta">
        <h2>Ready to Build Your Startup?</h2>
        <button @click="showAuthForms = true; authView = 'register'" class="cta-button">Get Started Free →</button>
      </section>

      <footer class="public-footer">
        <div class="footer-content">
          <div class="footer-logo"><div class="logo-icon">🚀</div><span>Startup Builder AI</span></div>
          <div class="footer-links"><a href="#features">Features</a><a href="#how-it-works">How It Works</a><a href="#pricing">Pricing</a></div>
          <div class="footer-copyright">© 2024 Startup Builder AI. All rights reserved.</div>
        </div>
      </footer>
    </div>

    <!-- LOGIN FORM -->
    <div v-else-if="!isLoggedIn && showAuthForms && authView === 'login'" class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">🚀</div>
          <h1>Welcome Back</h1>
          <p>Sign in to continue your startup journey</p>
        </div>
        <form @submit.prevent="handleLogin" class="auth-form">
          <div class="auth-input-group"><label>Email Address</label><input type="email" v-model="loginForm.email" required class="auth-input"></div>
          <div class="auth-input-group"><label>Password</label><input type="password" v-model="loginForm.password" required class="auth-input"></div>
          <button type="submit" class="auth-btn">Sign In</button>
          <p class="auth-switch">Don't have an account? <button type="button" @click="authView = 'register'" class="auth-link">Create Account</button></p>
          <button type="button" @click="showAuthForms = false" class="back-home-btn">← Back to Home</button>
        </form>
      </div>
    </div>

    <!-- REGISTER FORM -->
    <div v-else-if="!isLoggedIn && showAuthForms && authView === 'register'" class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">✨</div>
          <h1>Create Account</h1>
          <p>Start building your startup empire</p>
        </div>
        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="auth-input-group"><label>Full Name</label><input type="text" v-model="registerForm.fullName" required class="auth-input"></div>
          <div class="auth-input-group"><label>Email Address</label><input type="email" v-model="registerForm.email" required class="auth-input"></div>
          <div class="auth-input-group"><label>Password</label><input type="password" v-model="registerForm.password" required class="auth-input"></div>
          <div class="auth-input-group"><label>Confirm Password</label><input type="password" v-model="registerForm.confirmPassword" required class="auth-input"></div>
          <button type="submit" class="auth-btn">Create Account</button>
          <p class="auth-switch">Already have an account? <button type="button" @click="authView = 'login'" class="auth-link">Sign In</button></p>
          <button type="button" @click="showAuthForms = false" class="back-home-btn">← Back to Home</button>
        </form>
      </div>
    </div>

    <!-- PROFILE SETUP -->
    <div v-else-if="!isLoggedIn && showAuthForms && authView === 'profileSetup'" class="auth-container">
      <div class="auth-card profile-setup">
        <div class="auth-header">
          <div class="auth-logo">👤</div>
          <h1>Complete Your Profile</h1>
          <p>Tell us about yourself to personalize your experience</p>
        </div>
        <form @submit.prevent="completeProfile" class="auth-form">
          <div class="profile-avatar">
            <div class="avatar-preview" :style="{ background: avatarColor }">{{ profileForm.fullName.charAt(0).toUpperCase() || 'U' }}</div>
            <button type="button" @click="changeAvatarColor" class="change-avatar-btn">Change Color</button>
          </div>
          <div class="auth-input-group"><label>Full Name</label><input type="text" v-model="profileForm.fullName" required class="auth-input"></div>
          <div class="auth-input-group"><label>Company / Startup Name</label><input type="text" v-model="profileForm.company" class="auth-input"></div>
          <div class="auth-input-group"><label>Role / Title</label><select v-model="profileForm.role" class="auth-input"><option>Founder / CEO</option><option>Entrepreneur</option><option>Product Manager</option></select></div>
          <div class="auth-input-group"><label>Industry Focus</label><select v-model="profileForm.industry" class="auth-input"><option>Artificial Intelligence</option><option>Fintech</option><option>HealthTech</option><option>EdTech</option></select></div>
          <button type="submit" class="auth-btn">Complete Setup & Continue</button>
          <button type="button" @click="skipProfileSetup" class="skip-btn">Skip for now</button>
        </form>
      </div>
    </div>

    <!-- MAIN APP (After Login) -->
    <div v-else class="app-container">
      <aside class="sidebar">
        <div>
          <div class="logo-container"><div class="logo-icon"><span>S</span></div><span class="logo-text">Startup Builder AI</span></div>
          <nav class="nav-menu">
            <button v-for="item in menuItems" :key="item.id" @click="currentView = item.id" :class="['nav-item', currentView === item.id ? 'active' : '']">
              <span class="nav-icon">{{ item.icon }}</span><span>{{ item.label }}</span>
            </button>
          </nav>
        </div>
        <div class="user-section">
          <div class="user-profile" @click="showProfileModal = true">
            <div class="avatar" :style="{ background: currentUser?.avatarColor || '#4f46e5' }">{{ currentUser?.fullName?.charAt(0).toUpperCase() || 'U' }}</div>
            <div class="user-info"><p class="user-name">{{ currentUser?.fullName || 'User' }}</p><p class="user-email">{{ currentUser?.email || 'user@example.com' }}</p></div>
          </div>
          <button @click="handleLogout" class="logout-btn">
            <span class="logout-icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main class="main-content">
        <!-- Home Dashboard -->
        <div v-if="currentView === 'home'" class="user-home">
          <div class="welcome-banner"><h1>Welcome back, {{ currentUser?.fullName || 'Entrepreneur' }}! 👋</h1><p>Ready to build your next big idea? Let's get started.</p></div>
          <div class="quick-stats">
            <div class="quick-stat-card"><div class="stat-icon">📊</div><div class="stat-info"><h3>Total Projects</h3><p class="stat-num">{{ savedProjects.length }}</p></div></div>
            <div class="quick-stat-card"><div class="stat-icon">✅</div><div class="stat-info"><h3>Completed</h3><p class="stat-num">{{ savedProjects.filter(p => p.status === 'completed').length }}</p></div></div>
            <div class="quick-stat-card"><div class="stat-icon">🚀</div><div class="stat-info"><h3>Active Agents</h3><p class="stat-num">4</p></div></div>
          </div>
          <div class="quick-action-card"><h3>Start a New Project</h3><p>Create a new business plan in minutes</p><button @click="currentView = 'new-project'" class="quick-start-btn">+ Create New Project</button></div>
        </div>

        <!-- Saved Projects -->
        <div v-if="currentView === 'projects'"><h1 class="page-title">My Saved Projects</h1><div class="projects-grid"><div v-for="project in savedProjects" :key="project.id" class="project-card"><div class="project-header"><h3>{{ project.name }}</h3><span class="project-date">{{ project.date }}</span></div><p class="project-description">{{ project.description }}</p><div class="project-meta"><span class="project-industry">{{ project.industry }}</span><button @click="loadProject(project)" class="load-project-btn">Load</button></div></div></div></div>

        <!-- Create New Project -->
        <div v-if="currentView === 'new-project'" class="project-form-container">
          <div class="form-card">
            <h2 class="form-title">Create Your Business Plan</h2>
            <p class="form-subtitle">Fill in the details about your startup idea</p>
            <div class="form-group"><label class="form-label">Your Startup Idea / Problem Statement *</label><textarea v-model="projectForm.description" rows="5" class="form-textarea" placeholder="Describe your startup idea..."></textarea><div class="char-counter">{{ projectForm.description.length }}/1000 characters</div></div>
            <div class="form-row"><div class="form-group"><label class="form-label">Industry Sector</label><select v-model="projectForm.industry" class="form-select"><option>AI & Machine Learning</option><option>Fintech</option><option>HealthTech</option><option>EdTech</option></select></div><div class="form-group"><label class="form-label">Target Audience</label><select v-model="projectForm.audience" class="form-select"><option>B2B Enterprises</option><option>B2C Consumers</option><option>SMBs</option></select></div></div>
            <div class="form-row"><div class="form-group"><label class="form-label">Business Model</label><select v-model="projectForm.model" class="form-select"><option>SaaS Subscription</option><option>Transaction Based</option><option>Freemium</option></select></div><div class="form-group"><label class="form-label">Team Size</label><select v-model="projectForm.teamSize" class="form-select"><option>Solo Founder</option><option>Small (2-5)</option><option>Medium (6-20)</option></select></div></div>
            <button @click="startGeneration" :disabled="isGenerating" class="generate-button">{{ isGenerating ? '⏳ AI Agents Working...' : '🚀 Generate Complete Business Plan' }}</button>
          </div>

          <!-- Pipeline -->
          <div v-if="isGenerating || pipelineStep > 0" class="pipeline-container">
            <h3 class="pipeline-title">🤖 AI Agent Pipeline Status</h3>
            <div class="pipeline-steps"><div v-for="(agent, idx) in agentRegistry" :key="agent.name" class="pipeline-step"><div :class="['step-icon', getStepStatus(idx)]">{{ getStepIcon(idx) }}</div><div class="step-info"><h4>{{ agent.name }}</h4><p>{{ agent.desc }}</p></div><div><span :class="['status-badge', getStepStatus(idx)]">{{ getStepText(idx) }}</span></div></div></div>
            <div class="telemetry-panel"><div class="telemetry-header"><div class="telemetry-dot"></div><h4>Live Execution Logs</h4></div><div class="telemetry-logs"><div v-for="(log, idx) in telemetryLogs" :key="idx" class="telemetry-entry"><span class="log-time">{{ log.time }}</span><span class="log-channel">{{ log.channel }}</span><span class="log-message">{{ log.message }}</span></div><div v-if="telemetryLogs.length === 0 && !isGenerating" class="empty-logs">Click generate to see AI agents in action...</div></div></div>
            <div v-if="pipelineStep >= 4 && !isGenerating" class="results-container"><h3 class="results-title">✨ Your Business Plan is Ready!</h3><div class="results-grid"><div class="result-card"><h4>📊 Market Analysis</h4><p>$2.4B TAM | 15.5% CAGR</p></div><div class="result-card"><h4>💰 Financial Projections</h4><p>Year 1 Revenue: $5.2M</p></div><div class="result-card"><h4>🎯 Health Score</h4><p>85/100 - Very High</p></div><div class="result-card"><h4>📄 Pitch Deck</h4><p>15 Slides Ready</p></div></div><button @click="exportResults" class="export-btn">📦 Download Complete Package</button></div>
          </div>
        </div>

        <!-- Analytics -->
        <div v-if="currentView === 'results'"><h1 class="page-title">Analytics Dashboard</h1><div class="stats-grid"><div class="stat-card"><div class="stat-icon">📊</div><div class="stat-number">85%</div><div class="stat-label">Success Rate</div></div><div class="stat-card"><div class="stat-icon">⏱️</div><div class="stat-number">2.4 min</div><div class="stat-label">Avg Generation</div></div><div class="stat-card"><div class="stat-icon">⭐</div><div class="stat-number">4.9/5</div><div class="stat-label">Rating</div></div><div class="stat-card"><div class="stat-icon">📈</div><div class="stat-number">+156%</div><div class="stat-label">Growth</div></div></div></div>

        <!-- Settings -->
        <div v-if="currentView === 'settings'"><h1 class="page-title">System Settings</h1><div class="form-card"><div class="form-group"><label class="form-label">Full Name</label><input type="text" v-model="settings.fullName" class="form-input"></div><div class="form-group"><label class="form-label">Email</label><input type="email" v-model="settings.email" class="form-input"></div><div class="form-group"><label class="form-label">Company</label><input type="text" v-model="settings.company" class="form-input"></div><button @click="saveSettings" class="generate-button">Save Settings</button></div></div>

        <!-- About -->
        <div v-if="currentView === 'about'" class="about-view"><div class="about-header"><div class="logo-large">🚀</div><h2>Startup Builder AI</h2><p>Version 3.2.0</p></div><div class="info-grid"><div class="info-card"><h3>🤖 AI Agents</h3><p>4 specialized AI agents</p></div><div class="info-card"><h3>⚡ Performance</h3><p>2-3 minute generation</p></div><div class="info-card"><h3>🔒 Security</h3><p>End-to-end encryption</p></div></div></div>
      </main>
    </div>

    <!-- Edit Profile Modal -->
    <div v-if="showProfileModal" class="modal-overlay" @click.self="showProfileModal = false">
      <div class="modal-content"><div class="modal-header"><h2>Edit Profile</h2><button class="close-modal" @click="showProfileModal = false">×</button></div><div class="form-group"><label>Full Name</label><input type="text" v-model="editForm.fullName" class="form-input"></div><div class="form-group"><label>Company</label><input type="text" v-model="editForm.company" class="form-input"></div><button @click="updateProfile" class="auth-btn" style="width:100%;margin-top:1rem">Save Changes</button></div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

// Auth State
const isLoggedIn = ref(false)
const showAuthForms = ref(false)
const authView = ref('login')
const currentUser = ref(null)
const showProfileModal = ref(false)
const currentView = ref('home')
const isGenerating = ref(false)
const pipelineStep = ref(0)
const telemetryLogs = ref([])
const avatarColor = ref('#4f46e5')

// Form States
const loginForm = reactive({ email: '', password: '' })
const registerForm = reactive({ fullName: '', email: '', password: '', confirmPassword: '' })
const profileForm = reactive({ fullName: '', company: '', role: '', industry: '' })
const editForm = reactive({ fullName: '', company: '' })
const settings = reactive({ fullName: '', email: '', company: '' })
const projectForm = reactive({ description: 'An AI-powered platform for personalized STEM learning.', industry: 'AI & Machine Learning', audience: 'B2B Enterprises', model: 'SaaS Subscription', teamSize: 'Small (2-5)' })

// Menu
const menuItems = [
  { id: 'home', label: 'Home Dashboard', icon: '🏠' },
  { id: 'projects', label: 'My Saved Projects', icon: '📁' },
  { id: 'new-project', label: 'Create New Project', icon: '✨' },
  { id: 'results', label: 'Analytics Results', icon: '📊' },
  { id: 'settings', label: 'System Settings', icon: '⚙️' },
  { id: 'about', label: 'Platform Info', icon: 'ℹ️' }
]

// Agents
const agentRegistry = [
  { name: 'Idea Analysis Agent', short: 'Idea', desc: 'Analyzing market viability...' },
  { name: 'Market Research Agent', short: 'Market', desc: 'Computing TAM, SAM, SOM...' },
  { name: 'Business Strategy Agent', short: 'Strategy', desc: 'Developing financial models...' },
  { name: 'Pitch Generation Agent', short: 'Pitch', desc: 'Creating pitch deck...' }
]

// Saved Projects
const savedProjects = ref([
  { id: 1, name: 'AI Learning Platform', date: 'Dec 10, 2024', description: 'Personalized STEM education platform', industry: 'EdTech', status: 'completed' },
  { id: 2, name: 'DeFi Wallet App', date: 'Dec 5, 2024', description: 'Decentralized finance management', industry: 'Fintech', status: 'in-progress' },
  { id: 3, name: 'Healthcare Analytics', date: 'Nov 28, 2024', description: 'Patient data analysis platform', industry: 'HealthTech', status: 'completed' }
])

const colors = ['#4f46e5', '#7c3aed', '#2563eb', '#0891b2', '#059669']

// Logout Function
const handleLogout = () => {
  if (confirm('Are you sure you want to logout?')) {
    isLoggedIn.value = false
    showAuthForms.value = false
    authView.value = 'login'
    currentUser.value = null
    currentView.value = 'home'
    // Reset forms
    loginForm.email = ''
    loginForm.password = ''
    registerForm.fullName = ''
    registerForm.email = ''
    registerForm.password = ''
    registerForm.confirmPassword = ''
  }
}

// Auth Methods
const handleLogin = () => {
  if (!loginForm.email || !loginForm.password) { alert('Please fill in all fields'); return }
  profileForm.fullName = loginForm.email.split('@')[0]
  authView.value = 'profileSetup'
}

const handleRegister = () => {
  if (!registerForm.fullName || !registerForm.email || !registerForm.password) { alert('Please fill in all fields'); return }
  if (registerForm.password !== registerForm.confirmPassword) { alert('Passwords do not match!'); return }
  profileForm.fullName = registerForm.fullName
  authView.value = 'profileSetup'
}

const changeAvatarColor = () => { avatarColor.value = colors[Math.floor(Math.random() * colors.length)] }

const completeProfile = () => {
  currentUser.value = { 
    fullName: profileForm.fullName, 
    email: registerForm.email || loginForm.email, 
    company: profileForm.company, 
    role: profileForm.role, 
    industry: profileForm.industry, 
    avatarColor: avatarColor.value 
  }
  settings.fullName = currentUser.value.fullName
  settings.email = currentUser.value.email
  settings.company = currentUser.value.company
  isLoggedIn.value = true
  showAuthForms.value = false
}

const skipProfileSetup = () => {
  currentUser.value = { 
    fullName: registerForm.fullName || 'User', 
    email: registerForm.email || loginForm.email, 
    avatarColor: avatarColor.value 
  }
  isLoggedIn.value = true
  showAuthForms.value = false
}

const updateProfile = () => {
  currentUser.value = { ...currentUser.value, ...editForm }
  showProfileModal.value = false
  alert('✅ Profile updated successfully!')
}

const saveSettings = () => {
  currentUser.value = { ...currentUser.value, ...settings }
  alert('✅ Settings saved successfully!')
}

const loadProject = (project) => {
  alert(`📂 Loading project: ${project.name}`)
  currentView.value = 'new-project'
}

// Generation Methods
const pushLog = (channel, message) => {
  const timestamp = new Date().toLocaleTimeString()
  telemetryLogs.value.unshift({ time: timestamp, channel, message })
}

const startGeneration = () => {
  if (isGenerating.value) return
  isGenerating.value = true
  pipelineStep.value = 0
  telemetryLogs.value = []
  
  pushLog('[SYS]', '🚀 Initializing Multi-Agent orchestrator cluster...')
  pushLog('[SYS]', `📝 Processing: ${projectForm.description.substring(0, 60)}...`)
  pushLog('[SYS]', `🏭 Industry: ${projectForm.industry} | 🎯 Target: ${projectForm.audience}`)
  
  let step = 0
  const interval = setInterval(() => {
    if (step < agentRegistry.length) {
      const agent = agentRegistry[step]
      pushLog(`[${agent.short}A]`, agent.desc)
      if (agent.short === 'Market') setTimeout(() => pushLog(`[${agent.short}A]`, '📊 TAM: $2.4B | CAGR: 15.5%'), 300)
      if (agent.short === 'Strategy') setTimeout(() => pushLog(`[${agent.short}A]`, `💰 Revenue model: ${projectForm.model}`), 300)
      if (agent.short === 'Pitch') setTimeout(() => pushLog(`[${agent.short}A]`, '📄 15-slide deck generated'), 300)
      pipelineStep.value = step + 1
      step++
    } else {
      clearInterval(interval)
      isGenerating.value = false
      pushLog('[SYS]', '✅ Compilation complete! Business plan ready.')
    }
  }, 2000)
}

const exportResults = () => { alert('📦 Exporting complete business plan package!') }

// Helpers
const getStepStatus = (idx) => {
  if (idx < pipelineStep.value) return 'step-completed'
  if (idx === pipelineStep.value && isGenerating.value) return 'step-active'
  return 'step-pending'
}
const getStepText = (idx) => {
  if (idx < pipelineStep.value) return '✓ Completed'
  if (idx === pipelineStep.value && isGenerating.value) return '⟳ Processing'
  return '⏳ Pending'
}
const getStepIcon = (idx) => {
  if (idx < pipelineStep.value) return '✓'
  if (idx === pipelineStep.value && isGenerating.value) return '⟳'
  return '○'
}
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; min-height: 100vh; }

/* Auth Styles */
.auth-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2rem; background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); }
.auth-card { background: #1e293b; border-radius: 24px; padding: 2.5rem; width: 100%; max-width: 500px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); animation: slideUp 0.5s ease; }
.profile-setup { max-width: 600px; }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
.auth-header { text-align: center; margin-bottom: 2rem; }
.auth-logo { font-size: 3rem; margin-bottom: 1rem; }
.auth-header h1 { font-size: 1.75rem; color: #f1f5f9; margin-bottom: 0.5rem; }
.auth-header p { color: #94a3b8; font-size: 0.875rem; }
.auth-form { display: flex; flex-direction: column; gap: 1.25rem; }
.auth-input-group { display: flex; flex-direction: column; gap: 0.5rem; }
.auth-input-group label { font-size: 0.875rem; font-weight: 600; color: #cbd5e1; }
.auth-input { padding: 0.75rem 1rem; border: 1px solid #334155; background: #0f172a; border-radius: 12px; font-size: 0.875rem; font-family: inherit; color: #f1f5f9; }
.auth-input:focus { outline: none; border-color: #6366f1; }
.auth-input option { background: #1e293b; }
.auth-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.875rem; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
.auth-btn:hover { transform: translateY(-2px); }
.auth-switch { text-align: center; font-size: 0.875rem; color: #94a3b8; margin-top: 1rem; }
.auth-link { background: none; border: none; color: #818cf8; font-weight: 600; cursor: pointer; }
.back-home-btn { background: none; border: 1px solid #334155; color: #94a3b8; cursor: pointer; margin-top: 1rem; width: 100%; padding: 0.5rem; border-radius: 8px; }
.profile-avatar { display: flex; flex-direction: column; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
.avatar-preview { width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: bold; color: white; }
.change-avatar-btn { background: #334155; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; color: #f1f5f9; }
.skip-btn { background: transparent; border: 1px solid #334155; padding: 0.75rem; border-radius: 12px; font-weight: 600; cursor: pointer; margin-top: 0.5rem; color: #94a3b8; }

/* Main App */
.app-container { min-height: 100vh; background: #0f172a; display: flex; }
.sidebar { width: 280px; background: #1e293b; border-right: 1px solid #334155; display: flex; flex-direction: column; justify-content: space-between; padding: 1.5rem; position: fixed; height: 100vh; }
.logo-container { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2rem; }
.logo-icon { width: 40px; height: 40px; border-radius: 12px; background: linear-gradient(135deg, #4f46e5, #7c3aed); display: flex; align-items: center; justify-content: center; }
.logo-icon span { font-size: 1.25rem; font-weight: 900; color: white; }
.logo-text { font-size: 1rem; font-weight: 700; color: #f1f5f9; }
.nav-menu { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.5rem; }
.nav-item { width: 100%; display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; font-size: 0.875rem; font-weight: 500; border-radius: 12px; background: transparent; border: none; cursor: pointer; color: #94a3b8; transition: all 0.2s; }
.nav-item:hover { background: #334155; color: #f1f5f9; }
.nav-item.active { background: linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.2)); color: #a5b4fc; border: 1px solid rgba(79,70,229,0.4); }
.nav-icon { font-size: 1.125rem; }

.user-section { display: flex; flex-direction: column; gap: 0.75rem; }
.user-profile { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: #0f172a; border: 1px solid #334155; border-radius: 12px; cursor: pointer; }
.user-profile:hover { background: #334155; }
.avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; color: white; }
.user-info { flex: 1; }
.user-name { font-size: 0.875rem; font-weight: 600; color: #f1f5f9; }
.user-email { font-size: 0.75rem; color: #94a3b8; }

.logout-btn { display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.75rem; background: #dc2626; border: none; border-radius: 12px; color: white; font-size: 0.875rem; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.logout-btn:hover { background: #b91c1c; transform: translateY(-1px); }
.logout-icon { font-size: 1rem; }

.main-content { flex: 1; margin-left: 280px; padding: 2rem; overflow-y: auto; min-height: 100vh; }

/* Home Dashboard */
.user-home { max-width: 1200px; margin: 0 auto; }
.welcome-banner { background: linear-gradient(135deg, #1e293b, #0f172a); border-radius: 24px; padding: 2rem; margin-bottom: 2rem; border: 1px solid #334155; }
.welcome-banner h1 { font-size: 1.75rem; color: #f1f5f9; margin-bottom: 0.5rem; }
.welcome-banner p { color: #94a3b8; }
.quick-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
.quick-stat-card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 1.5rem; display: flex; align-items: center; gap: 1rem; }
.stat-icon { font-size: 2rem; }
.stat-info h3 { font-size: 0.875rem; color: #94a3b8; margin-bottom: 0.25rem; }
.stat-num { font-size: 1.5rem; font-weight: 700; color: #f1f5f9; }
.quick-action-card { background: linear-gradient(135deg, #1e293b, #0f172a); border: 1px solid #4f46e5; border-radius: 16px; padding: 2rem; text-align: center; }
.quick-action-card h3 { color: #f1f5f9; margin-bottom: 0.5rem; }
.quick-action-card p { color: #94a3b8; margin-bottom: 1rem; }
.quick-start-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; }

/* Project Form */
.project-form-container { max-width: 900px; margin: 0 auto; }
.form-card { background: #1e293b; border: 1px solid #334155; border-radius: 20px; padding: 2rem; margin-bottom: 2rem; }
.form-title { font-size: 1.5rem; color: #f1f5f9; margin-bottom: 0.5rem; }
.form-subtitle { color: #94a3b8; margin-bottom: 1.5rem; }
.form-group { margin-bottom: 1.5rem; }
.form-label { display: block; font-size: 0.875rem; font-weight: 600; margin-bottom: 0.5rem; color: #cbd5e1; }
.form-input, .form-select, .form-textarea { width: 100%; background: #0f172a; border: 1px solid #334155; border-radius: 12px; padding: 0.75rem; font-size: 0.875rem; color: #f1f5f9; font-family: inherit; }
.form-textarea { resize: vertical; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.char-counter { font-size: 0.75rem; color: #64748b; margin-top: 0.25rem; text-align: right; }
.generate-button { width: 100%; padding: 1rem; background: linear-gradient(135deg, #4f46e5, #7c3aed); border: none; border-radius: 12px; color: white; font-size: 1rem; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
.generate-button:hover:not(:disabled) { transform: translateY(-2px); }
.generate-button:disabled { opacity: 0.6; cursor: not-allowed; }

/* Pipeline */
.pipeline-container { background: #1e293b; border: 1px solid #334155; border-radius: 20px; padding: 2rem; }
.pipeline-title { color: #f1f5f9; margin-bottom: 1.5rem; }
.pipeline-steps { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.5rem; }
.pipeline-step { display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #0f172a; border-radius: 12px; }
.step-icon { width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-size: 1.25rem; }
.step-completed { background: rgba(16,185,129,0.2); color: #34d399; }
.step-active { background: rgba(79,70,229,0.2); color: #a5b4fc; animation: pulse 1s infinite; }
.step-pending { background: #334155; color: #64748b; }
.step-info { flex: 1; }
.step-info h4 { color: #f1f5f9; margin-bottom: 0.25rem; }
.step-info p { font-size: 0.75rem; color: #94a3b8; }
.status-badge { padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; }
.status-badge.step-completed { background: rgba(16,185,129,0.2); color: #34d399; }
.status-badge.step-active { background: rgba(79,70,229,0.2); color: #a5b4fc; animation: pulse 1s infinite; }
.status-badge.step-pending { background: #334155; color: #64748b; }

/* Telemetry */
.telemetry-panel { background: #0f172a; border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; }
.telemetry-header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
.telemetry-dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; animation: pulse 1s infinite; }
.telemetry-header h4 { color: #f1f5f9; }
.telemetry-logs { max-height: 200px; overflow-y: auto; }
.telemetry-entry { font-size: 0.75rem; font-family: monospace; padding: 0.5rem; background: #1e293b; border-radius: 6px; border-left: 3px solid #4f46e5; margin-bottom: 0.5rem; }
.log-time { color: #64748b; margin-right: 0.5rem; }
.log-channel { color: #a5b4fc; margin-right: 0.5rem; font-weight: 600; }
.log-message { color: #cbd5e1; }
.empty-logs { text-align: center; color: #64748b; padding: 2rem; }

/* Results */
.results-container { padding: 1.5rem; background: linear-gradient(135deg, rgba(16,185,129,0.1), rgba(79,70,229,0.1)); border-radius: 16px; border: 1px solid rgba(16,185,129,0.3); }
.results-title { font-size: 1.25rem; color: #34d399; margin-bottom: 1rem; }
.results-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
.result-card { background: #0f172a; padding: 1rem; border-radius: 12px; }
.result-card h4 { color: #cbd5e1; margin-bottom: 0.5rem; }
.result-card p { color: #f1f5f9; font-size: 0.875rem; font-weight: 600; }
.export-btn { width: 100%; padding: 0.75rem; background: linear-gradient(135deg, #10b981, #059669); border: none; border-radius: 12px; color: white; font-weight: 600; cursor: pointer; }

/* Projects Grid */
.page-title { font-size: 2rem; margin-bottom: 2rem; color: #f1f5f9; }
.projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 1.5rem; }
.project-card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 1.5rem; }
.project-header { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
.project-header h3 { color: #f1f5f9; }
.project-date { font-size: 0.75rem; color: #64748b; }
.project-description { font-size: 0.875rem; color: #94a3b8; margin-bottom: 1rem; }
.project-meta { display: flex; justify-content: space-between; align-items: center; }
.project-industry { font-size: 0.75rem; padding: 0.25rem 0.75rem; background: rgba(79,70,229,0.2); border-radius: 20px; color: #a5b4fc; }
.load-project-btn { padding: 0.25rem 0.75rem; background: #4f46e5; border: none; border-radius: 6px; color: white; cursor: pointer; }

/* Stats Grid */
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }
.stat-card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 1.5rem; text-align: center; }
.stat-card .stat-icon { font-size: 2rem; margin-bottom: 0.5rem; }
.stat-card .stat-number { font-size: 2rem; font-weight: 700; color: #f1f5f9; margin-bottom: 0.25rem; }
.stat-card .stat-label { font-size: 0.875rem; color: #94a3b8; }

/* Info Grid */
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin: 2rem 0; }
.info-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1rem; }
.info-card h3 { color: #f1f5f9; margin-bottom: 0.5rem; }
.info-card p { color: #94a3b8; }
.about-view { max-width: 800px; margin: 0 auto; text-align: center; }
.about-header { margin-bottom: 2rem; }
.logo-large { font-size: 4rem; margin-bottom: 1rem; }
.about-header h2 { color: #f1f5f9; font-size: 1.5rem; }
.about-header p { color: #64748b; }

/* Modal */
.modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; }
.modal-content { background: #1e293b; border-radius: 24px; padding: 2rem; max-width: 500px; width: 90%; }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.modal-header h2 { color: #f1f5f9; }
.close-modal { background: none; border: none; color: #94a3b8; font-size: 1.5rem; cursor: pointer; }

/* Public Homepage - Updated Colors (Less Shiny) */
.public-homepage { min-height: 100vh; background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); }
.public-nav { background: rgba(30, 41, 59, 0.95); backdrop-filter: blur(10px); padding: 1rem 2rem; position: sticky; top: 0; z-index: 100; border-bottom: 1px solid #334155; }
.nav-container { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
.nav-links { display: flex; gap: 2rem; align-items: center; }
.nav-links a { color: #cbd5e1; text-decoration: none; font-weight: 500; transition: color 0.2s; }
.nav-links a:hover { color: #a5b4fc; }
.nav-login-btn { background: transparent; border: 1px solid #6366f1; color: #a5b4fc; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
.nav-login-btn:hover { background: rgba(99,102,241,0.1); }
.nav-signup-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-weight: 600; }

.public-hero { max-width: 1200px; margin: 0 auto; padding: 4rem 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
.hero-badge { display: inline-block; background: rgba(99,102,241,0.2); padding: 0.5rem 1rem; border-radius: 50px; font-size: 0.875rem; color: #a5b4fc; margin-bottom: 1rem; }
.hero-title { font-size: 3rem; font-weight: 800; color: #f1f5f9; margin-bottom: 1rem; line-height: 1.2; }
.gradient-text { background: linear-gradient(135deg, #a5b4fc, #c084fc); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero-description { font-size: 1.125rem; color: #94a3b8; margin-bottom: 2rem; }
.hero-buttons { display: flex; gap: 1rem; margin-bottom: 2rem; }
.hero-primary-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
.hero-primary-btn:hover { transform: translateY(-2px); }
.hero-secondary-btn { background: transparent; border: 2px solid #6366f1; color: #a5b4fc; padding: 0.75rem 1.5rem; border-radius: 12px; cursor: pointer; transition: all 0.2s; }
.hero-secondary-btn:hover { background: rgba(99,102,241,0.1); }
.hero-stats { display: flex; gap: 2rem; }
.hero-stats .stat span { font-size: 1.5rem; font-weight: 700; color: #f1f5f9; display: block; }
.hero-stats .stat p { color: #94a3b8; font-size: 0.875rem; }
.hero-visual .visual-card { background: rgba(30, 41, 59, 0.8); backdrop-filter: blur(10px); border-radius: 24px; padding: 2rem; border: 1px solid #334155; }
.visual-header { font-size: 1.25rem; font-weight: 600; color: #f1f5f9; margin-bottom: 1rem; }
.visual-agents { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.agent-node { background: rgba(99,102,241,0.2); padding: 1rem; border-radius: 12px; text-align: center; color: #a5b4fc; border: 1px solid rgba(99,102,241,0.3); }

.public-features, .public-how-it-works, .public-pricing, .public-cta { background: #0f172a; padding: 4rem 2rem; }
.section-title { text-align: center; font-size: 2.5rem; margin-bottom: 3rem; color: #f1f5f9; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
.feature-card { text-align: center; padding: 2rem; border-radius: 16px; background: #1e293b; border: 1px solid #334155; transition: transform 0.2s; }
.feature-card:hover { transform: translateY(-4px); }
.feature-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.feature-card h3 { color: #f1f5f9; margin-bottom: 0.5rem; }
.feature-card p { color: #94a3b8; }

.steps-container { display: flex; justify-content: center; align-items: center; gap: 2rem; max-width: 1000px; margin: 0 auto; }
.step { text-align: center; flex: 1; }
.step-number { width: 50px; height: 50px; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; margin: 0 auto 1rem; }
.step h3 { color: #f1f5f9; margin-bottom: 0.5rem; }
.step p { color: #94a3b8; }
.step-arrow { font-size: 2rem; color: #6366f1; }

.pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
.pricing-card { background: #1e293b; border-radius: 16px; padding: 2rem; text-align: center; position: relative; border: 1px solid #334155; transition: transform 0.2s; }
.pricing-card:hover { transform: translateY(-4px); }
.pricing-card.popular { border: 2px solid #6366f1; transform: scale(1.02); }
.popular-badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.25rem 1rem; border-radius: 20px; font-size: 0.75rem; }
.pricing-card h3 { color: #f1f5f9; margin-bottom: 1rem; }
.price { font-size: 2rem; font-weight: bold; color: #a5b4fc; margin: 1rem 0; }
.price span { font-size: 0.875rem; color: #64748b; }
.pricing-card ul { text-align: left; margin: 1.5rem 0; list-style: none; }
.pricing-card li { margin-bottom: 0.5rem; color: #94a3b8; }
.pricing-btn { width: 100%; padding: 0.75rem; background: #334155; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; color: #f1f5f9; transition: background 0.2s; }
.pricing-btn:hover { background: #475569; }
.pricing-btn.primary { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; }

.public-cta { text-align: center; background: linear-gradient(135deg, #4f46e5, #7c3aed); }
.public-cta h2 { font-size: 2rem; margin-bottom: 1rem; color: white; }
.cta-button { background: white; color: #4f46e5; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.125rem; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
.cta-button:hover { transform: translateY(-2px); }

.public-footer { background: #0f172a; border-top: 1px solid #334155; padding: 2rem; text-align: center; }
.footer-content { max-width: 1200px; margin: 0 auto; }
.footer-logo { display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 1rem; color: #f1f5f9; }
.footer-links { display: flex; justify-content: center; gap: 2rem; margin-bottom: 1rem; }
.footer-links a { color: #94a3b8; text-decoration: none; transition: color 0.2s; }
.footer-links a:hover { color: #a5b4fc; }
.footer-copyright { color: #64748b; font-size: 0.875rem; }

@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }

@media (max-width: 768px) {
  .sidebar { width: 80px; padding: 1rem; }
  .logo-text, .nav-item span, .user-info, .logout-btn span { display: none; }
  .logout-btn { padding: 0.5rem; }
  .logout-icon { font-size: 1.25rem; }
  .main-content { margin-left: 80px; }
  .form-row { grid-template-columns: 1fr; }
  .hero-title { font-size: 2rem; }
  .public-hero { grid-template-columns: 1fr; text-align: center; }
  .steps-container { flex-direction: column; }
  .step-arrow { transform: rotate(90deg); }
  .nav-links { gap: 1rem; }
  .nav-links a { display: none; }
}
</style>