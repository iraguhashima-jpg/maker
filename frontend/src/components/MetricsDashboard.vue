<template>
  <section class="bg-[#111827] border border-gray-800/60 rounded-2xl p-6 shadow-xl">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-sm font-bold text-gray-200">Pipeline Convergence Factor</h3>
        <p class="text-[10px] text-gray-500">Real-time orchestration completion metrics</p>
      </div>
      <div class="text-2xl font-black bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
        {{ completionPercentage }}%
      </div>
    </div>

    <div class="w-full bg-[#161B26] rounded-full h-1.5 mb-6">
      <div 
        class="bg-gradient-to-r from-indigo-500 to-purple-500 h-1.5 rounded-full transition-all duration-500"
        :style="{ width: `${completionPercentage}%` }"
      ></div>
    </div>

    <div class="flex gap-1 border-b border-gray-800/60 mb-4">
      <button 
        v-for="tab in dashboardTabs" 
        :key="tab" 
        @click="activeTab = tab"
        :class="['text-[10px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-md transition duration-200',
                 activeTab === tab ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' : 'text-gray-500 hover:text-gray-300']"
      >
        {{ tab }}
      </button>
    </div>

    <div class="space-y-4">
      <div v-if="activeTab === 'Overview'" class="space-y-3">
        <div class="flex justify-between items-center p-3 bg-gradient-to-r from-indigo-600/10 to-purple-600/10 rounded-xl border border-indigo-500/20">
          <div>
            <p class="text-[10px] text-gray-400">Startup Health Score</p>
            <p class="text-2xl font-black text-white">{{ pipelineStep >= 4 ? '85' : '--' }}/100</p>
          </div>
          <div class="w-12 h-12 rounded-full border-2 border-indigo-500 flex items-center justify-center">
            <span class="text-xs font-bold text-indigo-400">Very High</span>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-3">
          <div class="p-2.5 bg-[#161B26] rounded-lg">
            <p class="text-[9px] text-gray-500">Market Size (TAM)</p>
            <p class="text-sm font-bold text-white">{{ pipelineStep >= 4 ? '$2.4B' : '--' }}</p>
          </div>
          <div class="p-2.5 bg-[#161B26] rounded-lg">
            <p class="text-[9px] text-gray-500">Target CAGR Rate</p>
            <p class="text-sm font-bold text-white">{{ pipelineStep >= 4 ? '15.5%' : '--' }}</p>
          </div>
        </div>
      </div>

      <div v-if="activeTab === 'Analysis'" class="space-y-3">
        <div class="p-3 bg-[#161B26] rounded-lg">
          <p class="text-[10px] font-bold text-indigo-400 mb-2">Synthesized Key Strengths</p>
          <p class="text-[11px] text-gray-300 leading-relaxed">
            <span class="font-bold text-emerald-400">Strong Market Traction Potential:</span> 
            {{ pipelineStep >= 4 ? 'Differentiated multi-tenant vector pathways mitigate onboarding friction boundaries.' : 'Awaiting compilation outputs...' }}
          </p>
        </div>
        <div class="p-3 bg-[#161B26] rounded-lg">
          <p class="text-[10px] font-bold text-purple-400 mb-2">Scalable Monetization Layers</p>
          <p class="text-[11px] text-gray-300 leading-relaxed">
            {{ pipelineStep >= 4 ? 'Subscription matrices match direct transactional platform enterprise volume margins.' : 'Awaiting compilation outputs...' }}
          </p>
        </div>
      </div>

      <div v-if="activeTab !== 'Overview' && activeTab !== 'Analysis'" class="text-center py-8">
        <FileLineChart class="w-12 h-12 text-gray-700 mx-auto mb-3" />
        <p class="text-xs text-gray-500">Detailed {{ activeTab.toLowerCase() }} metrics available after pipeline completion</p>
        <button 
          @click="$emit('generate')"
          class="mt-3 px-3 py-1.5 bg-indigo-600/20 text-indigo-400 text-[10px] rounded-lg hover:bg-indigo-600/30 transition"
        >
          Generate Now
        </button>
      </div>

      <button 
        @click="$emit('export')" 
        class="w-full mt-4 py-2 bg-[#161B26] hover:bg-[#1E293B] border border-gray-800/80 rounded-lg text-gray-400 hover:text-gray-200 transition flex items-center justify-center gap-2 text-xs font-semibold"
      >
        <Download class="w-3.5 h-3.5" />
        {{ pipelineStep >= 4 ? 'Export Strategic Roadmap' : 'Awaiting Generation' }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { FileLineChart, Download } from 'lucide-vue-next'

defineProps({
  pipelineStep: {
    type: Number,
    default: 0
  },
  completionPercentage: {
    type: Number,
    default: 0
  }
})

defineEmits(['export', 'generate'])

const dashboardTabs = ['Overview', 'Analysis', 'Market Research', 'Business Model', 'Pitch Deck']
const activeTab = ref('Overview')
</script>