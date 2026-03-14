import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScrollView } from 'react-native-web'
import User from './User'

const Home = () => {
    const data = [
        "Aman", "Vikas", "Anand", "Ritik", "Ishita",
        
    ]
    return (
        <ScrollView style={styles.container}>
            {
                data.map((val, i)=>{
                    return <Text key={i}>{val} </Text>
                })
            }
            <Text> This is the end of List </Text>
            <User/>
        </ScrollView>
    )
}

export default Home

const styles = StyleSheet.create({
    container:{
        textAlign:'center',
        width:"100%",
        backgroundColor:"beige"
    }
})