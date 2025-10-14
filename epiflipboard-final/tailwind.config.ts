import type { Config } from 'tailwindcss'
export default { darkMode:'class', content:['./index.html','./src/**/*.{ts,tsx}'], theme:{ extend:{ boxShadow:{ soft:'0 16px 40px -16px rgba(0,0,0,0.35)'} } }, plugins:[] } satisfies Config
