import React from 'react'

const Tags = ({ items = [], className = '' }) => (
  <ul className={`flex flex-wrap gap-2 ${className}`}>
    {items.map((item) => (
      <li key={item} className='rounded-full border border-solid border-dark/40 px-3 py-0.5 text-sm font-medium dark:border-light/40'>{item}</li>
    ))}
  </ul>
)

export default Tags
