import { View, Text ,Image,StyleSheet,TextInput,TouchableOpacity, Pressable} from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import { router, useRouter } from 'expo-router'
export default function SignIn() {
  return (
     <View style={[Styles.perfect,{alignItems:'center',marginTop:200}]}>
      <Image source={require('./../../assets/images/logo.jpg')} style={Styles.container} />
    
    <Text style={{marginTop:20,fontSize:25,fontFamily:'outfit-bold'}}>Welcome Back </Text>

    
     <TextInput placeholder='Email' style={Styles.TextInput}/>
      <TextInput placeholder='PassWord' secureTextEntry={true} style={Styles.TextInput}/>
      
      <TouchableOpacity style={{padding:15,backgroundColor:Colors.Primary,width:'80%',marginTop:25,borderRadius:10}}>
        <Text style={{fontFamily:'outfit',fontSize:20,color:Colors.White,textAlign:'center'}}>Sign In </Text>
      </TouchableOpacity>
      <View style={{display:'flex',flexDirection:'row',gap:5,marginTop:20}}>
       <Text style={{fontFamily:'outfit'}}>Don't have an account!!</Text>
       <Pressable
       onPress={()=>router.push('/auth/signup')}>
        <Text style={{color:Colors.Primary,fontFamily:'outfit-bold'}}>Create Here</Text>
       </Pressable>
       </View>
    </View>
  )
}
const Styles=StyleSheet.create(
  {
    perfect:{
       display:'flex',
       justifyContent:'center',

    },
    container:{
      width:150,
      height:150
    },
    TextInput:{
      borderWidth:1,
      width:'90%',
      padding:15,
      fontSize:18,
      marginTop:20,
      borderRadius:8

    }
  }
)
