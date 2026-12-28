import { createSlice } from '@reduxjs/toolkit';

const navigationSlice = createSlice({
  name: 'navigation',
  initialState: {
    isOverlayOpen: false,
  },
  reducers: {
    openOverlay: (state) => {
      state.isOverlayOpen = true;
    },
    closeOverlay: (state) => {
      state.isOverlayOpen = false;
    },
    toggleOverlay: (state) => {
      state.isOverlayOpen = !state.isOverlayOpen;
    },
  },
});

export const { openOverlay, closeOverlay, toggleOverlay } = navigationSlice.actions;
export const selectIsOverlayOpen = (state) => state.navigation.isOverlayOpen;
export default navigationSlice.reducer;
