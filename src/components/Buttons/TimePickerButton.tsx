import React from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Platform } from 'react-native';


type TimePickerButtonProps = {
  dayIndex: number;
  business: boolean;
  start: boolean;
  value: Date;
  onChange: (
    event: any,
    selectedDate: Date | undefined,
    dayIndex: number,
    business: boolean,
    start: boolean
  ) => void;
};

function TimePickerButton({
  dayIndex,
  business,
  start,
  value,
  onChange,
}: TimePickerButtonProps) {
  return (
    <DateTimePicker
      value={value}
      mode="time"
      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
      is24Hour={true}
      onChange={(event, date) =>
        onChange(event, date, dayIndex, business, start)
      }
    />
  );
}

export default TimePickerButton;
