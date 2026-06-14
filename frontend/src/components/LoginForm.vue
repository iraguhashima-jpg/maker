<template>
  <div class="auth-card">
    <div class="auth-header">
      <div class="auth-logo">🚀</div>
      <h1>Welcome Back</h1>
      <p>Sign in to continue your startup journey</p>
    </div>

    <form @submit.prevent="handleSubmit" class="auth-form">
      <div class="auth-input-group">
        <label>Email Address</label>
        <input type="email" v-model="form.email" required placeholder="you@example.com" class="auth-input">
      </div>
      <div class="auth-input-group">
        <label>Password</label>
        <input type="password" v-model="form.password" required placeholder="Enter your password" class="auth-input">
      </div>
      <button type="submit" class="auth-btn">Sign In</button>
      <p class="auth-switch">
        Don't have an account?
        <button type="button" @click="$emit('switch-to-register')" class="auth-link">Create Account</button>
      </p>
      <button type="button" @click="$emit('back-to-home')" class="back-home-btn">← Back to Home</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['login', 'switch-to-register', 'back-to-home'])

const form = reactive({ email: '', password: '' })

const handleSubmit = () => {
  if (!form.email || !form.password) {
    alert('Please fill in all fields')
    return
  }
  emit('login', { email: form.email, fullName: form.email.split('@')[0] })
}
</script>