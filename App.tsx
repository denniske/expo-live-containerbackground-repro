import {StatusBar} from 'expo-status-bar';
import {Button, StyleSheet, Text, View} from 'react-native';
import DeliveryActivity from "./widgets/delivery-activity";
import {addPushToStartTokenListener} from "expo-widgets";

// Push token for the device
addPushToStartTokenListener(event => {
    console.log('Push-to-start token:', event.activityPushToStartToken);
});

// How to get push token per activity?

export default function App() {
    // Activity will be started by push instead
    // const startDeliveryTracking = () => {
    //     const instance = DeliveryActivity.start(
    //         {
    //             etaMinutes: 15,
    //             status: 'Your delivery is on the way',
    //         },
    //         'myapp://deliveries/12345'
    //     );
    // };

    return (
        <View style={styles.container}>
            <Text>Open up App.tsx to start working on your app!</Text>
            {/*<Button title="Start Delivery Tracking" onPress={startDeliveryTracking}/>*/}
            <StatusBar style="auto"/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
