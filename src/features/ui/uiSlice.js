import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isHeaderScrolled: false,
    showBackToTop: false,
    isRouteLoading: false,
  },
  reducers: {
    setHeaderScrolled: (state, action) => {
      state.isHeaderScrolled = Boolean(action.payload);
    },
    setShowBackToTop: (state, action) => {
      state.showBackToTop = Boolean(action.payload);
    },
    setRouteLoading: (state, action) => {
      state.isRouteLoading = Boolean(action.payload);
    },
  },
});

export const { setHeaderScrolled, setShowBackToTop, setRouteLoading } = uiSlice.actions;
export const selectIsHeaderScrolled = (state) => state.ui.isHeaderScrolled;
export const selectShowBackToTop = (state) => state.ui.showBackToTop;
export const selectIsRouteLoading = (state) => state.ui.isRouteLoading;
export default uiSlice.reducer;
