<template>
  <section class="bg-[#111827] border border-gray-800/60 rounded-2xl p-6 shadow-xl">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-sm font-bold text-gray-200">AI Agent Workflow Execution</h3>
        <p class="text-[10px] text-gray-500">Live dependency lifecycle streaming orchestration loops.</p>
      </div>
      <div class="text-[10px] font-mono text-indigo-400">v3.2.0-stable</div>
    </div>

    <div class="space-y-3 mb-6">
      <div 
        v-for="(agent, idx) in agents" 
        :key="agent.name"
        class="flex items-center justify-between p-2.5 bg-[#161B26]/40 rounded-lg border border-gray-800/40 transition-all duration-300"
        :class="pipelineStep === idx && isGenerating ? 'border-indigo-500/40 bg-indigo-500/5' : ''"
      >
        <div class="flex items-center gap-2">
          <component :is="agent.icon" class="w-3.5 h-3.5" :class="pipelineStep > idx ? 'text-emerald-400' : pipelineStep === idx && isGenerating ? 'text-indigo-400' : 'text-gray-600'" />
          <div>
            <p class="text-xs font-semibold">{{ agent.name }}</p>
            <p class="text-[9px] text-gray-500">{{ agent.desc }}</p>
          </div>
        </div>
        <div class="text-[9px] font-mono">
          <span 
            class="px-2 py-0.5 rounded-full"
            :class="pipelineStep > idx ? 'bg-emerald-500/20 text-emerald-400' : pipelineStep === idx && isGenerating ? 'bg-indigo-500/20 text-indigo-400 animate-pulse' : 'bg-gray-800 text-gray-600'"
          >
            {{ getStatusText(idx) }}
          </span>
        </div>
      </div>
    </div>

    <TelemetryFeed />
  </section>
</template>

<script setup>
import { agents } from '../constants/agents'
import TelemetryFeed from './TelemetryFeed.vue'

defineProps({
  pipelineStep: {
    type: Number,
    default: 0
  },
  isGenerating: {
    type: Boolean,
    default: false
  }
})

const getStatusText = (idx) => {
  if (idx < props.pipelineStep) return 'Completed'
  if (idx === props.pipelineStep && props.isGenerating) return 'Running'
  return 'Idle Queue'
}
</script>