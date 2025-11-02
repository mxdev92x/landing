import React from 'react'
export const Card = ({ className = '', children }: React.PropsWithChildren<{ className?: string }>) => (
  <div className={`rounded-2xl border border-white/10 bg-white/5 ${className}`}>{children}</div>
)
export const CardHeader = ({ className = '', children }: React.PropsWithChildren<{ className?: string }>) => (
  <div className={`px-5 pt-5 ${className}`}>{children}</div>
)
export const CardTitle = ({ className = '', children }: React.PropsWithChildren<{ className?: string }>) => (
  <div className={`text-xl font-semibold ${className}`}>{children}</div>
)
export const CardContent = ({ className = '', children }: React.PropsWithChildren<{ className?: string }>) => (
  <div className={`px-5 pb-5 ${className}`}>{children}</div>
)
export default Card
