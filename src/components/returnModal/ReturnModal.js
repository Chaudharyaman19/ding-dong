import React from 'react'
import { View,  TouchableOpacity, StyleSheet, Dimensions, Modal, Pressable } from 'react-native'
import Video from 'react-native-video'
import { Text } from '../Theme'

const { width } = Dimensions.get('window')
const scale = width / 375
const normalize = (size) => Math.round(scale * size)

const ReturnModal = ({
  visible,
  onClose,
  onCancel,
  onSave
}) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={styles.container}>
        <View style={styles.handle} />
        <Video
          source={require('../../assets/videos/aeroplane.mp4')}
          style={styles.video}
          resizeMode="contain"
          repeat
          muted
        />
        <Text fontFamily='regular'fontSize='sm' style={styles.message}>
          A pickup will be arranged at your scheduled return time. If you need to reschedule, please use the <Text fontFamily='regular' fontSize='sm' style={styles.bold}>"Extend Time"</Text> option or If you satisfied then click on <Text fontFamily='regular' fontSize='sm' style={styles.link}>"Save Button"</Text>
        </Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={onCancel || onClose}>
            <Text fontFamily='semiBold' fontSize='sm'     style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
            <Text fontFamily='semiBold' fontSize='sm' style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
    marginBottom: normalize(55),
  },
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: normalize(18),
    borderTopRightRadius: normalize(18),
    // paddingHorizontal: normalize(20),
    paddingTop: normalize(8),
    paddingBottom: normalize(24),
    alignItems: 'center',
    // shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // elevation for Android
    elevation: 10,
  },
  handle: {
    width: normalize(40),
    height: normalize(2),
    borderRadius: normalize(100),
    backgroundColor: '#171717',
    marginBottom: normalize(12),
    zIndex:1000
  },
  video: {
    width: normalize(56),
    height: normalize(56),
    // marginBottom: normalize(8),
    borderRadius: normalize(12),
    backgroundColor: '#000', // fallback background
    marginBottom:-10,
    marginTop:-19
   
  },
  message: {
    paddingHorizontal: normalize(20),
    textAlign: 'center',
    color: '#222',
    marginBottom: normalize(28),
    lineHeight: normalize(22),
  },
  bold: {
   
    color: '#222',
  },
  link: {
    color: '#0BBCB5',
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    height:normalize(50),
    borderTopWidth:1,
    borderTopColor:'#EEEEEE',
  },
  cancelBtn: {
    flex: 1,
    borderRightColor:'#EEEEEE',
    borderRightWidth:1,
    justifyContent:'center',
    alignItems:'center'
  },
  saveBtn: {
    flex: 1,
    justifyContent:'center',
    alignItems:'center'
   
  },
  cancelText: {
    color: '#888',
  },
  saveText: {
    color: '#0BBCB5',
  },
})

export default ReturnModal
