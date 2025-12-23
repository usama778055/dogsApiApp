import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import 'react-native-gesture-handler';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

export default function HomeScreen() {

  const [inputText, setInputText] = useState('');
  const [texts, setText] = useState([]);
  const onPressdata = () => {
    if (!inputText.trim()) return;
    setText([...texts, inputText]);
    setInputText('');
  };
  const deletefunction = (index) => {
    const newTexts = texts.filter((_, i) => i !== index);
    setText(newTexts);
  }

  return (

    <ScrollView>
      <View>
        <Text>Home Screen</Text>
      </View>
      <View style={{}}>
        <View>
          <TextInput value={inputText} onChangeText={(text) => setInputText(text)} placeholder="Type here..." style={{

            borderWidth: 1,
            borderColor: '#ccc',
            padding: 10,
            margin: 10,
          }} />
        </View>
        <View style={{ marginHorizontal: 10 }}>
          <Button onPress={onPressdata} title="Save Text"
            color="#841584" />
        </View>
      </View>
      <View style={styles.stepContainer}>
        {texts.map((item, index) => (
          <Task key={index} item={item} index={index} />
        ))}
      </View>

    </ScrollView>

  );
}

function Task({ item, index }) {
  const [edit, setEdit] = useState(false);
  return (<View style={{ flexDirection: 'column', marginHorizontal: 10 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 10 }}>
      {
        edit == false ?
          <Text>{item}</Text>
          : <TextInput value={item} placeholder="Edit here..." style={{
            borderWidth: 1,
            borderColor: '#ccc',
            padding: 5,
            width: 150,
          }} />

      }

      <View>
        <Button title="delete" color="red" />
      </View>
      <View>
        <Button onPress={() => setEdit(!edit)} title={edit ? "Save" : "Edit"} color="#008000" />
      </View>
    </View>

  </View>)
}



const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});

