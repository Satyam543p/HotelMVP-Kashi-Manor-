import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import roomsData from '../../data/rooms.json';
import { calculateTotalPrice } from '../../utils/pricing';

export const checkAvailability = createAsyncThunk(
  'booking/checkAvailability',
  async ({ roomId, checkIn, checkOut }, { rejectWithValue }) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Find the room to get its nightly price
        const room = roomsData.find((r) => r.id === roomId);
        const pricePerNight = room ? room.pricePerNight : 0;
        const totalPrice = calculateTotalPrice(pricePerNight, checkIn, checkOut);

        // 90% chance of availability
        const isAvailable = Math.random() < 0.9;
        resolve({
          available: isAvailable,
          totalPrice,
          roomId,
        });
      }, 2000);
    });
  }
);

export const processPayment = createAsyncThunk(
  'booking/processPayment',
  async ({ paymentDetails, totalPrice }, { rejectWithValue }) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const rand = () => Math.random().toString(36).substring(2, 6).toUpperCase();
        const confirmationCode = `KM-${rand()}-${rand()}`;
        resolve({ confirmationCode });
      }, 2000);
    });
  }
);

const initialState = {
  status: 'idle', // idle | checkingAvailability | available | unavailable | processingPayment | confirmed | failed
  confirmationCode: null,
  totalPrice: 0,
  selectedRoomId: null,
  error: null,
};

export const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    resetBookingFlow: (state) => {
      state.status = 'idle';
      state.confirmationCode = null;
      state.totalPrice = 0;
      state.selectedRoomId = null;
      state.error = null;
    },
    setBookingStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // checkAvailability
      .addCase(checkAvailability.pending, (state) => {
        state.status = 'checkingAvailability';
        state.error = null;
      })
      .addCase(checkAvailability.fulfilled, (state, action) => {
        const { available, totalPrice, roomId } = action.payload;
        if (available) {
          state.status = 'available';
          state.totalPrice = totalPrice;
          state.selectedRoomId = roomId;
        } else {
          state.status = 'unavailable';
        }
      })
      .addCase(checkAvailability.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Availability check failed';
      })
      // processPayment
      .addCase(processPayment.pending, (state) => {
        state.status = 'processingPayment';
        state.error = null;
      })
      .addCase(processPayment.fulfilled, (state, action) => {
        state.status = 'confirmed';
        state.confirmationCode = action.payload.confirmationCode;
      })
      .addCase(processPayment.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Payment processing failed';
      });
  },
});

export const { resetBookingFlow, setBookingStatus } = bookingSlice.actions;

export default bookingSlice.reducer;
