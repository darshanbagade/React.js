import React from 'react'
import {Container, Logo, LogoutBtn } from '../index'
import {Link} from 'react-router-dom'
import {useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
function Header() {


  //it will help to check ,user is loggedIn or not
  const authStatus = useSelector(
    (state) => state.auth.status
  )
  // console.log(authStatus)

  const navigate = useNavigate();

  //Stroe all the Navbar Button into array  and then loop on the array
  const navItems = [
    {
      name: 'Home',
      slug : '/',
      active : true
    },
    {
      name: 'Login',
      slug : '/login',
      active : !authStatus //dont show login btn is user is loggedin
    },
    {
      name: 'Signup',
      slug : '/signup',
      active : !authStatus //dont show singup btn is user is loggedin
    },
    {
      name: 'All Posts',
      slug : '/all-posts',
      active : authStatus
    },
    {
      name: 'Add Posts',
      slug : '/add-posts',
      active : authStatus
    },
  ]

  return (
    <header className='py-3 shadow bg=gray-500'>
      <Container>
        <nav className='flex'>
          <div className="mr-4">
            <Link to='/'>
              <Logo width='70px' />
            </Link>
          </div>
          <ul className="flex ml-auto">
              {navItems.map((item) =>
              //it will insert the items which are active 
                item.active ? (
                  <li key={item.name} >
                    <button
                     onClick={()=>navigate(item.slug)}
                     className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
                    >{item.name}</button>
                  </li>
                ) : null
              )}

              {/* //Show Logout Button only when authStatus is active(when user is loggedin) */}
              {
                (authStatus && (
                  <li>
                    <LogoutBtn/>
                  </li>
                ))
              }

          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header