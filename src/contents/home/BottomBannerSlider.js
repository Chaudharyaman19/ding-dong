import React, { useState, useRef, useEffect } from 'react';
import { Image, StyleSheet, TouchableOpacity, View, Dimensions } from 'react-native';
import Swiper from 'react-native-swiper';
import { useNavigation } from '@react-navigation/native';
import Video from 'react-native-video';
import { useDispatch, useSelector } from 'react-redux';
import { getAllActiveBanner, getGeneralSettings } from '../../redux/slices/home';
import {API_URL_CONFIG} from "../../config/env"
import { SvgUri } from 'react-native-svg';

const { width } = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

const BottomBannerSlider = () => {
  const navigation = useNavigation();
  const [activeSlide, setActiveSlide] = useState(0);
  const videoRef = useRef(null);
  const dispatch = useDispatch();
  const {banner} = useSelector((state) => state?.home);
  useEffect(() => {
    dispatch(getAllActiveBanner());
  }, []);
  // console.log(banner,'banner');
  // console.log(generalSettings,'generalSettings');

  const topBannerData = banner && banner?.length > 0 ? banner?.filter(item => item?.banner_type === "HomeBottomImage") : [];
 
  
  // Transform topBannerData to match the expected format using URLs
  const swiperItems = topBannerData && topBannerData?.length > 0 ? topBannerData?.map((item, index) => {
   
    
    const isVideo = item.image_video === "video";
    const isImage = item.image_video === "imgae" || item.image_video === "image"; // Handle both typo and correct spelling
    
 
    
    if (isVideo) {
      return {
        id: item._id,
        type: 'video',
        source: { uri: `${API_URL_CONFIG}/uploads/banners/${item.banner_image}` },
        title: item.title,
        description: item.description
      };
    } else if (isImage) {
      return {
        id: item._id,
        type: 'image',
        source: { uri: `${API_URL_CONFIG}/uploads/banners/${item.banner_image}` },
        title: item.title,
        description: item.description
      };
    } else {
    
      return {
        id: item._id,
        type: 'image',
        source: { uri: `${API_URL_CONFIG}/uploads/banners/${item.banner_image}` },
        title: item.title,
        description: item.description
      };
    }
  }).filter(item => item !== null) : [];

  const fallbackItems = [
    { 
      id: 1, 
      type: 'video',
      source: require('../../assets/videos/bannervideo1.mp4')
    },
    { 
      id: 2, 
      type: 'video',
      source: require('../../assets/videos/bannervideo2.mp4')
    },
    { 
      id: 3, 
      type: 'image',
      source: require('../../assets/images/sliderimage1.png')
    },
    { 
      id: 4, 
      type: 'image',
      source: require('../../assets/images/sliderimage2.png')
    },
    { 
      id: 5, 
      type: 'image',
      source: require('../../assets/images/sliderimage3.png')
    },
    { 
      id: 6, 
      type: 'image',
      source: require('../../assets/images/sliderimage4.png')
    },
    { 
      id: 7, 
      type: 'image',
      source: require('../../assets/images/sliderimage5.png')
    },
  ];

  // Use dynamic data if available, otherwise use fallback
  const itemsToRender = swiperItems.length > 0 ? swiperItems : fallbackItems;

  const renderSlide = (item, index) => {
    if (item.type === 'video') {
      return (
        <View style={styles.videoContainer}>
          <Video
            ref={videoRef}
            source={item.source}
            style={styles.video}
            resizeMode="cover"
            repeat={true}
            muted={true}
            playInBackground={false}
            playWhenInactive={false}
            controls={false}
            paused={activeSlide !== index}
            onLoad={() => {
              if (activeSlide === index) {
                videoRef.current?.seek(0);
              }
            }}
            onEnd={() => {
              if (activeSlide === index) {
                videoRef.current?.seek(0);
              }
            }}
          />
        </View>
      );
    }
    // SVG support: if the image URL ends with .svg, use SvgUri
    if (item.source && item.source.uri && item.source.uri.endsWith('.svg')) {
      return (
        <SvgUri
          // width="100%"
          // height="100%"
          style={styles.image}
          uri={item.source.uri}
        />
      );
    }
    return (
      <Image 
        source={item.source} 
        style={styles.image}
        resizeMode="cover"
      />
    );
  };

  return (
    <View style={styles.container}>
      <Swiper
        style={styles.wrapper}
        showsPagination={false}
        autoplay={true}
        loop={true}
        horizontal={true}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
        onIndexChanged={(index) => setActiveSlide(index)}
      >
        {itemsToRender.map((item, index) => (
          <TouchableOpacity 
            onPress={() => navigation.navigate('product')} 
            key={item.id} 
            style={styles.slide}
            activeOpacity={0.9}
          >
            {renderSlide(item, index)}
          </TouchableOpacity>
        ))}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: responsiveSize(400),
    backgroundColor: 'transparent',
  },
  wrapper: {
    height: responsiveSize(190),
  },
  slide: {
    flex: 1,
    borderRadius: responsiveSize(10),
    overflow: 'hidden',
    width: '100%',
    alignSelf: 'center',
    height: 200,
    // paddingHorizontal: responsiveSize(13),
    // borderWidth:2,
    // borderColor:"red"
  },
  image: {
    width: 200,
    height: 400,
    borderRadius: responsiveSize(10),
  },
  videoContainer: {
    width: '100%',
    height: '100%',
    borderRadius: responsiveSize(10),
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
});

export default BottomBannerSlider;