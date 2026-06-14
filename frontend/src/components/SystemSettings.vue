<template>
  <div>
    <h1 class="page-title">System Settings</h1>
    <div class="form-card">
      <div class="form-group"><label class="form-label">Full Name</label><input type="text" v-model="settings.fullName" class="form-input"></div>
      <div class="form-group"><label class="form-label">Email</label><input type="email" v-model="settings.email" class="form-input"></div>
      <div class="form-group"><label class="form-label">Company</label><input type="text" v-model="settings.company" class="form-input"></div>
      <div class="form-group"><label class="form-label">Default Industry</label><select v-model="settings.defaultIndustry" class="form-select"><option>AI & ML</option><option>Fintech</option><option>HealthTech</option></select></div>
      <button @click="saveSettings" class="generate-button">Save Settings</button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const props = defineProps({ user: Object })
const emit = defineEmits(['save'])

const settings = reactive({
  fullName: props.user?.fullName || '',
  email: props.user?.email || '',
  company: props.user?.company || '',
  defaultIndustry: props.user?.industry || 'AI & ML'
})

const saveSettings = () => emit('save', settings)
</script>