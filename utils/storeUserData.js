import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import toastMessage from './toast';

const storeUserData = async (userData) => {

    try {
        await SecureStore.setItemAsync('token', token);
        const userJsonData = JSON.stringify(userData);
        await AsyncStorage.setItem('user', userJsonData);
    } 
    catch (e) {
        toastMessage('error','Fatal error occured at storage')
    }
};

export default storeUserData