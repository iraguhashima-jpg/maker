<template>
  <aside class="sidebar">
    <div>
      <div class="logo-container">
        <div class="logo-icon"><span>S</span></div>
        <span class="logo-text">Startup Builder AI</span>
      </div>

      <nav class="nav-menu">
        <button v-for="item in menuItems" :key="item.id" @click="$emit('update-view', item.id)"
          :class="['nav-item', currentView === item.id ? 'active' : '']">
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </button>
      </nav>
    </div>

    <div class="user-profile" @click="$emit('edit-profile')">
      <div class="avatar" :style="{ background: user?.avatarColor || '#6366f1' }">
        {{ user?.fullName?.charAt(0).toUpperCase() || 'U' }}
      </div>
      <div class="user-info">
        <p class="user-name">{{ user?.fullName || 'User' }}</p>
        <p class="user-email">{{ user?.email || 'user@example.com' }}</p>
      </div>
    </div>
  </aside>
</template>

<script setup>
defineProps({ currentView: String, user: Object })
defineEmits(['update-view', 'edit-profile'])

const menuItems = [
  { id: 'home', label: 'Home Dashboard', icon: '🏠' },
  { id: 'projects', label: 'My Saved Projects', icon: '📁' },
  { id: 'new-project', label: 'Create New Project', icon: '✨' },
  { id: 'results', label: 'Analytics Results', icon: '📊' },
  { id: 'settings', label: 'System Settings', icon: '⚙️' },
  { id: 'about', label: 'Platform Info', icon: 'ℹ️' }
]
</script>