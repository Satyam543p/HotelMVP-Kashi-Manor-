import { createSlice } from '@reduxjs/toolkit';
import roomsData from '../../data/rooms.json';

const initialState = {
  items: roomsData,
  activeRoomId: null,
  isDrawerOpen: false,
};

export const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    openRoomDetails: (state, action) => {
      state.activeRoomId = action.payload;
      state.isDrawerOpen = true;
    },
    closeRoomDetails: (state) => {
      state.activeRoomId = null;
      state.isDrawerOpen = false;
    },
  },
});

export const { openRoomDetails, closeRoomDetails } = roomsSlice.actions;

export default roomsSlice.reducer;
