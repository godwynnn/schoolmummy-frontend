import AsyncStorage from "@react-native-async-storage/async-storage"
import * as SecureStore from 'expo-secure-store';
import { router } from "expo-router";

const deleteUserData = () => {
    try {
        
        // SecureStore.deleteItemAsync('token').
        //     then(() => {
        //         try {
        //             AsyncStorage.removeItem('user').then(() => {
        //                 router.replace('/login')
        //             }).catch((error) => {
        //             })
        //         } catch (error) {
        //         }
        //     }).catch((error) => {
        //     })
    } catch (error) {
    }
    return true
}


export default deleteUserData