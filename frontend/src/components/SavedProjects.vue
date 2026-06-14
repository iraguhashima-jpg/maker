<template>
  <div>
    <h1 class="page-title">My Saved Projects</h1>
    <div class="projects-grid">
      <div v-for="project in projects" :key="project.id" class="project-card">
        <div class="project-header"><h3>{{ project.name }}</h3><span class="project-date">{{ project.date }}</span></div>
        <p class="project-description">{{ project.description }}</p>
        <div class="project-meta"><span class="project-industry">{{ project.industry }}</span><button @click="$emit('load-project', project)" class="load-project-btn">Load Project</button></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ projects: Array })
defineEmits(['load-project'])
</script>