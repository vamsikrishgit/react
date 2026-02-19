import { createSlice } from "@reduxjs/toolkit";

const recruitmentSlice = createSlice({
  name: "recruitment",
  initialState: {
    candidates: [
      { id: 1, name: "Rahul", status: "Pending" },
      { id: 2, name: "Anita", status: "Pending" },
      { id: 3, name: "Vikram", status: "Pending" }
    ]
  },
  reducers: {
    approveCandidate: (state, action) => {
      const candidate = state.candidates.find(
        (c) => c.id === action.payload
      );
      if (candidate) {
        candidate.status = "Approved";
      }
    },
    rejectCandidate: (state, action) => {
      const candidate = state.candidates.find(
        (c) => c.id === action.payload
      );
      if (candidate) {
        candidate.status = "Rejected";
      }
    }
  }
});

export const { approveCandidate, rejectCandidate } =
  recruitmentSlice.actions;

export default recruitmentSlice.reducer;
