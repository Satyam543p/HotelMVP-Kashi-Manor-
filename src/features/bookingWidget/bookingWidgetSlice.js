import { createSlice } from '@reduxjs/toolkit';

const getTomorrow = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

const getDayAfterTomorrow = () => {
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 3);
  return dayAfter.toISOString().split('T')[0];
};

const initialState = {
  isExpanded: false,
  checkIn: getTomorrow(),
  checkOut: getDayAfterTomorrow(),
  guests: {
    adults: 2,
    children: 0,
  },
  selectedRoomId: '',
};

export const bookingWidgetSlice = createSlice({
  name: 'bookingWidget',
  initialState,
  reducers: {
    toggleWidget: (state) => {
      state.isExpanded = !state.isExpanded;
    },
    expandWidget: (state) => {
      state.isExpanded = true;
    },
    collapseWidget: (state) => {
      state.isExpanded = false;
    },
    setDates: (state, action) => {
      const { checkIn, checkOut } = action.payload;
      if (checkIn !== undefined) state.checkIn = checkIn;
      if (checkOut !== undefined) state.checkOut = checkOut;
    },
    setGuests: (state, action) => {
      const { adults, children } = action.payload;
      if (adults !== undefined) state.guests.adults = adults;
      if (children !== undefined) state.guests.children = children;
    },
    setSelectedRoom: (state, action) => {
      state.selectedRoomId = action.payload;
    },
    resetWidget: (state) => {
      state.checkIn = getTomorrow();
      state.checkOut = getDayAfterTomorrow();
      state.guests = { adults: 2, children: 0 };
      state.selectedRoomId = '';
    },
  },
});

export const {
  toggleWidget,
  expandWidget,
  collapseWidget,
  setDates,
  setGuests,
  setSelectedRoom,
  resetWidget,
} = bookingWidgetSlice.actions;

export default bookingWidgetSlice.reducer;
