import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const UserCard = ({data}) => {
    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardHeaderText}> {data.name} </Text>
            </View>
            <View style={styles.cardBody}>
                <Text style={styles.cardBodyText}> {data.email} </Text>

            </View>
            <View style={styles.cardFooter}>
                <Text style={styles.cardFooterText}> {data.website} </Text>

            </View>
        </View>
    )
}

export default UserCard

const styles = StyleSheet.create({
    card: {
        borderColor: 'plum',
        borderWidth: "2px",
        marginBottom: "10px",

    },

    cardHeader: {

        borderBottomColor: 'purple',
        borderBottomWidth: '2px'
    },
    cardHeaderText: {
        fontSize: "20px",
        textAlign: 'center',
        fontWeight:'600'

    },
    cardBodyText: {
        textAlign: 'center'
    },
    cardBody: {
        borderBottomColor: 'purple',
        borderBottomWidth: '2px'
    },
    cardFooter: {

    },
    cardFooterText: {
        textAlign: 'center'
    }
})