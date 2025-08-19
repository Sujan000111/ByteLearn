import { View, Text ,Image,StyleSheet,TextInput,TouchableOpacity, Pressable} from 'react-native'
import React, { useState } from 'react'
import Colors from '../../constants/Colors'
import { useRouter } from 'expo-router'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db } from '../../config/firebaseConfig'
export default function SignUp() {
  const router=useRouter();
  const [fullName,SetFullName]=useState('');
  const [email,SetEmail]=useState('');
  const[password ,SetPassword]=useState('');
  const [error,SetError]=useState('');
  const [loading,SetLoading]=useState(false);

  const SaveUser=async(user)=>{
    await setDoc(doc(db,'users',user?.uid || email),{
      name:fullName,
      email:email,
      member:false,
      uid:user?.uid,
    })
  }

  const CreateNewAccount=async()=>{
    SetError('');
    if(!fullName.trim() || !email.trim() || !password){
      SetError('Please fill all fields.');
      return;
    }
    if(password.length < 6){
      SetError('Password must be at least 6 characters.');
      return;
    }
    try{
      SetLoading(true);
      const resp = await createUserWithEmailAndPassword(auth,email,password);
      await SaveUser(resp.user);
      router.push('/auth/signin');
    }catch(e){
      const code = e?.code || '';
      if(code === 'auth/email-already-in-use'){
        SetError('An account with this email already exists. Please sign in instead.');
      }else if(code === 'auth/invalid-email'){
        SetError('Please enter a valid email address.');
      }else if(code === 'auth/weak-password'){
        SetError('Password is too weak. Try a longer password.');
      }else{
        SetError('Sign up failed. Please try again.');
      }
    }finally{
      SetLoading(false);
    }
  }
  return (
    <View style={[Styles.perfect,{alignItems:'center',marginTop:200}]}>
      <Image source={require('../../assets/images/logo.jpg')} style={Styles.container} />
    
    <Text style={{marginTop:20,fontSize:25,fontFamily:'outfit-bold'}}>Create a new account </Text>

    <TextInput placeholder='Full name' style={Styles.TextInput} onChangeText={(value)=>SetFullName(value)}/>
     <TextInput placeholder='Email' style={Styles.TextInput} onChangeText={(value)=>SetEmail(value)}/>
      <TextInput placeholder='Password' secureTextEntry={true} style={Styles.TextInput} onChangeText={(value)=>SetPassword(value)}/>
      {error ? (
        <Text style={{color:'#DC2626', marginTop:8, fontFamily:'outfit'}}>{error}</Text>
      ) : null}
      
      <TouchableOpacity disabled={loading} onPress={CreateNewAccount} style={{padding:15,backgroundColor:Colors.Primary,opacity:loading?0.6:1,width:'80%',marginTop:25,borderRadius:10}}>
        <Text style={{fontFamily:'outfit',fontSize:20,color:Colors.White,textAlign:'center'}}>{loading ? 'Creating...' : 'Create Account'}</Text>
      </TouchableOpacity>
      <View style={{display:'flex',flexDirection:'row',gap:5,marginTop:20}}>
       <Text style={{fontFamily:'outfit'}}>Already have an account!!</Text>
       <Pressable
       onPress={()=>router.push('/auth/signin')}>
        <Text style={{color:Colors.Primary,fontFamily:'outfit-bold'}}>Sign In Here</Text>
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
