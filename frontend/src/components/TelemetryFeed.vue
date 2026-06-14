<template>
  <div class="border-t border-gray-800/60 pt-4">
    <div class="flex items-center gap-2 mb-3">
      <div class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
      <p class="text-[10px] font-bold uppercase tracking-wider text-gray-400">System Telemetry Feed</p>
    </div>
    <div class="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar">
      <div v-if="logs.length === 0" class="text-[10px] text-gray-600 italic p-2 text-center">
        Awaiting project initiation triggers...
      </div>
      <div 
        v-for="(log, idx) in logs" 
        :key="idx"
        class="text-[10px] font-mono p-1.5 bg-[#161B26]/30 rounded border-l-2 animate-fadeIn"
        :class="log.channel === '[SYS]' ? 'border-indigo-500/50' : 'border-emerald-500/50'"
      >
        <span class="text-gray-600">[{{ log.time }}]</span>
        <span class="text-indigo-400 ml-2">{{ log.channel }}</span>
        <span class="text-gray-400 ml-2">{{ log.message }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTelemetry } from '../composables/useTelemetry'

const { telemetryLogs: logs } = useTelemetry()
</script>