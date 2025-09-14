import React, {
    useState
} from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    Alert
} from 'react-native';
import AgeModal from './AgeModal';
import {
    Text as TextTheme
} from '../Theme';
import { responsiveSize } from '../utils/responsiveSize';

const AgeModalDemo = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedAges, setSelectedAges] = useState([]);

    const handleAgeApply = (ages) => {
        setSelectedAges(ages);
        setModalVisible(false);
        Alert.alert('Age Selected', `Selected ages: ${ages.join(', ')}`);
    };

    const handleAgeClear = () => {
        setSelectedAges([]);
        Alert.alert('Cleared', 'All ages cleared');
    };

    const openModal = () => {
        setModalVisible(true);
    };

    return ( <View style = {
            styles.container
        } >
        <TextTheme fontFamily = "semiBold"
        fontSize = "lg"
        style = {
            styles.title
        } >
        Age Modal Demo </TextTheme>

        <TouchableOpacity style = {
            styles.button
        }
        onPress = {
            openModal
        } >
        <TextTheme fontFamily = "semiBold"
        fontSize = "md"
        style = {
            styles.buttonText
        } >
        Open Age Modal </TextTheme> 
        </TouchableOpacity>

        {
            selectedAges.length > 0 && ( <View style = {
                    styles.selectedContainer
                } >
                <TextTheme fontFamily = "medium"
                fontSize = "sm"
                style = {
                    styles.selectedTitle
                } >
                Selected Ages:
                </TextTheme> 
                <TextTheme fontFamily = "regular"
                fontSize = "sm"
                style = {
                    styles.selectedText
                } > {
                    selectedAges.join(', ')
                } 
                </TextTheme> 
                </View >
            )
        }

        <AgeModal visible = {
            modalVisible
        }
        onClose = {
            () => setModalVisible(false)
        }
        selectedAges = {
            selectedAges
        }
        onApply = {
            handleAgeApply
        }
        onClear = {
            handleAgeClear
        }
        /> 
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: responsiveSize(20),
        backgroundColor: '#f5f5f5',
    },
    title: {
        marginBottom: responsiveSize(30),
        color: '#171717',
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#0BBCB5',
        paddingHorizontal: responsiveSize(30),
        paddingVertical: responsiveSize(15),
        borderRadius: responsiveSize(8),
        marginBottom: responsiveSize(20),
    },
    buttonText: {
        color: '#fff',
        fontSize: responsiveSize(16),
    },
    selectedContainer: {
        backgroundColor: '#fff',
        padding: responsiveSize(15),
        borderRadius: responsiveSize(8),
        borderWidth: 1,
        borderColor: '#E0E0E0',
        minWidth: responsiveSize(200),
    },
    selectedTitle: {
        color: '#171717',
        marginBottom: responsiveSize(5),
        fontSize: responsiveSize(14),
    },
    selectedText: {
        color: '#6C7278',
        fontSize: responsiveSize(14),
    },
});

export default AgeModalDemo;