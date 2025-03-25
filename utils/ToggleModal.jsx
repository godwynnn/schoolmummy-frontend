import { useCustomModalContext } from "../contexts/CustomModalContext"
import { View, Text } from 'react-native'
import React from 'react'

const ToggleModal = (props) => {
    console.log(props)
    const { modalProp, setModalProp } = useCustomModalContext()
    setModalProp((status) =>({ ...status, ...props }))
    return ( 
        <View>
            <Text>toggleModal</Text>
        </View>
    )
}

export default ToggleModal