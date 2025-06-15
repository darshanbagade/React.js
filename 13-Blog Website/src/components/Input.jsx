import React from 'react'
import { useId } from 'react'


const Input = React.forwardRef(
 
    function Input({
        label = '',
        type = 'text',
        className='',
        ...props
    }, ref ){

           
        const id = useId();
        return (
            <div>
                {/* // add label only when it is passed as an argument */}
                { label && 
                    <label
                    className="inline-block mb-1 pl-1"
                    htmlFor={id}
                    >
                        {label}
                    </label>
                }
                    <input
                     type={type} 
                     className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
                     id={id}

                    //  parent component will send the ref to child component's DOM element
                     ref={ref}

                     {...props}
                    />
                
            </div>
        )
    }
)

export default Input