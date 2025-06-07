import React from 'react'
///we define the styling properties in the container by passing the properties
//Its just a box
function Container({children}) {
  return <div className='w-f max-w-xl mx-auto px-4'>{children}</div>
 
}

export default Container