import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement>
const Button: React.FC<Props> = ({ className = '', ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/15 transition ${className}`}
    {...props}
  />
)
export default Button
