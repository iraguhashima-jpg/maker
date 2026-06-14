<template>
  <div class="auth-card">
    <div class="auth-header">
      <div class="auth-logo">✨</div>
      <h1>Create Account</h1>
      <p>Start building your startup empire</p>
    </div>

    <form @submit.prevent="handleSubmit" class="auth-form">
      <div class="auth-input-group">
        <label>Full Name</label>
        <input type="text" v-model="form.fullName" required placeholder="John Doe" class="auth-input">
      </div>
      <div class="auth-input-group">
        <label>Email Address</label>
        <input type="email" v-model="form.email" required placeholder="you@example.com" class="auth-input">
      </div>
      <div class="auth-input-group">
        <label>Password</label>
        <input type="password" v-model="form.password" required placeholder="Create a password" class="auth-input">
      </div>
      <div class="auth-input-group">
        <label>Confirm Password</label>
        <input type="password" v-model="form.confirmPassword" required placeholder="Confirm your password" class="auth-input">
      </div>
      <button type="submit" class="auth-btn">Create Account</button>
      <p class="auth-switch">
        Already have an account?
        <button type="button" @click="$emit('switch-to-login')" class="auth-link">Sign In</button>
      </p>
      <button type="button" @click="$emit('back-to-home')" class="back-home-btn">← Back to Home</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['register', 'switch-to-login', 'back-to-home'])

const form = reactive({ fullName: '', email: '', password: '', confirmPassword: '' })

const handleSubmit = () => {
  if (!form.fullName || !form.email || !form.password) {
    alert('Please fill in all fields')
    return
  }
  if (form.password !== form.confirmPassword) {
    alert('Passwords do not match!')
    return
  }
  emit('register', { fullName: form.fullName, email: form.email })
}
</script>