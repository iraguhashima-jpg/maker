<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header"><h2>Edit Profile</h2><button class="close-modal" @click="$emit('close')">×</button></div>
      <div class="form-group"><label>Full Name</label><input type="text" v-model="form.fullName" class="form-input"></div>
      <div class="form-group"><label>Company</label><input type="text" v-model="form.company" class="form-input"></div>
      <div class="form-group"><label>Role</label><select v-model="form.role" class="form-select"><option>Founder</option><option>Entrepreneur</option><option>Product Manager</option></select></div>
      <button @click="saveChanges" class="auth-btn" style="width: 100%;">Save Changes</button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const props = defineProps({ user: Object })
const emit = defineEmits(['close', 'update'])

const form = reactive({
  fullName: props.user?.fullName || '',
  company: props.user?.company || '',
  role: props.user?.role || ''
})

const saveChanges = () => emit('update', form)
</script>