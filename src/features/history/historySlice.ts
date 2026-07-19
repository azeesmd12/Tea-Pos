import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import { HistoryService } from "../../services/HistoryService";
import type { Bill } from "../../types";
import { getErrorMessage } from "../../utils/error";

interface HistoryState {
  items: Bill[];
  fetchStatus: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: HistoryState = {
  items: [],
  fetchStatus: "idle",
  error: null,
};

export const fetchBills = createAsyncThunk<Bill[], void, { rejectValue: string }>(
  "history/fetchBills",
  async (_, { rejectWithValue }) => {
    try {
      return await HistoryService.getBills();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Unable to load bills."));
    }
  },
);

const historySlice = createSlice({
  name: "history",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBills.pending, (state) => {
        state.fetchStatus = "loading";
        state.error = null;
      })
      .addCase(fetchBills.fulfilled, (state, action) => {
        state.fetchStatus = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchBills.rejected, (state, action) => {
        state.fetchStatus = "failed";
        state.error = action.payload ?? "Unable to load bills.";
      });
  },
});

export const selectBills = (state: RootState) => state.history.items;
export const selectBillsLoading = (state: RootState) => state.history.fetchStatus === "loading";
export const selectBillsError = (state: RootState) => state.history.error;

export default historySlice.reducer;
