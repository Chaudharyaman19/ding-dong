import React, { useEffect, useState } from 'react'
import { View, Dimensions, FlatList, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import HeaderSection from '../../components/header/HederSection'
import GalleryFrame from '../../assets/images/galleryframe2.svg'
import GalleryImage from '../../assets/images/gallery1.svg'
import { Text as TextTheme } from '../../components/Theme'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux'
import { getGalleryList } from '../../redux/slices/gallery'
import { API_URL_CONFIG } from '../../config/env'
import LoaderDesign from '../../components/loader/LoaderDesign'

const GalleyContent = () => {
  const { width } = Dimensions.get('window')
  const dispatch = useDispatch();
  const {gallery} = useSelector(state => state.gallery);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try { 
      setLoading(true);
      dispatch(getGalleryList());
      setLoading(false);
    } catch (error) {
    }
  }, []);

  const occasionOptions = [
    { label: 'Occasions', color: '#0BBCB5' },
    { label: 'Occasions', color: '#0BBCB5' },
    { label: 'Occasions', color: '#0BBCB5' },
    { label: 'Occasions', color: '#0BBCB5' },
    { label: 'Occasions', color: '#0BBCB5' },
  ]
  const [selectedOccasion, setSelectedOccasion] = useState(0);
  const [dropdown, setDropdown] = useState(false);
  const navigation = useNavigation();
  const renderItem = ({ item }) => (
    <View style={styles.card}>
        <View style={{flex:1,width:'100%',height:249,borderRadius:8,overflow:'hidden',
            boxShadow:'0px 3px 4px 0px #AFAFAF40'}}>
      <Image 
        source={{ uri: `${API_URL_CONFIG}/uploads/participant_image/${item?.participant_image}` }} 
        style={{ width: '100%', height: '100%',objectFit:'cover' }} 
        
      />
        </View>
      <TextTheme fontFamily="semiBold" fontSize="xs" style={styles.name}>{item?.name}</TextTheme>
    </View>
  )
  return (
    <View style={{ flex: 1 ,backgroundColor:'#FFFFFF'}}>
      <HeaderSection title="Gallery" onBack={() => navigation.goBack()} />

    <ScrollView>
      <View style={{ alignItems: 'center',width:'100%',height:126 }}>
        {/* <GalleryFrame width={width * 0.9} style={{ aspectRatio: 3.5 }} /> */}
        <Image source={require('../../assets/images/galleryframe4.jpg')} style={{ width: '100%', height: 120 }} />
      </View>
      <View style={{ flex: 1 }}>
      <View style={styles.ideaRow}>
        <View>
          <TextTheme fontFamily="medium" fontSize="xs"   style={styles.ideaLabel}>Lorem ipsum dolor sit amet, 
           
          </TextTheme>
          <TextTheme fontFamily="medium" fontSize="xs"   style={styles.ideaLabel}>consectetur adipiscing elit.</TextTheme>

        </View>
          <TouchableOpacity style={styles.dropdownBtn} onPress={() => setDropdown(!dropdown)}>
            <View style={{flexDirection:'row',alignItems:'center',gap:4}}>
              <View style={[styles.dot, { backgroundColor: occasionOptions[selectedOccasion].color }]} />
              <TextTheme fontFamily="medium" fontSize="xs" style={styles.dropdownText}>
                {occasionOptions[selectedOccasion].label}
              </TextTheme>
            </View>
            <Icon name={dropdown ? 'keyboard-arrow-up' : 'keyboard-arrow-down'} size={16} color="#667085" />
          </TouchableOpacity>
        </View>
        {dropdown && (
          <View style={styles.dropdownMenu}>
            {occasionOptions.map((option, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.dropdownItem,
                  idx === selectedOccasion && styles.dropdownItemSelected
                ]}
                onPress={() => {
                  setSelectedOccasion(idx);
                  setDropdown(false);
                }}
              >
                <View style={[styles.dot, { backgroundColor: option.color }]} />
                <TextTheme fontFamily="medium" fontSize="xs" style={styles.dropdownText}>
                  {option.label}
                </TextTheme>
              </TouchableOpacity>
            ))}
          </View>
        )}
        <FlatList
          data={gallery}
          renderItem={renderItem}
          keyExtractor={item => item._id}
          numColumns={2}
          contentContainerStyle={{ paddingHorizontal: 11}}
          columnWrapperStyle={{ gap:5 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
      </ScrollView>

      {loading && <LoaderDesign />}
      </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginBottom: 5,
    flex: 1,
    // marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#D8D8D8',
  },
  name: {
    // marginTop: 8,
    fontWeight: '600',
    color: '#0BBCB5',
    marginTop:5,
    lineHeight:13
  },
  ideaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 11,
    marginTop: 8,
    marginBottom: 18,
 
  },
  ideaLabel: {
    color: '#000',
    lineHeight:15
  },
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#eee',
    paddingHorizontal: 10,
    paddingVertical: 5,
   width:135,
   justifyContent:'space-between'
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 4,
    backgroundColor: '#0BBCB5',
    marginRight: 4,
  },
  dropdownText: {
    color: '#222',
    marginRight: 2,
    lineHeight:15
  },
  dropdownMenu: {
    position: 'absolute',
    top: 40, // adjust as needed
    right: 13,
    width: 135,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 100,
  
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownItemSelected: {
    backgroundColor: '#E6FAF9',
  },
})

export default GalleyContent
