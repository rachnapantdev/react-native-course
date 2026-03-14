import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ImageStack = () => {
  return (
    <View>
        <Text> Image Gallery</Text>
      <View >
            <Image
                source={{
                    uri:"https://cdn.pixabay.com/photo/2022/06/12/20/33/tiger-7258795_1280.jpg"
                }}
                style={styles.myImage}
            
            />
      </View>
      <View >
            <Image
                source={{
                    uri:"https://cdn.pixabay.com/photo/2022/06/12/20/33/tiger-7258795_1280.jpg"
                }}
                style={styles.myImage}
            
            />
      </View>
      <View >
            <Image
                source={{
                    uri:"https://cdn.pixabay.com/photo/2022/06/12/20/33/tiger-7258795_1280.jpg"
                }}
                style={styles.myImage}
            
            />
      </View>
      <View >
            <Image
                source={{
                    uri:"https://cdn.pixabay.com/photo/2022/06/12/20/33/tiger-7258795_1280.jpg"
                }}
                style={styles.myImage}
            
            />
      </View>
    </View>
  )
}

export default ImageStack

const styles = StyleSheet.create({
    myImage:{
        height:"300px"
    }
})