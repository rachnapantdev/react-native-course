import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)
    // const minus = ()=>{
    //     setCount(count-1)
    // }
    const plus = ()=>{
        setCount(count+1)
    }
  return (
    <View style={styles.container}>
      <Button title='-' onPress={()=>setCount(count-1)} />
      {count}
      <Button title='+' onPress={plus} />
    </View>
  )
}

export default Counter

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: 'space-around',
        flexDirection:'row',
        alignItems:'center'
    }
})