import { reactive } from 'vue'

const form = reactive({
  description: 'An AI-powered adaptive platform that provides highly personalized STEM learning pathways, real-time diagnostic testing metrics, and multi-language contextual tutoring configurations for high school cross-border students.',
  industry: 'Education Technology',
  audience: 'Students (High School & University)',
  model: 'Subscription & Licensing',
  teamSize: '1 - 5 people'
})

export function useProjectForm() {
  const updateForm = (newFormData) => {
    Object.assign(form, newFormData)
  }

  const resetFormToDemo = () => {
    form.description = 'A decentralized cross-border freight matching registry layer connecting local freight operators with verified agricultural processing syndicates via low-latency telemetry hooks.'
    form.industry = 'Healthcare Logistics'
    form.audience = 'Enterprise Devops Teams'
    form.model = 'Transactional Processing API'
    form.teamSize = '6 - 20 people'
  }

  return {
    form,
    updateForm,
    resetFormToDemo
  }
}