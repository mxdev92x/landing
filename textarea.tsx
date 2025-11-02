import React from 'react'
const Textarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    {...props}
    className={`w-full rounded-xl bg-transparent border border-white/20 px-3 py-2 outline-none focus:border-white/40 ${props.className || ''}`}
  />
)
export default Textarea
