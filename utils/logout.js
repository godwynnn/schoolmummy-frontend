
import POST from "./post";
import deleteUserData from './deleteUserData'
import { router } from "expo-router";
import toastMessage from "./toast";

const logOutUser = async (user, setUser) => {
  let response = await POST(
    '/auth/logout', {}, token = user.token)
  if (response['status'] == 'success') {
    router.replace('/login')
    setUser({})
    deleteUserData()
    toastMessage('success','Logged out successfully')
    return true
  }
  else {
    toastMessage('error', 'Log out failed')
    return true
  }
}

export default logOutUser