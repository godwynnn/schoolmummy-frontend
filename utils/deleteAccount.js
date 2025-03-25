
import POST from "./post";
import deleteUserData from './deleteUserData'
import { router } from "expo-router";
import toastMessage from "./toast";

const deleteAccount = async (user, setUser) => {
  let response = await POST(
    '/auth/delete-account', {}, token = user.token)
  if (response['status'] == 'success') {
    toastMessage('success','Your account has been successfully deleted')
    router.replace('/login')
    setUser({})
    deleteUserData()
    return true
  }
  else {
    toastMessage('error', 'Account deletion failed! Try again later')
  }
}

export default deleteAccount