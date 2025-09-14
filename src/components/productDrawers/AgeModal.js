import React, {
    useState,
    useEffect
} from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Dimensions
} from 'react-native';
import {
    Text as TextTheme
} from '../Theme';
import BottomDrawer from './BottomDrawer';

const ageRanges = [
    '0 - 2 Y', '2 - 4 Y', '4 - 6 Y',
    '6 - 8 Y', '8 - 10 Y', '10 - 12 Y',
    '12 - 14 Y',
];

const {
    width
} = Dimensions.get('window');
const responsiveSize = (size) => (width / 375) * size;

// Enhanced responsive calculations for better cross-device compatibility
const getResponsiveValues = () => {
    const screenWidth = width;

    // Calculate button layout
    const horizontalPadding = responsiveSize(24);
    const gapBetweenButtons = responsiveSize(12);
    const totalGaps = 2; // For 3 columns
    const buttonWidth = (screenWidth - (horizontalPadding * 2) - (gapBetweenButtons * totalGaps)) / 3;

    return {
        horizontalPadding,
        gapBetweenButtons,
        buttonWidth,
    };
};

const AgeModal = ({
    visible,
    onClose,
    selectedAges = [],
    onSelect,
    onClear,
    onApply
}) => {
    const [selected, setSelected] = useState(selectedAges);
    const [responsiveValues, setResponsiveValues] = useState(getResponsiveValues());

    // Update responsive values when screen dimensions change
    useEffect(() => {
        const updateResponsiveValues = () => {
            setResponsiveValues(getResponsiveValues());
        };

        const subscription = Dimensions.addEventListener('change', updateResponsiveValues);
        return () => subscription ?.remove();
    }, []);

    // Update selected state when selectedAges prop changes
    useEffect(() => {
        setSelected(selectedAges);
    }, [selectedAges]);

    const handleToggle = (age) => {
        setSelected((prev) =>
            prev.includes(age) ? prev.filter(a => a !== age) : [...prev, age]
        );
    };

    const handleClear = () => {
        setSelected([]);
        if (onClear) onClear();
    };

    const handleApply = () => {
        if (onApply) onApply(selected);
        if (onSelect) onSelect(selected);
        onClose && onClose();
    };

    const renderAgeGrid = () => ( <
        View style = {
            styles.grid
        } > {
            ageRanges.map((age, idx) => ( <
                TouchableOpacity key = {
                    idx
                }
                style = {
                    [
                        styles.ageBtn,
                        selected.includes(age) && styles.ageBtnSelected,
                        {
                            width: responsiveValues.buttonWidth,
                            height: responsiveSize(30),
                            marginBottom: responsiveValues.gapBetweenButtons
                        }
                    ]
                }
                onPress = {
                    () => handleToggle(age)
                }
                activeOpacity = {
                    0.7
                } >
                
                <TextTheme fontFamily = 'semiBold'
                fontSize = 'sm'
                style = {
                    [
                        styles.ageBtnText,
                        selected.includes(age) && styles.ageBtnTextSelected
                    ]
                } > {
                    age
                } 
                </TextTheme> 
                </TouchableOpacity>
            ))
        } 
        </View>
    );

    const renderActionButtons = () => ( <
        View style = {
            styles.actionRow
        } >
        
        <TouchableOpacity style = {
            styles.actionButton
        }
        onPress = {
            handleClear
        }
        activeOpacity = {
            0.7
        } >
        <
        TextTheme fontFamily = 'regular'
        fontSize = 'sm'
        style = {
            styles.clearText
        } >
        Clear All 
        </TextTheme> 
        </TouchableOpacity>

        
        <TouchableOpacity style = {
            [styles.actionButton, styles.applyButton]
        }
        onPress = {
            handleApply
        }
        activeOpacity = {
            0.7
        } >
        
        <TextTheme fontFamily = 'semiBold'
        fontSize = 'sm'
        style = {
            styles.applyText
        } >
        Apply 
        </TextTheme> 
        </TouchableOpacity> 
        </View>
    );

    return ( <BottomDrawer visible = {
            visible
        }
        onClose = {
            onClose
        }
        title = "Select Age Range"
        height = "auto"
        maxHeight = "60%"
        showHandle = {
            true
        }
        backgroundColor = "#fff"
        overlayOpacity = {
            0.18
        }
        animationType = "slide" >
        
        <View style = {
            styles.container
        } > {
            renderAgeGrid()
        } {
            renderActionButtons()
                    } 
        </View> 
        </BottomDrawer >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: responsiveSize(24),
    },
    ageBtn: {
        borderRadius: responsiveSize(4),
        borderWidth: responsiveSize(1),
        borderColor: '#E0E0E0',
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ageBtnSelected: {
        borderColor: '#6C7278',
        backgroundColor: '#E6FAF9',
    },
    ageBtnText: {
        color: '#6C7278',
        lineHeight: responsiveSize(15),
        textAlign: 'center',
    },
    ageBtnTextSelected: {
        color: '#6C7278',
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: responsiveSize(4),
        paddingTop: responsiveSize(8),
    },
    actionButton: {
        paddingVertical: responsiveSize(8),
        paddingHorizontal: responsiveSize(16),
        borderRadius: responsiveSize(6),
    },
    applyButton: {
        backgroundColor: '#0BBCB5',
    },
    clearText: {
        color: '#000',
    },
    applyText: {
        color: '#fff',
    },
});

export default AgeModal;