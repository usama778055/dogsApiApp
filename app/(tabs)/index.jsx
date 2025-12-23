import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { useState } from 'react';
import { Button, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { Button } from 'react-native-web';
// import { Button } from 'react-native-web';
// import { TextInput } from 'react-native-gesture-handler';
const downloadImage = async (url) => {
  try {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      alert('Permission denied');
      return;
    }
      const fileName = url.substring(url.lastIndexOf('/') + 1);
    const fileUri = FileSystem.cacheDirectory + fileName;
    console.log('File name extracted:', fileUri);
    // const { uri } = await FileSystem.downloadAsync(url, fileUri);
    // console.log('Downloaded to:', uri);
    // const asset = await MediaLibrary.createAssetAsync(uri);
    // await MediaLibrary.createAlbumAsync('Download', asset, false);
    // alert('Image saved to gallery!');
  } catch (e) {
    console.log('Error:', e);
  }
};

export default function HomeScreen(){
const [form,setForm] = useState({name:''});
const [add,setAdd] = useState([]);

async function addData(){
  // console.log(form.name);
   let a=[];
  try {
        let res = await fetch(form.name,{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        let data = await res.json();
        let itemExist = data.message;
        const keys = Object.keys(itemExist);
        // console.log(itemExist.url);
       
        for (const item of keys) {
    const response = await fetch(`https://dog.ceo/api/breed/${item}/images/random`);
    const imgData = await response.json();
    a.push({ name: item, message: imgData.message });
  }
        
        setAdd([...add ,...a]);
        // console.log();
        // setAdd([...add,data]);
        // console.log(data);
        
    } catch (error) {
        console.log("Error:", error);
    }
  // setForm({...form,name:''})
  // console.log(add);
}
  return(
    <ScrollView>
    <View style={{}}>
      <View style={{backgroundColor:'#ccc',paddingHorizontal:10,paddingVertical:30}}>
        <View style={{alignItems:'center',marginBottom:5}}>
          <Text>Instagram Profile & IG Story Viewer</Text>
        </View>
        <View style={{alignItems:'center',marginVertical:5,}}>
          <Text style={{fontSize:18,textAlign:'center',}}>View Instagram Profile & IG Story Viewer Anonymously</Text>
        </View>
        <View style={{marginTop:20,alignItems:'center',flexDirection:'row',justifyContent:'center', position:'relative'}}>
          <TextInput onChangeText={(text)=>setForm({...form, name : text})} value={form.name} style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: 250, marginBottom: 10 }} placeholder="Url here" />
            <TouchableOpacity
              onPress={()=>{setForm({...form,name:''})}}
              style={{
                height: 30,
                backgroundColor: '#007bff',
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 10,
                // borderRadius: 5,
                position: 'absolute',
                right: 45,
              }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Clear</Text>
            </TouchableOpacity>
        </View>
        <View style={{alignItems:'center',marginTop:10,flexDirection:'row',justifyContent:'center',gap:70}}>
          <View>
            <TouchableOpacity
              onPress={()=>{setForm({...form,name:''})}}
              style={{
                height: 30,
                backgroundColor: '#007bff',
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 10,
                
              }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>How to download</Text>
            </TouchableOpacity>
          </View>
          <View>
            <TouchableOpacity
              onPress={()=>{addData()}}
              style={{
                height: 30,
                backgroundColor: '#007bff',
                justifyContent: 'center',
                alignItems: 'center',
                paddingHorizontal: 10,
                
              }}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>View</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={{padding:10,marginTop:20}}>
        {/* <Text style={{fontSize:16,fontWeight:'bold',marginBottom:10}}>Recent Searches</Text> */}
        <TouchableOpacity style={{marginBottom:10}} onPress={()=>setAdd([])}>
          <Text style={{color:'blue'}}>Clear All</Text>
        </TouchableOpacity>
        {add.map((item,index) => (
             <Added key={index} item={item} index={index} add={add}
    setAdd={setAdd} />
           ))}
      </View>
    </View>
    </ScrollView>
    // <View>
    // <TextInput onChangeText={(text)=>setForm({...form, name : text})} value={form.name} style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: 250, marginBottom: 10 }} placeholder="Name" />
    // <Button title="Add" onPress={addData} />
    // {add.map((item,index) => (
    //      <Added key={index} item={item} index={index} add={add}
    // setAdd={setAdd} />
    //    ))}
    // </View>

  )
}





const Added = ({ item, index, add, setAdd }) => {
  const [edit, setEdit] = useState(false);
  // console.log(item);
  let items = item;

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
      }}
    >
      {/* {edit ? (
        <TextInput
          value={item.name}
          onChangeText={(text) =>
            setAdd(
              add.map((obj, i) =>
                i === index ? { ...obj, name: text } : obj
              )
            )
          }
          style={{ borderWidth: 1, padding: 5, width: 120 }}
        />
      ) : (
        <Text>{item.name}</Text>
      )} */}
      <Image source={{uri:item.message}} style={{width:50,height:50,borderRadius:25,marginRight:10}} />
      {/* <Text>{item.message}</Text> */}
      <Button
        title="Download"
        onPress={() => downloadImage(item.message)}
      />

      <Button
        title="Delete"
        onPress={() => setAdd(add.filter((_, i) => i !== index))}
      />

      {/* <Button
        title={edit ? 'Save' : 'Edit'}
        onPress={() => setEdit(!edit)}
      /> */}
    </View>
  );
};