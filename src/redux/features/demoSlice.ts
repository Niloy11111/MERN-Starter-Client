import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

export interface IDemo {
  _id: string;
  demoTitle: string;
  demoNumber: number;
  videoURL: string;
  pdfUrls: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

type TdemoState = {
  demo: null | IDemo;
};

const initialState: TdemoState = {
  demo: null,
};

export const demoSlice = createSlice({
  name: "demo",
  initialState,
  reducers: {
    setdemo: (state, action: PayloadAction<IDemo | null>) => {
      state.demo = action.payload;
    },
  },
});

export const { setdemo } = demoSlice.actions;

export default demoSlice.reducer;

export const selectCurrentDemo = (state: RootState) => state.demo.demo;
