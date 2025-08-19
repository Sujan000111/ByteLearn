import { Text, View,Image,StyleSheet,TouchableOpacity } from "react-native";
import Colors from "../constants/Colors"
import { useRouter } from "expo-router";

export default function Index() {
  const router=useRouter();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor:Colors.White,
      }}>
        <Image source={require('../assets/images/landing.png')} 
        style={{width:"100%",height:300,marginTop:70}}/>

        <View style={Styles.container
        }>
          <Text style={Styles.title}>Welcome to ByteLearn</Text>
          <Text style={{fontSize:20,color:Colors.White,textAlign:'center',marginTop:20}}>Unlock your coding potential today,
Learn, build, and lead the way.</Text>

        <TouchableOpacity style={Styles.button} onPress={()=>router.push('/auth/signup')}>
        <Text style={[Styles.buttontext,{color:Colors.Primary}]}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[Styles.button,{backgroundColor:Colors.Primary,borderWidth:1,borderColor:Colors.White}]} onPress={()=>router.push("/auth/signin")}>
        <Text style={Styles.buttontext}>Already have an account </Text>
        </TouchableOpacity>

        </View>
       
      </View>
        )}


   const Styles=StyleSheet.create(
    {container :{
      marginTop:20,
      marginBottom:50,
      backgroundColor:Colors.Primary,
      height:'100%',
      borderTopLeftRadius:35,
      borderTopRightRadius:35,
      
    },
    title:{
      marginTop:50,
      fontSize:30, 
      textAlign:'center',
      color:Colors.White,
      fontFamily:'outfit'
    },
    button:{
    padding:15,
    backgroundColor:Colors.White,
    marginTop:50,
    marginLeft:20,
    marginRight:20,
    borderRadius:10
    },
    buttontext:{
        textAlign:'center',
        fontSize:18,
        fontFamily:'outfit-bold',
    }
    }
   )


    
  

