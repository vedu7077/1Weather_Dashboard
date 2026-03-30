
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getWeather } from "../services/api";

export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (city, { rejectWithValue }) => {
    try {
      const response = await getWeather(city);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error?.message || "City not found");
    }
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: [], 
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.status = "succeeded";
        
        const exists = state.data.find(c => c.location.name === action.payload.location.name);
        if (!exists) {
          state.data.unshift(action.payload); 
        }
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default weatherSlice.reducer;