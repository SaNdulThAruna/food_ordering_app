import {Dimensions, Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, View} from 'react-native'
import {Redirect, Slot} from "expo-router";
import {images} from "@/constants";
import useAuthStore from "@/store/auth.store";

export default function AuthLayout() {

    const {isAuthenticated} = useAuthStore();

    if (isAuthenticated) return <Redirect href={'/'}/>;

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView className={'bg-white h-full'} keyboardShouldPersistTaps={"handled"}>
                <View className={'w-full relative'} style={{height: Dimensions.get('screen').height / 2.25}}>
                    <ImageBackground source={images.loginGraphic} className={'size-full rounded-b-lg'}
                                     resizeMode={'stretch'}/>
                    <Image source={images.logo} className={'size-36 absolute self-center -bottom-10 z-10'}
                           resizeMode={'contain'}/>
                </View>
                <Slot/>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}
