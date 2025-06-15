import React, { forwardRef } from 'react'
import { useId } from 'react'
function Select({
    options,
    label,
    className,
    ...props
},ref) {

    const id = useId();

  return (
    <div className='w-full'>
        {label &&
            <label
            htmlFor={id}
            className=''
            >
                {label}
            </label>
        }
        <select 
        name="" 
        id = {id}
        ref={ref}
        {...props}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full  ${className}`}
        >
            {
                //if we don't check for options are present or not, It will crash
                options?.map((option)=> {
                    <option key={option} value={option} >
                        {option}
                    </option>
                } )
            }
        </select>
    </div>
  )
}

export default forwardRef(Select);