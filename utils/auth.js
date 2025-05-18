import { GET, POST } from "./request";
import toastMessage from "./toast";

export const get_authenticated_user = async () => {
  const response = await GET({ url: "/auth/user" });
  if (response.status == "success") {
    return response.data;
  } 
  return false

};

export const loginUser = async (username, password) => {
  const user = await login(username, password);
  if (user) {
    setUser(user);
  } else {
    alert("Incorrect username or password");
  }
};

export  const logout = async () => {
    
    let response = await POST({ url: '/auth/logout', body: {} })
    if (response.status == 'success') {
      
      toastMessage('success', 'Logged out successfully')
      return true
    }
    else if (response.error) {
        toastMessage('error', response.error)
        return false
    }
    else{
        toastMessage('error', 'Check your network connection')

        return false
    }
    setIsLoading(false)
  }

export const registerUser = async (
  username,
  email,
  password,
  confirm_password
) => {
  try {
    if (password === confirm_password) {
      await register(username, email, password);
      alert("User successfully registered");
    }
  } catch {
    alert("error registering user");
  }
};

export const resendCode = (body) => {
    POST({
      url: "/auth/resend-code",
      body: body,
    })
      .then((response) => {
        if (response.status == "success") {
          toastMessage("success", "Code resent successfully");
        } else if (response.error) {
          toastMessage("error", response.error);
        }
      })
      .catch((error) => {
        toastMessage("error", error);

      });
  };