import { ref } from 'vue'

const telemetryLogs = ref([])

export function useTelemetry() {
  const pushLog = (channel, message) => {
    const timestamp = new Date().toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    })
    telemetryLogs.value.unshift({ time: timestamp, channel, message })
  }

  const clearLogs = () => {
    telemetryLogs.value = []
  }

  return {
    telemetryLogs,
    pushLog,
    clearLogs
  }
}