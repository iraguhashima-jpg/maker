import { ref, computed } from 'vue'
import { agents } from '../constants/agents'
import { useTelemetry } from './useTelemetry'
import { useProjectForm } from './useProjectForm'

export function useAgentPipeline() {
  const isGenerating = ref(false)
  const pipelineStep = ref(0)
  const { pushLog, clearLogs } = useTelemetry()
  const { form } = useProjectForm()

  const completionPercentage = computed(() => {
    return Math.min(Math.round((pipelineStep.value / agents.length) * 100), 100)
  })

  const executeWorkflow = () => {
    if (isGenerating.value) return
    
    isGenerating.value = true
    pipelineStep.value = 0
    clearLogs()
    
    pushLog('[SYS]', 'Initializing Multi-Agent orchestrator cluster node allocation channels...')
    pushLog('[SYS]', `Processing startup concept: ${form.description.substring(0, 60)}...`)
    pushLog('[SYS]', `Industry vertical identified: ${form.industry} | Target: ${form.audience}`)
    
    let step = 0
    const interval = setInterval(() => {
      if (step < agents.length) {
        const activeAgent = agents[step]
        pushLog(`[${activeAgent.short}A]`, `Executing structural analysis routines: ${activeAgent.desc}`)
        
        if (activeAgent.short === 'Market') {
          pushLog(`[${activeAgent.short}A]`, `TAM calculation: $2.4B addressable market identified`)
        }
        if (activeAgent.short === 'Strategy') {
          pushLog(`[${activeAgent.short}A]`, `Unit economics model: ${form.model} framework assembled`)
        }
        if (activeAgent.short === 'Pitch') {
          pushLog(`[${activeAgent.short}A]`, `Narrative structure compiled with ${Math.floor(Math.random() * 20) + 10} slide deck`)
        }
        
        pipelineStep.value = step + 1
        step++
      } else {
        clearInterval(interval)
        isGenerating.value = false
        pushLog('[SYS]', 'Compilation cycle finished. Metrics state resolved successfully.')
        pushLog('[SYS]', 'Business plan framework ready for export and analysis.')
      }
    }, 2200)
  }

  return {
    isGenerating,
    pipelineStep,
    completionPercentage,
    executeWorkflow
  }
}