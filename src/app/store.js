import { configureStore } from '@reduxjs/toolkit';
import bookingWidgetReducer from '../features/bookingWidget/bookingWidgetSlice';
import roomsReducer from '../features/rooms/roomsSlice';
import bookingReducer from '../features/booking/bookingSlice';

export const store = configureStore({
  reducer: {
    bookingWidget: bookingWidgetReducer,
    rooms: roomsReducer,
    booking: bookingReducer,
  },
});
