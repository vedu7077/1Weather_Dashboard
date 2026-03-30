import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getWeather } from "../services/api";

export const fetchWeather = createAsyncThunk(
  "weather/fetchWeather",
  async (city) => {
    const response = await getWeather(city);
    return response.data;
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: [],
    favorites: [],
    unit: "C",
  },
  reducers: {
    addFavorite: (state, action) => {
      state.favorites.push(action.payload);
    },
    toggleUnit: (state) => {
      state.unit = state.unit === "C" ? "F" : "C";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchWeather.fulfilled, (state, action) => {
      state.data.push(action.payload);
    });
  },
});

export const { addFavorite, toggleUnit } = weatherSlice.actions;
export default weatherSlice.reducer;