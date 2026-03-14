import { Button, StyleSheet, Text, View } from 'react-native'
import { useState } from 'react'

const User = () => {
    const [fname, setFname] = useState("Rupam");
    const [emp, setEmp] = useState({
        fname: "Aman",
        lname: "Shrivastav",
        isActive: true
    })
    const handlePress = () => {
        setFname("Bhatt");
    }
    return (
        <View>
            <Text> Welcome  {fname}</Text>
            <Button title='Change Name' onPress={handlePress} />
            <Text> Welcome {emp.fname} {emp.lname} you are {emp.isActive ? 'Working' : 'Not Working'} with Chetu </Text>
        </View>
    )
}

export default User

const styles = StyleSheet.create({})