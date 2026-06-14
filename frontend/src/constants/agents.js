import { ShieldCheck, Search, Cpu, FileLineChart } from 'lucide-vue-next'

export const agents = [
  { 
    name: 'Idea Analysis Agent', 
    short: 'Idea', 
    icon: ShieldCheck, 
    desc: 'Maps vertical product vector viability metrics.' 
  },
  { 
    name: 'Market Research Agent', 
    short: 'Market', 
    icon: Search, 
    desc: 'Computes TAM, SAM, and systemic industry CAGR indices.' 
  },
  { 
    name: 'Business Strategy Agent', 
    short: 'Strategy', 
    icon: Cpu, 
    desc: 'Assembles financial engine operational formulas.' 
  },
  { 
    name: 'Pitch Generation Agent', 
    short: 'Pitch', 
    icon: FileLineChart, 
    desc: 'Compiles contextual narrative pitch slide assets.' 
  }
]