import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Button } from 'react-native'

const Blinkit = () => {
    const [isActive, setIsActive] = useState(true)
    const [num, setNum] = useState(1)
    const handlePress = () => {
        setIsActive(false)
    }
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <Image source={{
                        uri: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/e6154435-bbb6-45bb-963d-728dbef78b74.png"
                    }}
                        style={{
                            height: "200px"
                        }}
                    />
                </View>
                <View style={styles.body}>
                    <Text style={styles.text}> Moi Soi White Rice Paper (22cm) </Text>
                </View>
                <View style={styles.footer}>
                    <Text> 144</Text>
                   {
                    isActive ? 

                    <Button title='Add to Cart' onPress={handlePress} />
                    :
                    <View style={
                        {
                            flexDirection: "row",
                            justifyContent: 'space-around',
                            width: "30%"
                        }
                    }>
                        <Pressable onPress={() => setNum(num - 1)}>
                            <Text>-</Text>
                        </Pressable>
                        <Text> {num} </Text>
                        <Pressable onPress={() => setNum(num + 1)}>
                            <Text>+</Text>
                        </Pressable>

                    </View>
                   }
                   
                </View>
            </View>
        </View>
    )
}

export default Blinkit

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent:'center'
        marginVertical: "20px",
        marginBottom: "20px"

    },
    card: {
        borderWidth: "4px",
        borderColor: "plum",
        padding: '20px 0px'
    },
    header: {
        borderBottomWidth: "2px",
        borderColor: "plum",
        padding: "10px"

    },
    body: {
        borderBottomWidth: "2px",
        borderColor: "plum",
        padding: "10px"
    },
    text: {
        textAlign: "center",
        fontSize: "16px",
        fontWeight: "bold"
    },
    footer: {

        flexDirection: 'row',
        justifyContent: 'space-around'
    }


})