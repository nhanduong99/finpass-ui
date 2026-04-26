import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AdminTestState {
    testValue: string;
}

const initialState = {
    testValue: "Test"
} as AdminTestState;

// Temp Slice used for development 
const adminTestSlice = createSlice({
  name: "adminTestContext",
  initialState,
  reducers: {
    setTest: (state, action: PayloadAction<string>) => {
        state.testValue = action.payload
    },
   }
});

export const {
    setTest
} = adminTestSlice.actions;
export default adminTestSlice.reducer;
