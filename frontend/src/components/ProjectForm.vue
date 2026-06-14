<template>
  <div class="project-form-container">
    <div class="form-card">
      <h2 class="form-title">Create Your Business Plan</h2>
      <p class="form-subtitle">Fill in the details about your startup idea</p>

      <div class="form-group">
        <label class="form-label">Your Startup Idea / Problem Statement *</label>
        <textarea v-model="form.description" rows="5" class="form-textarea" placeholder="Example: An AI-powered platform that helps small businesses automate customer support..."></textarea>
        <div class="char-counter">{{ form.description.length }}/1000 characters</div>
      </div>

      <div class="form-row">
        <div class="form-group"><label class="form-label">Industry Sector</label><select v-model="form.industry" class="form-select"><option>AI & Machine Learning</option><option>Fintech & Blockchain</option><option>HealthTech</option><option>EdTech</option></select></div>
        <div class="form-group"><label class="form-label">Target Audience</label><select v-model="form.audience" class="form-select"><option>B2B Enterprises</option><option>B2C Consumers</option><option>SMBs</option></select></div>
      </div>

      <div class="form-row">
        <div class="form-group"><label class="form-label">Business Model</label><select v-model="form.model" class="form-select"><option>SaaS Subscription</option><option>Transaction Based</option><option>Freemium</option></select></div>
        <div class="form-group"><label class="form-label">Team Size</label><select v-model="form.teamSize" class="form-select"><option>Solo Founder</option><option>Small (2-5)</option><option>Medium (6-20)</option></select></div>
      </div>

      <div class="form-row">
        <div class="form-group"><label class="form-label">Funding Stage</label><select v-model="form.fundingStage" class="form-select"><option>Pre-seed</option><option>Seed Stage</option><option>Series A</option></select></div>
        <div class="form-group"><label class="form-label">Target Market</label><select v-model="form.targetMarket" class="form-select"><option>North America</option><option>Europe</option><option>Global</option></select></div>
      </div>

      <button @click="$emit('generate', form)" :disabled="isGenerating" class="generate-button">
        {{ isGenerating ? '⏳ AI Agents Working...' : '🚀 Generate Complete Business Plan' }}
      </button>
    </div>

    <!-- Pipeline Display -->
    <div v-if="isGenerating || pipelineStep > 0" class="pipeline-container">
      <h3 class="pipeline-title">🤖 AI Agent Pipeline Status</h3>
      <div class="pipeline-steps">
        <div v-for="(agent, idx) in agents" :key="agent.name" class="pipeline-step">
          <div :class="['step-icon', getStepStatus(idx)]">{{ getStepIcon(idx) }}</div>
          <div class="step-info"><h4>{{ agent.name }}</h4><p>{{ agent.desc }}</p></div>
          <div><span :class="['status-badge', getStepStatus(idx)]">{{ getStepText(idx) }}</span></div>
        </div>
      </div>

      <div class="telemetry-panel">
        <div class="telemetry-header"><div class="telemetry-dot"></div><h4>Live Execution Logs</h4></div>
        <div class="telemetry-logs">
          <div v-for="(log, idx) in telemetryLogs" :key="idx" class="telemetry-entry">
            <span class="log-time">{{ log.time }}</span>
            <span class="log-channel">{{ log.channel }}</span>
            <span class="log-message">{{ log.message }}</span>
          </div>
        </div>
      </div>

      <div v-if="showResults" class="results-container">
        <h3 class="results-title">✨ Your Business Plan is Ready!</h3>
        <div class="results-grid">
          <div class="result-card"><h4>📊 Market Analysis</h4><p>$2.4B TAM | 15.5% CAGR</p></div>
          <div class="result-card"><h4>💰 Financial Projections</h4><p>Year 1 Revenue: $5.2M</p></div>
          <div class="result-card"><h4>🎯 Health Score</h4><p>85/100 - Very High</p></div>
          <div class="result-card"><h4>📄 Pitch Deck</h4><p>15 Slides Ready</p></div>
        </div>
        <button @click="$emit('export')" class="export-btn">📦 Download Complete Package</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const props = defineProps({
  isGenerating: Boolean,
  pipelineStep: Number,
  telemetryLogs: Array,
  showResults: Boolean
})

defineEmits(['generate', 'export'])

const form = reactive({
  description: 'An AI-powered platform providing personalized STEM learning pathways and real-time diagnostics for high school students.',
  industry: 'AI & Machine Learning',
  audience: 'B2B Enterprises',
  model: 'SaaS Subscription',
  teamSize: 'Small (2-5)',
  fundingStage: 'Seed Stage',
  targetMarket: 'Global'
})

const agents = [
  { name: 'Idea Analysis Agent', short: 'Idea', desc: 'Analyzing market viability...' },
  { name: 'Market Research Agent', short: 'Market', desc: 'Computing TAM, SAM, SOM...' },
  { name: 'Business Strategy Agent', short: 'Strategy', desc: 'Developing financial models...' },
  { name: 'Pitch Generation Agent', short: 'Pitch', desc: 'Creating pitch deck...' }
]

const getStepStatus = (idx) => {
  if (idx < props.pipelineStep) return 'step-completed'
  if (idx === props.pipelineStep && props.isGenerating) return 'step-active'
  return 'step-pending'
}

const getStepText = (idx) => {
  if (idx < props.pipelineStep) return '✓ Completed'
  if (idx === props.pipelineStep && props.isGenerating) return '⟳ Processing'
  return '⏳ Pending'
}

const getStepIcon = (idx) => {
  if (idx < props.pipelineStep) return '✓'
  if (idx === props.pipelineStep && props.isGenerating) return '⟳'
  return '○'
}
</script>