import { useState } from 'react'
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable, Alert, Modal } from 'react-native';

export default function App() {
  const onPressFunction = () => {
    setModalVisible(!modalVisible)
  }
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={styles.container}>
      <Pressable onPress={onPressFunction}>
      <Text>Show modal message</Text>
      </Pressable>
      <StatusBar style="auto" />
      <Modal visible={modalVisible}
          transparent={true}
          onRequestClose={() => {
            setModalVisible(!modalVisible);
            
          }}>
      
      <View style={styles.modalContainer}>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>This is modal</Text>
        <Pressable
          style={styles.closeButton}
          onPress={() => 
          setModalVisible(!modalVisible)}>
                <Text>Close</Text>
        </Pressable>
      </View>
      </View>
    </Modal>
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
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalView: {
    width: 300, 
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5, 
  },
  modalText: {
    fontSize: 18,
  },
  closeButton: {
    marginTop: 50, 
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
});
