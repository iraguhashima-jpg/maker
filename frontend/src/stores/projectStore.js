import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProjectStore = defineStore('project', () => {
  const currentProject = ref(null)
  const projects = ref([])
  const generationHistory = ref([])

  const hasActiveProject = computed(() => !!currentProject.value)

  const createProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...projectData
    }
    projects.value.push(newProject)
    currentProject.value = newProject
    return newProject
  }

  const saveGenerationResult = (result) => {
    generationHistory.value.push({
      id: Date.now(),
      projectId: currentProject.value?.id,
      timestamp: new Date().toISOString(),
      ...result
    })
  }

  const clearCurrentProject = () => {
    currentProject.value = null
  }

  return {
    currentProject,
    projects,
    generationHistory,
    hasActiveProject,
    createProject,
    saveGenerationResult,
    clearCurrentProject
  }
})