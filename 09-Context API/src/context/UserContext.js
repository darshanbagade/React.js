import React from 'react'

// It is like a global variable
// Now we will wrap all the components, 
// and all the components will get the accsess of global variable

const UserContext = React.createContext()

export default UserContext


/*
<Dashboard>
    <Leftside>
        <Card/>
    <Leftside/>
<Dashboard/>
*/