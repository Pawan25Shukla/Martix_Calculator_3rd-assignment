import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  A: [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ],
  B: [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ],
  result: [],
};

const matrixSlice = createSlice({
  name: "matrix",
  initialState,
  reducers: {
    setMatrixA: (state, action) => {
      state.A = action.payload; // payload: 2D array
    },
    setMatrixB: (state, action) => {
      state.B = action.payload; // payload: 2D array
    },
    addMatrices: (state) => {
      state.result = state.A.map((row, i) =>
        row.map((val, j) => val + state.B[i][j])
      );
    },
    multiplyMatrices: (state) => {
      const size = state.A.length;
      const res = Array(size)
        .fill(null)
        .map(() => Array(size).fill(0));

      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          for (let k = 0; k < size; k++) {
            res[i][j] += state.A[i][k] * state.B[k][j];
          }
        }
      }

      state.result = res;
    },
    clearResult: (state) => {
      state.result = [];
    },
  },
});

export const {
  setMatrixA,
  setMatrixB,
  addMatrices,
  multiplyMatrices,
  clearResult,
} = matrixSlice.actions;

export default matrixSlice.reducer;
