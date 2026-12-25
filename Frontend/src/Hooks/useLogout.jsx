import { useAuthContext } from './useAuthContext'

export const useLogout = () => {

  const {dispatch} = useAuthContext()

  const logout = () => {
    //remove user form local storage
    localStorage.removeItem("user")

    //disptach logout action
    dispatch({type: "LOGOUT"})
  }
  return {logout}
}

export default useLogout
