<template>
  <section class="bg-[#111827] border border-gray-800/60 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group shadow-xl">
    <div class="space-y-2">
      <div class="flex gap-2 items-center text-[10px] font-bold uppercase tracking-wider text-indigo-400">
        <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
        Generative Core Matrix
      </div>
      <h2 class="text-2xl font-black tracking-tight leading-tight max-w-sm">
        Turn Your Startup Idea Into a <span class="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">Business Plan</span> in Minutes
      </h2>
      <p class="text-[11px] text-gray-400 max-w-xs leading-relaxed">
        Multi-agent AI system that analyzes market vectors, establishes automated unit economics models, and designs pitch structures natively.
      </p>
    </div>

    <!-- Core Graphical Agent Orbital Engine Grid -->
    <div class="relative my-4 flex items-center justify-center h-44">
      <div class="absolute w-36 h-36 rounded-full border border-dashed border-gray-800/80 animate-[spin_40s_linear_infinite]"></div>
      <div class="absolute w-24 h-24 rounded-full border border-indigo-500/10 bg-indigo-500/[0.02]"></div>
      
      <div class="absolute bg-gradient-to-tr from-indigo-600 to-purple-600 p-3.5 rounded-2xl border border-indigo-400/40 shadow-xl shadow-indigo-600/30 z-10 animate-pulse">
        <Sparkles class="w-5 h-5 text-white" />
      </div>

      <div 
        v-for="(agent, idx) in agents" 
        :key="agent.name"
        :class="['absolute p-2.5 rounded-xl border flex items-center justify-center transition-all duration-700 shadow-lg', 
                 getOrbitPosition(idx), 
                 'bg-[#161B26] border-gray-800 text-gray-400']"
      >
        <component :is="agent.icon" class="w-4 h-4" />
        <span class="absolute top-10 whitespace-nowrap text-[9px] font-bold tracking-wide uppercase bg-[#0D111C] border border-gray-800/80 px-1.5 py-0.5 rounded-md text-gray-400 shadow-sm">{{ agent.short }}</span>
      </div>
    </div>

    <div class="flex items-center gap-3 pt-2">
      <button @click="$emit('get-started')" class="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs rounded-xl transition-all shadow-lg shadow-indigo-600/10 active:scale-[0.98]">
        Get Started
      </button>
      <button @click="$emit('simulate')" class="px-4 py-2.5 bg-[#161B26] hover:bg-[#1E293B] border border-gray-800/80 text-gray-300 font-semibold text-xs rounded-xl transition active:scale-[0.98]">
        See How It Works
      </button>
    </div>
  </section>
</template>

<script setup>
import { Sparkles } from 'lucide-vue-next'
import { agents } from '../constants/agents'

defineEmits(['get-started', 'simulate'])

const getOrbitPosition = (idx) => {
  const coordinateClasses = [
    '-translate-y-14 translate-x-0',
    'translate-x-14 translate-y-0',
    'translate-y-14 translate-x-0',
    '-translate-x-14 translate-y-0'
  ]
  return coordinateClasses[idx]
}
</script>