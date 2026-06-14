<template>
  <div class="auth-card profile-setup">
    <div class="auth-header">
      <div class="auth-logo">👤</div>
      <h1>Complete Your Profile</h1>
      <p>Tell us about yourself to personalize your experience</p>
    </div>

    <form @submit.prevent="handleSubmit" class="auth-form">
      <div class="profile-avatar">
        <div class="avatar-preview" :style="{ background: avatarColor }">
          {{ form.fullName.charAt(0).toUpperCase() || 'U' }}
        </div>
        <button type="button" @click="changeAvatarColor" class="change-avatar-btn">Change Color</button>
      </div>

      <div class="auth-input-group">
        <label>Full Name</label>
        <input type="text" v-model="form.fullName" required class="auth-input">
      </div>

      <div class="auth-input-group">
        <label>Company / Startup Name</label>
        <input type="text" v-model="form.company" placeholder="Your startup or company name" class="auth-input">
      </div>

      <div class="auth-input-group">
        <label>Role / Title</label>
        <select v-model="form.role" class="auth-input">
          <option value="">Select your role</option>
          <option>Founder / CEO</option>
          <option>Entrepreneur</option>
          <option>Product Manager</option>
          <option>Investor</option>
        </select>
      </div>

      <div class="auth-input-group">
        <label>Industry Focus</label>
        <select v-model="form.industry" class="auth-input">
          <option value="">Select primary industry</option>
          <option>Artificial Intelligence</option>
          <option>Fintech</option>
          <option>HealthTech</option>
          <option>EdTech</option>
        </select>
      </div>

      <div class="auth-input-group">
        <label>Experience Level</label>
        <select v-model="form.experience" class="auth-input">
          <option value="">Select experience level</option>
          <option>Beginner (0-2 years)</option>
          <option>Intermediate (3-5 years)</option>
          <option>Advanced (6-10 years)</option>
        </select>
      </div>

      <button type="submit" class="auth-btn">Complete Setup & Continue</button>
      <button type="button" @click="$emit('skip')" class="skip-btn">Skip for now</button>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const props = defineProps({ userData: Object })
const emit = defineEmits(['complete', 'skip'])

const avatarColor = ref('#667eea')
const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a']

const form = reactive({
  fullName: props.userData?.fullName || '',
  company: props.userData?.company || '',
  role: props.userData?.role || '',
  industry: props.userData?.industry || '',
  experience: props.userData?.experience || ''
})

const changeAvatarColor = () => {
  avatarColor.value = colors[Math.floor(Math.random() * colors.length)]
}

const handleSubmit = () => {
  emit('complete', { ...form, avatarColor: avatarColor.value })
}
</script>