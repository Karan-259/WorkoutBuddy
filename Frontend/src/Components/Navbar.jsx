import React from 'react'
import { Link } from 'react-router-dom'
import useLogout from '../Hooks/useLogout'
import { useAuthContext } from '../Hooks/useAuthContext'

const Navbar = () => {

    const { logout } = useLogout()
    const { user } = useAuthContext()

    const handleClick = () => {
        logout()
    }

    return (
        <header>
            <div className='container'>
                <Link to='/'>
                    <h1>Workout Buddy</h1>
                </Link>
                <nav>
                    {user && (
                        <div>
                            <span>{user.email}</span>
                            <button onClick={handleClick}>Log out</button>
                        </div>
                    )}
                    {!user && (
                        <>
                    <Link to='/login'><h4>Login</h4></Link>
                    <Link to='/signup'><h4>Signup</h4></Link>
                    </>
                    )}
                </nav>
            </div>
        </header>
    )
}

export default Navbar