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
            <button @click="scrollToFeatures" class="hero-secondary-btn">Learn More</button>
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
          <div class="logo-container">
            <div class="logo-icon"><span>S</span></div>
            <span class="logo-text">Startup Builder AI</span>
          </div>
          <nav class="nav-menu">
            <button v-for="item in menuItems" :key="item.id" @click="currentView = item.id" :class="['nav-item', currentView === item.id ? 'active' : '']">
              <span class="nav-icon">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </button>
          </nav>
        </div>
        <div class="user-section">
          <div class="user-profile" @click="showProfileModal = true">
            <div class="avatar" :style="{ background: currentUser?.avatarColor || '#4f46e5' }">{{ currentUser?.fullName?.charAt(0).toUpperCase() || 'U' }}</div>
            <div class="user-info">
              <p class="user-name">{{ currentUser?.fullName || 'User' }}</p>
              <p class="user-email">{{ currentUser?.email || 'user@example.com' }}</p>
            </div>
          </div>
          <button @click="handleLogout" class="logout-btn">
            <span class="logout-icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main class="main-content">
        <!-- HOME DASHBOARD -->
        <div v-if="currentView === 'home'" class="enhanced-dashboard">
          <div class="welcome-section-enhanced">
            <div class="welcome-text">
              <h1>Welcome back, {{ currentUser?.fullName || 'Entrepreneur' }}! 👋</h1>
              <p>Here's what's happening with your startup journey today.</p>
            </div>
            <div class="date-badge">{{ currentDate }}</div>
          </div>

          <div class="metrics-grid-enhanced">
            <div class="metric-card-enhanced">
              <div class="metric-icon">📊</div>
              <div class="metric-content">
                <h3>Total Projects</h3>
                <div class="metric-value">{{ savedProjects.length }}</div>
                <span class="metric-change positive">Saved projects</span>
              </div>
            </div>
            <div class="metric-card-enhanced">
              <div class="metric-icon">✅</div>
              <div class="metric-content">
                <h3>Completed</h3>
                <div class="metric-value">{{ savedProjects.filter(p => p.status === 'completed').length }}</div>
                <span class="metric-change positive">{{ getCompletedPercentage }}% rate</span>
              </div>
            </div>
            <div class="metric-card-enhanced">
              <div class="metric-icon">🚀</div>
              <div class="metric-content">
                <h3>Active</h3>
                <div class="metric-value">{{ savedProjects.filter(p => p.status === 'in-progress').length }}</div>
                <span class="metric-change">In progress</span>
              </div>
            </div>
            <div class="metric-card-enhanced">
              <div class="metric-icon">⭐</div>
              <div class="metric-content">
                <h3>Success Rate</h3>
                <div class="metric-value">{{ getSuccessRate }}%</div>
                <span class="metric-change positive">Great!</span>
              </div>
            </div>
          </div>

          <div class="quick-actions-section">
            <h2>Quick Actions</h2>
            <div class="actions-grid">
              <button @click="currentView = 'new-project'" class="action-card primary">
                <span class="action-icon">✨</span>
                <div class="action-info">
                  <h3>New Business Plan</h3>
                  <p>Start a new project</p>
                </div>
              </button>
              <button @click="currentView = 'projects'" class="action-card">
                <span class="action-icon">📁</span>
                <div class="action-info">
                  <h3>My Projects</h3>
                  <p>View all ({{ savedProjects.length }})</p>
                </div>
              </button>
              <button @click="exportAllData" class="action-card">
                <span class="action-icon">📦</span>
                <div class="action-info">
                  <h3>Export Data</h3>
                  <p>Download projects</p>
                </div>
              </button>
            </div>
          </div>

          <div class="recent-projects-section">
            <div class="section-header">
              <h2>Recent Projects</h2>
              <button @click="currentView = 'projects'" class="view-all-btn">View All →</button>
            </div>
            <div class="recent-projects-grid">
              <div v-for="project in recentProjectsList" :key="project.id" class="recent-project-card" @click="loadProject(project)">
                <div class="project-icon">{{ getProjectIcon(project.industry) }}</div>
                <div class="project-details">
                  <h4>{{ project.name }}</h4>
                  <p>{{ project.description?.substring(0, 60) || 'No description' }}...</p>
                  <div class="project-footer">
                    <span class="project-date">{{ project.date }}</span>
                    <span :class="['project-status-badge', project.status]">{{ getStatusText(project.status) }}</span>
                  </div>
                </div>
              </div>
              <div v-if="recentProjectsList.length === 0" class="empty-projects">
                <p>No projects yet. Click "New Business Plan" to get started!</p>
              </div>
            </div>
          </div>
        </div>

        <!-- SAVED PROJECTS VIEW -->
        <div v-if="currentView === 'projects'" class="projects-view">
          <h1 class="page-title">My Saved Projects</h1>
          <div class="projects-stats-bar">
            <div class="stat-item"><span class="stat-label">Total</span><span class="stat-number">{{ savedProjects.length }}</span></div>
            <div class="stat-item"><span class="stat-label">Completed</span><span class="stat-number">{{ savedProjects.filter(p => p.status === 'completed').length }}</span></div>
            <div class="stat-item"><span class="stat-label">In Progress</span><span class="stat-number">{{ savedProjects.filter(p => p.status === 'in-progress').length }}</span></div>
          </div>
          
          <div v-if="savedProjects.length === 0" class="empty-state">
            <div class="empty-icon">📁</div>
            <h3>No Projects Yet</h3>
            <p>Create your first business plan to get started!</p>
            <button @click="currentView = 'new-project'" class="create-first-btn">Create New Project →</button>
          </div>
          
          <div v-else class="projects-grid">
            <div v-for="project in savedProjects" :key="project.id" class="project-card">
              <div class="project-header">
                <div class="project-icon-large">{{ getProjectIcon(project.industry) }}</div>
                <div>
                  <h3>{{ project.name }}</h3>
                  <span class="project-date">{{ project.date }}</span>
                </div>
                <button @click="deleteProject(project.id)" class="delete-project-btn">🗑️</button>
              </div>
              <p class="project-description">{{ project.description?.substring(0, 100) || 'No description' }}...</p>
              <div class="project-progress">
                <div class="progress-bar"><div class="progress-fill" :style="{ width: project.progress || '100%' }"></div></div>
                <span class="progress-text">{{ project.progress || '100%' }}</span>
              </div>
              <div class="project-meta">
                <span class="project-industry">{{ project.industry }}</span>
                <div class="project-actions">
                  <button @click="loadProject(project)" class="load-project-btn">📂 Open</button>
                  <button @click="viewProjectResults(project)" class="view-results-btn" v-if="project.status === 'completed'">📊 Results</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- CREATE NEW PROJECT -->
        <div v-if="currentView === 'new-project'" class="project-form-container">
          <div class="form-card">
            <h2 class="form-title">{{ editingProject ? 'Edit Project' : 'Create Business Plan' }}</h2>
            <p class="form-subtitle">{{ editingProject ? 'Update your idea' : 'Fill in your startup details' }}</p>
            
            <div class="form-group">
              <label class="form-label">Project Name *</label>
              <input type="text" v-model="projectForm.name" class="form-input" placeholder="e.g., AI Learning Platform">
            </div>
            
            <div class="form-group">
              <label class="form-label">Your Startup Idea *</label>
              <textarea v-model="projectForm.description" rows="5" class="form-textarea" placeholder="Describe your startup idea..."></textarea>
              <div class="char-counter">{{ projectForm.description.length }}/1000</div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Industry</label>
                <select v-model="projectForm.industry" class="form-select">
                  <option>AI & Machine Learning</option>
                  <option>Fintech & Blockchain</option>
                  <option>HealthTech & Biotech</option>
                  <option>EdTech & E-Learning</option>
                  <option>SaaS & Cloud Computing</option>
                  <option>GreenTech & Sustainability</option>
                  <option>E-commerce & Retail</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Target Audience</label>
                <select v-model="projectForm.audience" class="form-select">
                  <option>B2B Enterprises</option>
                  <option>B2C Consumers</option>
                  <option>SMBs</option>
                </select>
              </div>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Business Model</label>
                <select v-model="projectForm.model" class="form-select">
                  <option>SaaS Subscription</option>
                  <option>Transaction Based</option>
                  <option>Freemium</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Team Size</label>
                <select v-model="projectForm.teamSize" class="form-select">
                  <option>Solo Founder (1 person)</option>
                  <option>Small Team (2-5)</option>
                  <option>Medium Team (6-20)</option>
                  <option>Large Team (21+)</option>
                </select>
              </div>
            </div>
            
            <div class="form-buttons">
              <button @click="cancelEdit" class="cancel-button" v-if="editingProject">Cancel</button>
              <button @click="startGeneration" :disabled="isGenerating" class="generate-button">
                {{ isGenerating ? '⏳ AI Agents Working...' : (editingProject ? '💾 Update' : '🚀 Generate') }}
              </button>
            </div>
          </div>

          <!-- Pipeline -->
          <div v-if="isGenerating || pipelineStep > 0" class="pipeline-container">
            <h3 class="pipeline-title">🤖 AI Agent Pipeline</h3>
            <div class="pipeline-steps">
              <div v-for="(agent, idx) in agentRegistry" :key="agent.name" class="pipeline-step">
                <div :class="['step-icon', getStepStatus(idx)]">{{ getStepIcon(idx) }}</div>
                <div class="step-info"><h4>{{ agent.name }}</h4><p>{{ agent.desc }}</p></div>
                <div><span :class="['status-badge', getStepStatus(idx)]">{{ getStepText(idx) }}</span></div>
              </div>
            </div>
            
            <div class="telemetry-panel">
              <div class="telemetry-header"><div class="telemetry-dot"></div><h4>Live Logs</h4></div>
              <div class="telemetry-logs">
                <div v-for="(log, idx) in telemetryLogs" :key="idx" class="telemetry-entry">
                  <span class="log-time">{{ log.time }}</span>
                  <span class="log-channel">{{ log.channel }}</span>
                  <span class="log-message">{{ log.message }}</span>
                </div>
              </div>
            </div>
            
            <div v-if="pipelineStep >= 4 && !isGenerating && generatedResults" class="results-container">
              <h3 class="results-title">✨ Your Business Plan is Ready!</h3>
              <div class="results-grid">
                <div class="result-card"><h4>TAM</h4><p class="result-value">{{ generatedResults.marketAnalysis?.tam || generatedResults.tam || 'N/A' }}</p></div>
                <div class="result-card"><h4>CAGR</h4><p class="result-value">{{ generatedResults.marketAnalysis?.cagr || generatedResults.cagr || 'N/A' }}</p></div>
                <div class="result-card"><h4>Year 1 Revenue</h4><p class="result-value">{{ generatedResults.financialProjections?.year1?.revenue || generatedResults.revenueYear1 || 'N/A' }}</p></div>
                <div class="result-card"><h4>Health Score</h4><p class="result-value">{{ generatedResults.healthScore?.overall || generatedResults.healthScore || 'N/A' }}/100</p></div>
              </div>
              <div class="result-actions">
                <button @click="saveProject" class="export-btn">💾 Save Project</button>
                <button @click="regenerateProject" class="regenerate-btn">🔄 Regenerate</button>
              </div>
            </div>
          </div>
        </div>

        <!-- ANALYTICS -->
        <div v-if="currentView === 'results'" class="analytics-view">
          <h1 class="page-title">Analytics Dashboard</h1>
          <div class="stats-grid-enhanced">
            <div class="stat-card-enhanced"><div class="stat-icon">📊</div><div class="stat-number">{{ getSuccessRate }}%</div><div class="stat-label">Success Rate</div></div>
            <div class="stat-card-enhanced"><div class="stat-icon">📁</div><div class="stat-number">{{ savedProjects.length }}</div><div class="stat-label">Total Projects</div></div>
            <div class="stat-card-enhanced"><div class="stat-icon">✅</div><div class="stat-number">{{ savedProjects.filter(p => p.status === 'completed').length }}</div><div class="stat-label">Completed</div></div>
          </div>
        </div>

        <!-- SETTINGS -->
        <div v-if="currentView === 'settings'" class="settings-view">
          <h1 class="page-title">Settings</h1>
          <div class="form-card">
            <div class="form-group"><label class="form-label">Full Name</label><input type="text" v-model="settings.fullName" class="form-input"></div>
            <div class="form-group"><label class="form-label">Email</label><input type="email" v-model="settings.email" class="form-input"></div>
            <div class="form-group"><label class="form-label">Company</label><input type="text" v-model="settings.company" class="form-input"></div>
            <button @click="saveSettings" class="generate-button">Save Settings</button>
          </div>
        </div>

        <!-- ABOUT -->
        <div v-if="currentView === 'about'" class="about-view">
          <div class="about-header"><div class="logo-large">🚀</div><h2>Startup Builder AI</h2><p>Version 3.2.0</p></div>
          <div class="info-grid">
            <div class="info-card"><h3>🤖 AI Agents</h3><p>4 specialized agents</p></div>
            <div class="info-card"><h3>⚡ Performance</h3><p>2-3 minute generation</p></div>
            <div class="info-card"><h3>🔒 Security</h3><p>End-to-end encryption</p></div>
          </div>
        </div>
      </main>
    </div>

    <!-- Edit Profile Modal -->
    <div v-if="showProfileModal" class="modal-overlay" @click.self="showProfileModal = false">
      <div class="modal-content">
        <div class="modal-header"><h2>Edit Profile</h2><button class="close-modal" @click="showProfileModal = false">×</button></div>
        <div class="form-group"><label>Full Name</label><input type="text" v-model="editForm.fullName" class="form-input"></div>
        <div class="form-group"><label>Company</label><input type="text" v-model="editForm.company" class="form-input"></div>
        <button @click="updateProfile" class="auth-btn" style="width:100%">Save Changes</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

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
const editingProject = ref(null)
const generatedResults = ref(null)

// Form States
const loginForm = reactive({ email: '', password: '' })
const registerForm = reactive({ fullName: '', email: '', password: '', confirmPassword: '' })
const profileForm = reactive({ fullName: '', company: '', role: '', industry: '' })
const editForm = reactive({ fullName: '', company: '' })
const settings = reactive({ fullName: '', email: '', company: '' })

// Project Form
const projectForm = reactive({ 
  name: '',
  description: 'An AI-powered platform for personalized STEM learning.', 
  industry: 'AI & Machine Learning', 
  audience: 'B2B Enterprises', 
  model: 'SaaS Subscription', 
  teamSize: 'Small Team (2-5)',
  fundingStage: 'Seed Stage',
  targetMarket: 'Global'
})

// Saved Projects
const savedProjects = ref([])

// Menu Items
const menuItems = [
  { id: 'home', label: 'Dashboard', icon: '🏠' },
  { id: 'projects', label: 'My Projects', icon: '📁' },
  { id: 'new-project', label: 'New Project', icon: '✨' },
  { id: 'results', label: 'Analytics', icon: '📊' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
  { id: 'about', label: 'About', icon: 'ℹ️' }
]

// Agents
const agentRegistry = [
  { name: 'Idea Analysis Agent', short: 'Idea', desc: 'Analyzing market viability...' },
  { name: 'Market Research Agent', short: 'Market', desc: 'Computing TAM, SAM, SOM...' },
  { name: 'Business Strategy Agent', short: 'Strategy', desc: 'Developing financial models...' },
  { name: 'Pitch Generation Agent', short: 'Pitch', desc: 'Creating pitch deck...' }
]

// Local fallback generator
const generateIndustryData = (industry, description, model) => {
  const data = {
    'AI & Machine Learning': { 
      tam: '$158B', 
      cagr: '38.5%', 
      revenueYear1: '$8.2M', 
      healthScore: 88, 
      healthMessage: 'Excellent market timing',
      sam: '$42B',
      som: '$8.5B'
    },
    'Fintech & Blockchain': { 
      tam: '$214B', 
      cagr: '42.3%', 
      revenueYear1: '$12.5M', 
      healthScore: 85, 
      healthMessage: 'High growth potential',
      sam: '$67B',
      som: '$12.3B'
    },
    'HealthTech & Biotech': { 
      tam: '$96B', 
      cagr: '28.7%', 
      revenueYear1: '$5.2M', 
      healthScore: 87, 
      healthMessage: 'Strong market need',
      sam: '$28B',
      som: '$4.2B'
    },
    'EdTech & E-Learning': { 
      tam: '$74B', 
      cagr: '25.8%', 
      revenueYear1: '$6.8M', 
      healthScore: 86, 
      healthMessage: 'Proven demand',
      sam: '$22B',
      som: '$3.8B'
    },
    'SaaS & Cloud Computing': { 
      tam: '$86B', 
      cagr: '32.4%', 
      revenueYear1: '$7.2M', 
      healthScore: 89, 
      healthMessage: 'Strong unit economics',
      sam: '$24B',
      som: '$4.5B'
    },
    'GreenTech & Sustainability': { 
      tam: '$52B', 
      cagr: '35.6%', 
      revenueYear1: '$4.5M', 
      healthScore: 84, 
      healthMessage: 'ESG momentum',
      sam: '$15B',
      som: '$2.8B'
    },
    'E-commerce & Retail': { 
      tam: '$142B', 
      cagr: '22.4%', 
      revenueYear1: '$9.2M', 
      healthScore: 83, 
      healthMessage: 'Proven model',
      sam: '$38B',
      som: '$6.2B'
    }
  };
  return data[industry] || { tam: '$62B', cagr: '28.5%', revenueYear1: '$6.5M', healthScore: 85, healthMessage: 'Strong potential', sam: '$18B', som: '$3.2B' };
};

// Load/Save Projects
const loadProjects = () => {
  const stored = localStorage.getItem('startupBuilderProjects')
  if (stored) {
    savedProjects.value = JSON.parse(stored)
  }
  if (savedProjects.value.length === 0) {
    savedProjects.value = [
      { id: 1, name: 'AI Learning Platform', date: 'Dec 10, 2024', description: 'Personalized STEM education platform', industry: 'EdTech', status: 'completed', progress: '100%' },
      { id: 2, name: 'DeFi Wallet App', date: 'Dec 5, 2024', description: 'Decentralized finance management', industry: 'Fintech', status: 'completed', progress: '100%' }
    ]
    saveProjects()
  }
}

const saveProjects = () => {
  localStorage.setItem('startupBuilderProjects', JSON.stringify(savedProjects.value))
}

// Computed
const currentDate = computed(() => new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))
const recentProjectsList = computed(() => [...savedProjects.value].slice(0, 3))
const getSuccessRate = computed(() => {
  if (!savedProjects.value.length) return 0
  const completed = savedProjects.value.filter(p => p.status === 'completed').length
  return Math.round((completed / savedProjects.value.length) * 100)
})
const getCompletedPercentage = computed(() => getSuccessRate.value)

// Helper Functions
const getProjectIcon = (industry) => {
  const icons = { 'EdTech': '📚', 'Fintech': '💰', 'HealthTech': '🏥', 'AI & Machine Learning': '🤖' }
  return icons[industry] || '🚀'
}

const getStatusText = (status) => {
  const map = { 'completed': '✓ Completed', 'in-progress': '⟳ In Progress', 'draft': '📝 Draft' }
  return map[status] || status
}

const scrollToFeatures = () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
const resetForm = () => {
  projectForm.name = ''
  projectForm.description = 'An AI-powered platform for personalized STEM learning.'
  projectForm.industry = 'AI & Machine Learning'
  projectForm.audience = 'B2B Enterprises'
  projectForm.model = 'SaaS Subscription'
  projectForm.teamSize = 'Small Team (2-5)'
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

const changeAvatarColor = () => {
  const colors = ['#4f46e5', '#7c3aed', '#2563eb', '#0891b2', '#059669']
  avatarColor.value = colors[Math.floor(Math.random() * colors.length)]
}

const completeProfile = () => {
  currentUser.value = {
    fullName: profileForm.fullName,
    email: registerForm.email || loginForm.email,
    company: profileForm.company,
    role: profileForm.role,
    avatarColor: avatarColor.value
  }
  settings.fullName = currentUser.value.fullName
  settings.email = currentUser.value.email
  isLoggedIn.value = true
  showAuthForms.value = false
  loadProjects()
}

const skipProfileSetup = () => {
  currentUser.value = { fullName: registerForm.fullName || 'User', email: registerForm.email || loginForm.email, avatarColor: avatarColor.value }
  isLoggedIn.value = true
  showAuthForms.value = false
  loadProjects()
}

const updateProfile = () => {
  currentUser.value = { ...currentUser.value, ...editForm }
  showProfileModal.value = false
  alert('✅ Profile updated!')
}

const saveSettings = () => {
  currentUser.value = { ...currentUser.value, ...settings }
  alert('✅ Settings saved!')
}

const loadProject = (project) => {
  projectForm.name = project.name
  projectForm.description = project.description
  projectForm.industry = project.industry
  projectForm.audience = project.audience || 'B2B Enterprises'
  projectForm.model = project.model || 'SaaS Subscription'
  projectForm.teamSize = project.teamSize || 'Small Team (2-5)'
  editingProject.value = project
  currentView.value = 'new-project'
}

const deleteProject = (id) => {
  if (confirm('Delete this project?')) {
    savedProjects.value = savedProjects.value.filter(p => p.id !== id)
    saveProjects()
    alert('✅ Deleted')
  }
}

const viewProjectResults = (project) => {
  if (project.generatedResults) {
    const results = project.generatedResults;
    alert(`📊 Detailed Results for "${project.name}"\n\n` +
      `🏆 Health Score: ${results.healthScore?.overall || results.healthScore || 85}/100\n` +
      `📈 Market Size: ${results.marketAnalysis?.tam || results.tam || 'N/A'}\n` +
      `💰 Year 1 Revenue: ${results.financialProjections?.year1?.revenue || results.revenueYear1 || 'N/A'}\n` +
      `🚀 Growth Rate: ${results.marketAnalysis?.cagr || results.cagr || 'N/A'}\n` +
      `🎯 Target Market: ${results.marketAnalysis?.som || results.som || 'N/A'}\n\n` +
      `💡 Recommendation: ${results.healthScore?.recommendation || 'Strong potential'}`);
  } else {
    alert(`📊 ${project.name}\n\nComplete the generation to see full results!`);
  }
}

const cancelEdit = () => {
  editingProject.value = null
  resetForm()
  currentView.value = 'projects'
}

const exportAllData = () => {
  const data = { projects: savedProjects.value, user: currentUser.value }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `export-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(url)
  alert('📦 Exported!')
}

// Generation Functions
const pushLog = (channel, message) => {
  telemetryLogs.value.unshift({ time: new Date().toLocaleTimeString(), channel, message })
}

// MAIN GENERATION FUNCTION - Connects to backend
const startGeneration = async () => {
  if (isGenerating.value) return;
  if (!projectForm.name) {
    alert('Please enter a project name');
    return;
  }
  
  isGenerating.value = true;
  pipelineStep.value = 0;
  telemetryLogs.value = [];
  generatedResults.value = null;
  
  pushLog('[SYS]', '🚀 Connecting to AI Backend...');
  pushLog('[SYS]', `📝 Project: "${projectForm.name}"`);
  pushLog('[SYS]', `🏭 Industry: ${projectForm.industry}`);
  pushLog('[SYS]', `💼 Business Model: ${projectForm.model}`);
  pushLog('[SYS]', `👥 Team Size: ${projectForm.teamSize}`);
  
  // Simulate agent steps for visual feedback
  let step = 0;
  const stepInterval = setInterval(() => {
    if (step < agentRegistry.length) {
      pushLog(`[${agentRegistry[step].short}A]`, agentRegistry[step].desc);
      pipelineStep.value = step + 1;
      step++;
    } else {
      clearInterval(stepInterval);
    }
  }, 1500);
  
  try {
    // Call the real backend
    const response = await fetch('http://localhost:5000/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        industry: projectForm.industry,
        description: projectForm.description,
        businessModel: projectForm.model,
        teamSize: projectForm.teamSize,
        projectName: projectForm.name
      })
    });
    
    const result = await response.json();
    
    if (result.success) {
      clearInterval(stepInterval);
      pipelineStep.value = 4;
      generatedResults.value = result.data;
      
      pushLog('[SYS]', '✅ Generation complete! Business plan ready.');
      pushLog('[SYS]', `📊 Health Score: ${result.data.healthScore?.overall || result.data.healthScore}/100`);
      pushLog('[SYS]', `💰 Projected Year 1 Revenue: ${result.data.financialProjections?.year1?.revenue || result.data.revenueYear1}`);
      pushLog('[SYS]', `📈 Market Size: ${result.data.marketAnalysis?.tam || result.data.tam}`);
    } else {
      throw new Error(result.error || 'Generation failed');
    }
  } catch (error) {
    clearInterval(stepInterval);
    pushLog('[ERR]', `Backend error: ${error.message}`);
    console.error('Backend error:', error);
    
    // Fallback to local generation if backend fails
    pushLog('[SYS]', '⚠️ Using local fallback generation...');
    const fallbackResults = generateIndustryData(projectForm.industry, projectForm.description, projectForm.model);
    generatedResults.value = fallbackResults;
    pushLog('[SYS]', '✅ Fallback generation complete!');
  } finally {
    isGenerating.value = false;
  }
};

// Save Project with full data
const saveProject = () => {
  const newProject = {
    id: editingProject.value?.id || Date.now(),
    name: projectForm.name,
    description: projectForm.description,
    industry: projectForm.industry,
    audience: projectForm.audience,
    model: projectForm.model,
    teamSize: projectForm.teamSize,
    status: 'completed',
    progress: '100%',
    date: new Date().toLocaleDateString(),
    generatedResults: generatedResults.value,
    financialData: generatedResults.value?.financialProjections,
    marketData: generatedResults.value?.marketAnalysis
  };
  
  if (editingProject.value) {
    const index = savedProjects.value.findIndex(p => p.id === editingProject.value.id);
    if (index !== -1) savedProjects.value[index] = newProject;
  } else {
    savedProjects.value.unshift(newProject);
  }
  
  saveProjects();
  alert('✅ Project saved successfully!');
  editingProject.value = null;
  resetForm();
  currentView.value = 'projects';
};

const regenerateProject = () => {
  startGeneration();
};

const handleLogout = () => {
  if (confirm('Logout?')) {
    isLoggedIn.value = false
    showAuthForms.value = false
    currentUser.value = null
  }
}

// Pipeline Helpers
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

// Load projects on mount
loadProjects()
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; min-height: 100vh; }

/* Auth Styles */
.auth-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2rem; background: #0f172a; }
.auth-card { background: #1e293b; border-radius: 24px; padding: 2.5rem; width: 100%; max-width: 500px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); }
.auth-header { text-align: center; margin-bottom: 2rem; }
.auth-logo { font-size: 3rem; margin-bottom: 1rem; }
.auth-header h1 { font-size: 1.75rem; color: #f1f5f9; }
.auth-header p { color: #94a3b8; }
.auth-form { display: flex; flex-direction: column; gap: 1.25rem; }
.auth-input-group { display: flex; flex-direction: column; gap: 0.5rem; }
.auth-input-group label { font-size: 0.875rem; font-weight: 600; color: #cbd5e1; }
.auth-input { padding: 0.75rem 1rem; border: 1px solid #334155; background: #0f172a; border-radius: 12px; color: #f1f5f9; }
.auth-input:focus { outline: none; border-color: #6366f1; }
.auth-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.875rem; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
.auth-btn:hover { transform: translateY(-2px); }
.auth-switch { text-align: center; font-size: 0.875rem; color: #94a3b8; margin-top: 1rem; }
.auth-link { background: none; border: none; color: #818cf8; cursor: pointer; }
.back-home-btn { background: none; border: 1px solid #334155; color: #94a3b8; cursor: pointer; margin-top: 1rem; width: 100%; padding: 0.5rem; border-radius: 8px; }
.profile-avatar { display: flex; flex-direction: column; align-items: center; gap: 1rem; margin-bottom: 1.5rem; }
.avatar-preview { width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: bold; color: white; }
.change-avatar-btn { background: #334155; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; color: #f1f5f9; }
.skip-btn { background: transparent; border: 1px solid #334155; padding: 0.75rem; border-radius: 12px; cursor: pointer; margin-top: 0.5rem; color: #94a3b8; }

/* App Container */
.app-container { min-height: 100vh; background: #0f172a; display: flex; }
.sidebar { width: 280px; background: #1e293b; border-right: 1px solid #334155; display: flex; flex-direction: column; justify-content: space-between; padding: 1.5rem; position: fixed; height: 100vh; }
.logo-container { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 2rem; }
.logo-icon { width: 40px; height: 40px; border-radius: 12px; background: linear-gradient(135deg, #4f46e5, #7c3aed); display: flex; align-items: center; justify-content: center; }
.logo-icon span { font-size: 1.25rem; font-weight: 900; color: white; }
.logo-text { font-size: 1rem; font-weight: 700; color: #f1f5f9; }
.nav-menu { display: flex; flex-direction: column; gap: 0.5rem; }
.nav-item { width: 100%; display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; font-size: 0.875rem; font-weight: 500; border-radius: 12px; background: transparent; border: none; cursor: pointer; color: #94a3b8; transition: all 0.2s; }
.nav-item:hover { background: #334155; color: #f1f5f9; }
.nav-item.active { background: linear-gradient(135deg, rgba(79,70,229,0.2), rgba(124,58,237,0.2)); color: #a5b4fc; border: 1px solid rgba(79,70,229,0.4); }
.nav-icon { font-size: 1.125rem; }
.user-section { display: flex; flex-direction: column; gap: 0.75rem; margin-top: auto; }
.user-profile { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: #0f172a; border: 1px solid #334155; border-radius: 12px; cursor: pointer; }
.user-profile:hover { background: #334155; }
.avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; color: white; }
.user-info { flex: 1; }
.user-name { font-size: 0.875rem; font-weight: 600; color: #f1f5f9; }
.user-email { font-size: 0.75rem; color: #94a3b8; }
.logout-btn { display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.75rem; background: #dc2626; border: none; border-radius: 12px; color: white; cursor: pointer; }
.logout-btn:hover { background: #b91c1c; }
.main-content { flex: 1; margin-left: 280px; padding: 2rem; overflow-y: auto; min-height: 100vh; }

/* Dashboard - IMPROVED TEXT VISIBILITY */
.enhanced-dashboard { max-width: 1200px; margin: 0 auto; }
.welcome-section-enhanced { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
.welcome-text h1 { font-size: 1.75rem; color: #ffffff; font-weight: 700; }
.welcome-text p { color: #cbd5e1; font-size: 1rem; }
.date-badge { background: #1e293b; padding: 0.5rem 1rem; border-radius: 12px; color: #a5b4fc; font-size: 0.875rem; border: 1px solid #4f46e5; }

.metrics-grid-enhanced { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
.metric-card-enhanced { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 1.5rem; display: flex; align-items: center; gap: 1rem; }
.metric-icon { font-size: 2rem; }
.metric-content h3 { font-size: 0.875rem; color: #94a3b8; margin-bottom: 0.5rem; }
.metric-value { font-size: 1.75rem; font-weight: 700; color: #ffffff; }
.metric-change { font-size: 0.75rem; color: #64748b; }
.metric-change.positive { color: #34d399; }

.quick-actions-section { margin-bottom: 2rem; }
.quick-actions-section h2 { color: #ffffff; margin-bottom: 1rem; font-size: 1.25rem; }
.actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
.action-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1rem; display: flex; align-items: center; gap: 1rem; cursor: pointer; transition: all 0.2s; }
.action-card:hover { background: #334155; transform: translateY(-2px); }
.action-card.primary { border-color: #4f46e5; background: rgba(79,70,229,0.1); }
.action-icon { font-size: 1.5rem; }
.action-info h3 { color: #ffffff; font-size: 0.875rem; margin-bottom: 0.25rem; }
.action-info p { color: #94a3b8; font-size: 0.75rem; }

.recent-projects-section { margin-bottom: 2rem; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
.section-header h2 { color: #ffffff; font-size: 1.25rem; }
.view-all-btn { background: transparent; border: 1px solid #334155; color: #94a3b8; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; }
.view-all-btn:hover { background: #334155; color: #ffffff; }

.recent-projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem; }
.recent-project-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1rem; display: flex; gap: 1rem; cursor: pointer; transition: all 0.2s; }
.recent-project-card:hover { background: #334155; transform: translateY(-2px); }
.project-icon { font-size: 2rem; }
.project-details h4 { color: #ffffff; font-size: 1rem; margin-bottom: 0.25rem; }
.project-details p { color: #cbd5e1; font-size: 0.75rem; line-height: 1.4; }
.project-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem; }
.project-date { font-size: 0.7rem; color: #94a3b8; }
.project-status-badge { font-size: 0.7rem; padding: 0.2rem 0.5rem; border-radius: 20px; }
.project-status-badge.completed { background: rgba(16,185,129,0.2); color: #34d399; }

/* Projects View */
.projects-view { max-width: 1200px; margin: 0 auto; }
.page-title { font-size: 2rem; margin-bottom: 2rem; color: #ffffff; }
.projects-stats-bar { display: flex; gap: 1.5rem; background: #1e293b; padding: 1rem; border-radius: 12px; margin-bottom: 2rem; }
.stat-item { display: flex; flex-direction: column; }
.stat-label { font-size: 0.75rem; color: #94a3b8; }
.stat-number { font-size: 1.25rem; font-weight: 700; color: #ffffff; }

.projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 1.5rem; }
.project-card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 1.5rem; transition: transform 0.2s; }
.project-card:hover { transform: translateY(-2px); }
.project-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
.project-icon-large { font-size: 2rem; }
.project-header h3 { color: #ffffff; font-size: 1.125rem; }
.project-date { font-size: 0.7rem; color: #94a3b8; display: block; margin-top: 0.25rem; }
.delete-project-btn { background: none; border: none; font-size: 1.25rem; cursor: pointer; margin-left: auto; opacity: 0.6; color: #ef4444; }
.delete-project-btn:hover { opacity: 1; }
.project-description { color: #cbd5e1; font-size: 0.875rem; margin-bottom: 1rem; line-height: 1.5; }
.project-progress { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
.progress-bar { flex: 1; height: 6px; background: #334155; border-radius: 3px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg, #4f46e5, #7c3aed); }
.progress-text { font-size: 0.7rem; color: #94a3b8; }
.project-meta { display: flex; justify-content: space-between; align-items: center; }
.project-industry { font-size: 0.75rem; padding: 0.25rem 0.75rem; background: rgba(79,70,229,0.2); border-radius: 20px; color: #a5b4fc; }
.project-actions { display: flex; gap: 0.5rem; }
.load-project-btn, .view-results-btn { padding: 0.25rem 0.75rem; border-radius: 6px; cursor: pointer; font-size: 0.75rem; }
.load-project-btn { background: #4f46e5; border: none; color: white; }
.view-results-btn { background: #10b981; border: none; color: white; }

/* Form Styles */
.project-form-container { max-width: 800px; margin: 0 auto; }
.form-card { background: #1e293b; border: 1px solid #334155; border-radius: 20px; padding: 2rem; margin-bottom: 2rem; }
.form-title { font-size: 1.5rem; color: #ffffff; }
.form-subtitle { color: #94a3b8; margin-bottom: 1.5rem; }
.form-group { margin-bottom: 1.5rem; }
.form-label { display: block; font-size: 0.875rem; font-weight: 600; margin-bottom: 0.5rem; color: #cbd5e1; }
.form-input, .form-select, .form-textarea { width: 100%; background: #0f172a; border: 1px solid #334155; border-radius: 12px; padding: 0.75rem; color: #ffffff; font-family: inherit; }
.form-input::placeholder, .form-textarea::placeholder { color: #64748b; }
.form-textarea { resize: vertical; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.char-counter { font-size: 0.75rem; color: #64748b; text-align: right; margin-top: 0.25rem; }
.form-buttons { display: flex; gap: 1rem; }
.cancel-button { flex: 1; padding: 1rem; background: #334155; border: none; border-radius: 12px; color: white; cursor: pointer; }
.generate-button { flex: 2; padding: 1rem; background: linear-gradient(135deg, #4f46e5, #7c3aed); border: none; border-radius: 12px; color: white; font-weight: 600; cursor: pointer; }

/* Pipeline */
.pipeline-container { background: #1e293b; border: 1px solid #334155; border-radius: 20px; padding: 2rem; }
.pipeline-title { color: #ffffff; margin-bottom: 1.5rem; }
.pipeline-steps { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.5rem; }
.pipeline-step { display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #0f172a; border-radius: 12px; }
.step-icon { width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-size: 1.25rem; }
.step-completed { background: rgba(16,185,129,0.2); color: #34d399; }
.step-active { background: rgba(79,70,229,0.2); color: #a5b4fc; animation: pulse 1s infinite; }
.step-pending { background: #334155; color: #64748b; }
.step-info h4 { color: #ffffff; margin-bottom: 0.25rem; }
.step-info p { font-size: 0.75rem; color: #94a3b8; }
.status-badge { padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.75rem; }
.status-badge.step-completed { background: rgba(16,185,129,0.2); color: #34d399; }
.status-badge.step-active { background: rgba(79,70,229,0.2); color: #a5b4fc; animation: pulse 1s infinite; }
.status-badge.step-pending { background: #334155; color: #64748b; }

/* Telemetry */
.telemetry-panel { background: #0f172a; border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; }
.telemetry-header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; }
.telemetry-dot { width: 8px; height: 8px; border-radius: 50%; background: #34d399; animation: pulse 1s infinite; }
.telemetry-header h4 { color: #ffffff; }
.telemetry-logs { max-height: 200px; overflow-y: auto; }
.telemetry-entry { font-size: 0.75rem; font-family: monospace; padding: 0.5rem; background: #1e293b; border-radius: 6px; border-left: 3px solid #4f46e5; margin-bottom: 0.5rem; }
.log-time { color: #64748b; }
.log-channel { color: #a5b4fc; font-weight: 600; margin: 0 0.5rem; }
.log-message { color: #cbd5e1; }

/* Results */
.results-container { padding: 1.5rem; background: linear-gradient(135deg, rgba(16,185,129,0.05), rgba(79,70,229,0.05)); border-radius: 16px; }
.results-title { font-size: 1.25rem; color: #34d399; margin-bottom: 1rem; }
.results-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; }
.result-card { background: #0f172a; padding: 1rem; border-radius: 12px; text-align: center; }
.result-card h4 { color: #94a3b8; font-size: 0.75rem; margin-bottom: 0.5rem; }
.result-value { color: #ffffff; font-size: 1rem; font-weight: 600; }
.result-actions { display: flex; gap: 1rem; }
.export-btn, .regenerate-btn { flex: 1; padding: 0.75rem; border-radius: 12px; font-weight: 600; cursor: pointer; }
.export-btn { background: linear-gradient(135deg, #10b981, #059669); color: white; border: none; }
.regenerate-btn { background: #4f46e5; color: white; border: none; }

/* Analytics */
.stats-grid-enhanced { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.stat-card-enhanced { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 1.5rem; text-align: center; }
.stat-card-enhanced .stat-icon { font-size: 2rem; }
.stat-card-enhanced .stat-number { font-size: 2rem; font-weight: 700; color: #ffffff; }
.stat-card-enhanced .stat-label { color: #94a3b8; }

/* About */
.about-view { max-width: 800px; margin: 0 auto; text-align: center; }
.about-header { margin-bottom: 2rem; }
.logo-large { font-size: 4rem; }
.about-header h2 { color: #ffffff; font-size: 1.5rem; }
.about-header p { color: #94a3b8; }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 2rem; }
.info-card { background: #1e293b; padding: 1rem; border-radius: 12px; }
.info-card h3 { color: #ffffff; margin-bottom: 0.5rem; }
.info-card p { color: #94a3b8; }

/* Modal */
.modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; }
.modal-content { background: #1e293b; border-radius: 24px; padding: 2rem; max-width: 500px; width: 90%; }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.modal-header h2 { color: #ffffff; }
.close-modal { background: none; border: none; color: #94a3b8; font-size: 1.5rem; cursor: pointer; }

/* Public Homepage - IMPROVED VISIBILITY */
.public-homepage { min-height: 100vh; background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%); }
.public-nav { background: rgba(30, 41, 59, 0.95); padding: 1rem 2rem; position: sticky; top: 0; border-bottom: 1px solid #334155; }
.nav-container { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
.nav-links { display: flex; gap: 2rem; align-items: center; }
.nav-links a { color: #cbd5e1; text-decoration: none; font-weight: 500; transition: color 0.2s; }
.nav-links a:hover { color: #a5b4fc; }
.nav-login-btn { background: transparent; border: 1px solid #6366f1; color: #a5b4fc; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
.nav-login-btn:hover { background: rgba(99,102,241,0.1); }
.nav-signup-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-weight: 600; }

.public-hero { max-width: 1200px; margin: 0 auto; padding: 4rem 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
.hero-badge { background: rgba(99,102,241,0.2); padding: 0.5rem 1rem; border-radius: 50px; display: inline-block; color: #a5b4fc; margin-bottom: 1rem; font-weight: 500; }
.hero-title { font-size: 3rem; font-weight: 800; color: #ffffff; line-height: 1.2; margin-bottom: 1rem; }
.gradient-text { background: linear-gradient(135deg, #a5b4fc, #c084fc); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hero-description { color: #cbd5e1; font-size: 1.125rem; margin: 1rem 0 2rem 0; line-height: 1.6; }
.hero-buttons { display: flex; gap: 1rem; margin-bottom: 2rem; }
.hero-primary-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
.hero-primary-btn:hover { transform: translateY(-2px); }
.hero-secondary-btn { background: transparent; border: 2px solid #6366f1; color: #a5b4fc; padding: 0.75rem 1.5rem; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.hero-secondary-btn:hover { background: rgba(99,102,241,0.1); }
.hero-stats { display: flex; gap: 2rem; margin-top: 1rem; }
.hero-stats .stat span { font-size: 1.5rem; font-weight: 700; color: #ffffff; display: block; }
.hero-stats .stat p { color: #94a3b8; font-size: 0.875rem; }

.hero-visual .visual-card { background: rgba(30, 41, 59, 0.8); border-radius: 24px; padding: 2rem; border: 1px solid #334155; }
.visual-header { font-size: 1.25rem; font-weight: 600; color: #ffffff; margin-bottom: 1rem; }
.visual-agents { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
.agent-node { background: rgba(99,102,241,0.2); padding: 1rem; border-radius: 12px; text-align: center; color: #a5b4fc; font-weight: 500; border: 1px solid rgba(99,102,241,0.3); }

.public-features, .public-how-it-works, .public-pricing, .public-cta { background: #0f172a; padding: 4rem 2rem; }
.section-title { text-align: center; font-size: 2.5rem; color: #ffffff; margin-bottom: 3rem; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
.feature-card { text-align: center; padding: 2rem; background: #1e293b; border-radius: 16px; transition: transform 0.2s; }
.feature-card:hover { transform: translateY(-4px); }
.feature-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.feature-card h3 { color: #ffffff; margin: 1rem 0 0.5rem 0; font-size: 1.25rem; }
.feature-card p { color: #94a3b8; line-height: 1.5; }

.steps-container { display: flex; justify-content: center; align-items: center; gap: 2rem; max-width: 1000px; margin: 0 auto; }
.step { text-align: center; flex: 1; }
.step-number { width: 50px; height: 50px; background: linear-gradient(135deg, #4f46e5, #7c3aed); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; color: white; margin: 0 auto 1rem; }
.step h3 { color: #ffffff; margin-bottom: 0.5rem; }
.step p { color: #94a3b8; }
.step-arrow { font-size: 2rem; color: #6366f1; }

.pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; max-width: 1200px; margin: 0 auto; }
.pricing-card { background: #1e293b; border-radius: 16px; padding: 2rem; text-align: center; position: relative; transition: transform 0.2s; }
.pricing-card:hover { transform: translateY(-4px); }
.pricing-card.popular { border: 2px solid #6366f1; transform: scale(1.02); }
.popular-badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.25rem 1rem; border-radius: 20px; font-size: 0.75rem; }
.price { font-size: 2rem; font-weight: bold; color: #a5b4fc; margin: 1rem 0; }
.price span { font-size: 0.875rem; color: #64748b; }
.pricing-card h3 { color: #ffffff; margin-bottom: 0.5rem; }
.pricing-card ul { text-align: left; margin: 1.5rem 0; list-style: none; }
.pricing-card li { margin-bottom: 0.5rem; color: #94a3b8; }
.pricing-btn { width: 100%; padding: 0.75rem; background: #334155; border: none; border-radius: 8px; cursor: pointer; color: #ffffff; font-weight: 600; transition: background 0.2s; }
.pricing-btn:hover { background: #475569; }
.pricing-btn.primary { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; }

.public-cta { text-align: center; background: linear-gradient(135deg, #4f46e5, #7c3aed); }
.public-cta h2 { color: white; font-size: 2rem; margin-bottom: 1rem; }
.cta-button { background: white; color: #4f46e5; padding: 1rem 2rem; border: none; border-radius: 12px; font-size: 1.125rem; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
.cta-button:hover { transform: translateY(-2px); }

.public-footer { background: #0f172a; border-top: 1px solid #334155; padding: 2rem; text-align: center; }
.footer-content { max-width: 1200px; margin: 0 auto; }
.footer-logo { display: flex; align-items: center; justify-content: center; gap: 0.5rem; color: #ffffff; margin-bottom: 1rem; }
.footer-links { display: flex; justify-content: center; gap: 2rem; margin-bottom: 1rem; }
.footer-links a { color: #94a3b8; text-decoration: none; transition: color 0.2s; }
.footer-links a:hover { color: #a5b4fc; }
.footer-copyright { color: #64748b; font-size: 0.875rem; }

.empty-projects, .empty-state { text-align: center; padding: 3rem; background: #1e293b; border-radius: 12px; color: #94a3b8; }
.create-first-btn { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 12px; margin-top: 1rem; cursor: pointer; }

@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }

@media (max-width: 768px) {
  .sidebar { width: 80px; padding: 1rem; }
  .logo-text, .nav-item span, .user-info, .logout-btn span { display: none; }
  .main-content { margin-left: 80px; }
  .form-row { grid-template-columns: 1fr; }
  .public-hero { grid-template-columns: 1fr; text-align: center; }
  .steps-container { flex-direction: column; }
  .step-arrow { transform: rotate(90deg); }
  .hero-title { font-size: 2rem; }
  .pricing-card.popular { transform: scale(1); }
}
</style>