import { createSlice } from "@reduxjs/toolkit";

const fetchStatusSlice = createSlice({
  name: "fetchStatus",
  initialState: {
    isLoading: false,
    fetchDone: false, 
  },
  reducers: {
    setLoader: (state, action) => {
      state.isLoading = action.payload
    },
  },
});

export const {setLoader} = fetchStatusSlice.actions;

export default fetchStatusSlice.reducer;
