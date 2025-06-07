import React from 'react'

function Button({
    children, //text inside the button
    type =  'button',
    bgColor = 'bg-blue-600',
    textColor = 'text-white',
    className = '',
    ...props // extra properties

}) {
  return (
    <button
        className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`}
        type={`${type}`}
        {...props}
    >
        {children}
    </button>
  )
}

export default Button