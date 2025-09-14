import React, {
    useEffect,
    useState
} from 'react';
import {
    View,
    StyleSheet,
    Modal,
    Pressable,
    Dimensions,
    Platform,
    StatusBar,
    Animated,
    PanGestureHandler,
    State
} from 'react-native';
import {
    Text as TextTheme
} from '../Theme';

const {
    width,
    height
} = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

// Enhanced responsive calculations for better cross-device compatibility
const getResponsiveValues = () => {
    const screenWidth = width;
    const screenHeight = height;

    // Calculate safe area for different devices
    const statusBarHeight = Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0;
    const bottomSafeArea = Platform.OS === 'ios' ? 34 : 0;

    return {
        bottomSafeArea,
        statusBarHeight,
        screenWidth,
        screenHeight
    };
};

const BottomDrawer = ({
        visible,
        onClose,
        children,
        title,
        showHandle = true,
        height = 'auto',
        maxHeight = '80%',
        backgroundColor = '#fff',
        borderRadius = responsiveSize(18),
        overlayOpacity = 0.18,
        animationType = 'slide',
        onBackdropPress,
        style
    }) => {
        const [responsiveValues, setResponsiveValues] = useState(getResponsiveValues());
        const [drawerHeight, setDrawerHeight] = useState(0);

        // Update responsive values when screen dimensions change
        useEffect(() => {
            const updateResponsiveValues = () => {
                setResponsiveValues(getResponsiveValues());
            };

            const subscription = Dimensions.addEventListener('change', updateResponsiveValues);
            return () => subscription ?.remove();
        }, []);

        const handleBackdropPress = () => {
            if (onBackdropPress) {
                onBackdropPress();
            } else {
                onClose && onClose();
            }
        };

        const calculateDrawerHeight = () => {
            if (height === 'auto') {
                return 'auto';
            } else if (typeof height === 'number') {
                return height;
            } else if (typeof height === 'string' && height.includes('%')) {
                const percentage = parseFloat(height) / 100;
                return responsiveValues.screenHeight * percentage;
            }
            return 'auto';
        };

        const calculateMaxHeight = () => {
            if (maxHeight === 'auto') {
                return 'auto';
            } else if (typeof maxHeight === 'number') {
                return maxHeight;
            } else if (typeof maxHeight === 'string' && maxHeight.includes('%')) {
                const percentage = parseFloat(maxHeight) / 100;
                return responsiveValues.screenHeight * percentage;
            }
            return responsiveValues.screenHeight * 0.8; // Default 80%
        };

        return ( 
        <Modal visible = {
                visible
            }
            animationType = {
                animationType
            }
            transparent onRequestClose = {
                onClose
            }
            statusBarTranslucent = {
                true
            } >
            <Pressable style = {
                [
                    styles.overlay,
                    {
                        backgroundColor: `rgba(0,0,0,${overlayOpacity})`
                    }
                ]
            }
            onPress = {
                handleBackdropPress
            }
            />

            <View 
            style = {[styles.drawer,
                    {
                        bottom: responsiveValues.bottomSafeArea,
                        backgroundColor,
                        borderTopLeftRadius: borderRadius,
                        borderTopRightRadius: borderRadius,
                        height: calculateDrawerHeight(),
                        maxHeight: calculateMaxHeight(),
                        ...style
                    }
                ]
            } > {
                showHandle && < View style = {
                    styles.handle
                }
                />}

                {
                    title && ( 
                        <View style = {
                            styles.titleContainer
                        } >
                        <TextTheme fontFamily = 'semiBold'
                        fontSize = 'md'
                        style = {
                            styles.title
                        } > {
                            title
                        } 
                        </TextTheme> 
                        </View >
                    )
                }

                
                <View style = {
                    styles.content
                } > {
                    children
                } 
                </View> 
                </View> 
                </Modal>
            );
        };

        const styles = StyleSheet.create({
            overlay: {
                flex: 1,
                justifyContent: 'flex-end',
            },
            drawer: {
                position: 'absolute',
                left: 0,
                right: 0,
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: -2,
                },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 8,
            },
            handle: {
                width: responsiveSize(36),
                height: responsiveSize(2.4),
                borderRadius: responsiveSize(100),
                backgroundColor: '#171717',
                alignSelf: 'center',
                marginTop: responsiveSize(12),
                marginBottom: responsiveSize(18),
            },
            titleContainer: {
                paddingHorizontal: responsiveSize(24),
                paddingBottom: responsiveSize(16),
                borderBottomWidth: 1,
                borderBottomColor: '#E0E0E0',
            },
            title: {
                color: '#171717',
                textAlign: 'center',
            },
            content: {
                flex: 1,
                paddingHorizontal: responsiveSize(24),
                paddingTop: responsiveSize(16),
                paddingBottom: responsiveSize(20),
            },
        });

        export default BottomDrawer;