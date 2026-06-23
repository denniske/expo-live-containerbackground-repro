import { Image, Text, VStack } from '@expo/ui/swift-ui';
import {containerBackground, font, foregroundStyle, padding } from '@expo/ui/swift-ui/modifiers';
import { createLiveActivity, type LiveActivityEnvironment } from 'expo-widgets';

type DeliveryActivityProps = {
    etaMinutes: number;
    status: string;
};

const DeliveryActivity = (props: DeliveryActivityProps, environment: LiveActivityEnvironment) => {
    'widget';

    return {
        banner: (
            <VStack modifiers={[padding({ all: 5 }), containerBackground('#FF0000', 'widget')]}>
                <Text>The widget background should be red</Text>
            </VStack>
        ),


        compactLeading: <Image systemName="box.truck.fill" />,
        compactTrailing: <Text>{props.etaMinutes} min</Text>,
        minimal: <Image systemName="box.truck.fill" />,
        expandedLeading: (
            <VStack modifiers={[padding({ all: 12 })]}>
                <Image systemName="box.truck.fill" />
                <Text modifiers={[font({ size: 12 })]}>Delivering</Text>
            </VStack>
        ),
        expandedTrailing: (
            <VStack modifiers={[padding({ all: 12 })]}>
                <Text modifiers={[font({ weight: 'bold', size: 20 })]}>{props.etaMinutes}</Text>
                <Text modifiers={[font({ size: 12 })]}>minutes</Text>
            </VStack>
        ),
        expandedBottom: (
            <VStack modifiers={[padding({ all: 12 })]}>
                <Text>Driver: John Smith</Text>
                <Text>Order #12345</Text>
            </VStack>
        ),
    };
};

export default createLiveActivity('DeliveryActivity', DeliveryActivity);
