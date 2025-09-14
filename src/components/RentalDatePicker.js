import React, { useState } from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
  ScrollView,
  TextInput,
} from 'react-native';
import { Text } from './Theme';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const RentalDatePicker = ({ visible, onClose, onConfirm, productTitle }) => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date(Date.now() + 24 * 60 * 60 * 1000)); // Default to tomorrow
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);

  const handleConfirm = () => {
    const startDateTime = new Date(startDate);
    const [startHour, startMinute] = startTime.split(':');
    startDateTime.setHours(parseInt(startHour), parseInt(startMinute), 0, 0);

    const endDateTime = new Date(endDate);
    const [endHour, endMinute] = endTime.split(':');
    endDateTime.setHours(parseInt(endHour), parseInt(endMinute), 0, 0);

    onConfirm({
      rentalStartDateTime: startDateTime.toISOString(),
      rentalEndDateTime: endDateTime.toISOString()
    });
    onClose();
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const formatTime = (time) => {
    const [hour, minute] = time.split(':');
    const hour12 = parseInt(hour) % 12 || 12;
    const ampm = parseInt(hour) >= 12 ? 'PM' : 'AM';
    return `${hour12}:${minute} ${ampm}`;
  };

  const generateTimeOptions = () => {
    const options = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        options.push(timeString);
      }
    }
    return options;
  };

  const generateDateOptions = () => {
    const options = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      options.push(date);
    }
    return options;
  };

  const timeOptions = generateTimeOptions();
  const dateOptions = generateDateOptions();

  const DatePickerModal = ({ visible, onClose, onSelect, selectedDate, title }) => (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.datePickerModal}>
          <LinearGradient
            colors={['#B6FFFC', '#D1FFFDB5', '#FFFFFF']}
            style={styles.datePickerHeader}
          >
            <Text style={styles.datePickerTitle}>{title}</Text>
          </LinearGradient>
          
          <ScrollView style={styles.datePickerContent}>
            {dateOptions.map((date, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.datePickerOption,
                  selectedDate.toDateString() === date.toDateString() && styles.selectedDatePickerOption
                ]}
                onPress={() => {
                  onSelect(date);
                  onClose();
                }}
              >
                <Text style={[
                  styles.datePickerOptionText,
                  selectedDate.toDateString() === date.toDateString() && styles.selectedDatePickerOptionText
                ]}>
                  {formatDate(date)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <TouchableOpacity style={styles.datePickerCancelButton} onPress={onClose}>
            <Text style={styles.datePickerCancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const TimePickerModal = ({ visible, onClose, onSelect, selectedTime, title }) => (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.timePickerModal}>
          <LinearGradient
            colors={['#B6FFFC', '#D1FFFDB5', '#FFFFFF']}
            style={styles.timePickerHeader}
          >
            <Text style={styles.timePickerTitle}>{title}</Text>
          </LinearGradient>
          
          <ScrollView style={styles.timePickerContent}>
            {timeOptions.map((time, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.timePickerOption,
                  selectedTime === time && styles.selectedTimePickerOption
                ]}
                onPress={() => {
                  onSelect(time);
                  onClose();
                }}
              >
                <Text style={[
                  styles.timePickerOptionText,
                  selectedTime === time && styles.selectedTimePickerOptionText
                ]}>
                  {formatTime(time)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <TouchableOpacity style={styles.timePickerCancelButton} onPress={onClose}>
            <Text style={styles.timePickerCancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={['#B6FFFC', '#D1FFFDB5', '#FFFFFF']}
            style={styles.header}
          >
            <Text style={styles.headerText}>Select Rental Dates & Times</Text>
            {/* {productTitle && ( */}
              {/* // <Text style={styles.productTitle}>{productTitle}</Text> */}
            {/* )} */}
          </LinearGradient>

          <ScrollView style={styles.content}>
            {/* Start Date and Time Row */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Start Date & Time</Text>
              <View style={styles.rowContainer}>
                <TouchableOpacity 
                  style={[styles.textField, styles.halfWidth]}
                  onPress={() => setShowStartDatePicker(true)}
                >
                  <Text style={styles.textFieldText}>
                    {formatDate(startDate)}
                  </Text>
                  <Text style={styles.textFieldIcon}>📅</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.textField, styles.halfWidth]}
                  onPress={() => setShowStartTimePicker(true)}
                >
                  <Text style={styles.textFieldText}>
                    {formatTime(startTime)}
                  </Text>
                  <Text style={styles.textFieldIcon}>🕐</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* End Date and Time Row */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>End Date & Time</Text>
              <View style={styles.rowContainer}>
                <TouchableOpacity 
                  style={[styles.textField, styles.halfWidth]}
                  onPress={() => setShowEndDatePicker(true)}
                >
                  <Text style={styles.textFieldText}>
                    {formatDate(endDate)}
                  </Text>
                  <Text style={styles.textFieldIcon}>📅</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.textField, styles.halfWidth]}
                  onPress={() => setShowEndTimePicker(true)}
                >
                  <Text style={styles.textFieldText}>
                    {formatTime(endTime)}
                  </Text>
                  <Text style={styles.textFieldIcon}>🕐</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              {/* <LinearGradient
                colors={['#B6FFFC', '#D1FFFDB5', '#FFFFFF']}
                style={styles.confirmGradient}
              > */}
                <Text style={styles.confirmButtonText}>Confirm</Text>
              {/* </LinearGradient> */}
            </TouchableOpacity>
          </View>
        </View>

        {/* Date and Time Picker Modals */}
        <DatePickerModal
          visible={showStartDatePicker}
          onClose={() => setShowStartDatePicker(false)}
          onSelect={setStartDate}
          selectedDate={startDate}
          title="Select Start Date"
        />
        
        <DatePickerModal
          visible={showEndDatePicker}
          onClose={() => setShowEndDatePicker(false)}
          onSelect={setEndDate}
          selectedDate={endDate}
          title="Select End Date"
        />
        
        <TimePickerModal
          visible={showStartTimePicker}
          onClose={() => setShowStartTimePicker(false)}
          onSelect={setStartTime}
          selectedTime={startTime}
          title="Select Start Time"
        />
        
        <TimePickerModal
          visible={showEndTimePicker}
          onClose={() => setShowEndTimePicker(false)}
          onSelect={setEndTime}
          selectedTime={endTime}
          title="Select End Time"
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.9,
    maxHeight: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    overflow: 'hidden',
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  headerText: {
    color: '#000000',
    fontSize: 18,
    fontFamily: 'bold',
    fontWeight:600,
    // marginBottom: 5,
    textAlign:"left",
    width:"100%",
  },
  productTitle: {
    color: '#000000',
    fontSize: 14,
    fontFamily: 'medium',
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: 20,
    
    maxHeight: 400,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontSize: 16,
    fontFamily: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  textField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    backgroundColor: '#f8f9fa',
  },
  textFieldText: {
    fontSize: 16,
    fontFamily: 'medium',
    color: '#333',
    flex: 1,
  },
  textFieldIcon: {
    fontSize: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  halfWidth: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  cancelButton: {
    flex: 1,
    marginRight: 10,
    paddingVertical: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontFamily: 'medium',
    color: '#333',
  },
  confirmButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight:600,
    marginLeft: 10,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#0BBCB5',

  },
  confirmGradient: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight:600,
    fontFamily: 'bold',
    color: 'white',
  },
  // Date Picker Modal Styles
  datePickerModal: {
    width: width * 0.8,
    maxHeight: '70%',
    backgroundColor: 'white',
    borderRadius: 15,
    overflow: 'hidden',
  },
  datePickerHeader: {
    padding: 15,
    alignItems: 'center',
  },
  datePickerTitle: {
    color: '#333',
    fontSize: 16,
    fontFamily: 'bold',
  },
  datePickerContent: {
    maxHeight: 300,
    padding: 10,
  },
  datePickerOption: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginVertical: 2,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  selectedDatePickerOption: {
    backgroundColor: '#0BBCB5',
  },
  datePickerOptionText: {
    fontSize: 16,
    fontFamily: 'medium',
    color: '#333',
    textAlign: 'center',
  },
  selectedDatePickerOptionText: {
    color: '#333',
  },
  datePickerCancelButton: {
    padding: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  datePickerCancelText: {
    fontSize: 16,
    fontFamily: 'medium',
    color: '#333',
  },
  // Time Picker Modal Styles
  timePickerModal: {
    width: width * 0.8,
    maxHeight: '70%',
    backgroundColor: 'white',
    borderRadius: 15,
    overflow: 'hidden',
  },
  timePickerHeader: {
    padding: 15,
    alignItems: 'center',
  },
  timePickerTitle: {
    color: '#333',
    fontSize: 16,
    fontFamily: 'bold',
  },
  timePickerContent: {
    maxHeight: 300,
    padding: 10,
  },
  timePickerOption: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginVertical: 2,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  selectedTimePickerOption: {
    backgroundColor: '#0BBCB5',
  },
  timePickerOptionText: {
    fontSize: 16,
    fontFamily: 'medium',
    color: '#333',
    textAlign: 'center',
  },
  selectedTimePickerOptionText: {
    color: '#333',
  },
  timePickerCancelButton: {
    padding: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  timePickerCancelText: {
    fontSize: 16,
    fontFamily: 'medium',
    color: '#333',
  },
});

export default RentalDatePicker; 