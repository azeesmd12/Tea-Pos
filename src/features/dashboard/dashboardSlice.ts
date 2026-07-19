import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { DashboardService } from "../../services/DashboardService";

interface DashboardState {
  totalSales: number;
  billCount: number;
  avgBillValue: number;
  topProducts: { name: string; qty: number }[];
  loading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  totalSales: 0,
  billCount: 0,
  avgBillValue: 0,
  topProducts: [],
  loading: false,
  error: null,
};

export const fetchDashboardStats = createAsyncThunk("dashboard/fetchDashboardStats", async (_, { rejectWithValue }) => {
  try {
    return await DashboardService.getDashboardStats();
  } catch (e: any) {
    return rejectWithValue(e.message || "Failed to load dashboard stats");
  }
});

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.totalSales = action.payload.totalSales;
        state.billCount = action.payload.billCount;
        state.avgBillValue = action.payload.avgBillValue;
        state.topProducts = action.payload.topProducts;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to load dashboard stats";
      });
  },
});

export default dashboardSlice.reducer;
export const selectDashboard = (state: any) => state.dashboard;
