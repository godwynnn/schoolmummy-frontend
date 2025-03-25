import { router } from "expo-router"

const goToDashboard = (user) => {
    if (!user.is_active) router.push('/(auth)/verify_email')
    else if (user.is_owner) router.replace('/(owner)/Dashboard')
    else if (user.is_sud) router.replace('/(sud)/Dashboard')
    else {
        router.push('/(auth)/select_profile')
    }
}

export default goToDashboard
