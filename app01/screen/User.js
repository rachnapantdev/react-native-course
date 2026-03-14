import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserCard from './UserCard'
import { userData } from './userData'

const User = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.txt}>User List</Text>
        {
            userData.map((val)=>{
                return <UserCard data={val} />
            })
        }

    </View>
  )
}

export default User

const styles = StyleSheet.create({
    container:{
      borderWidth:"2px",
      padding:'20px'
    },
    txt:{
        fontSize:"24px",
        fontWeight:"bold",
        textTransform:"uppercase"

    }
})