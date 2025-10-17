import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CommentType } from "../../types/CommentTypes";

interface CommentsState {
  Comments: CommentType[]; 
  nextId: number;
}

const initialState: CommentsState = {
  Comments: [],
  nextId: 1,
};

const CommentSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    addComments: (state, action: PayloadAction<Omit<CommentType, "id">>) => {
      const newComments: CommentType = {
        id: String(state.nextId),
        ...action.payload,
      };
      state.Comments.push(newComments);
      state.nextId += 1;
    },
    editComments: (state, action: PayloadAction<CommentType>) => {
      const index = state.Comments.findIndex((b) => b.id === action.payload.id);
      if (index !== -1) {
        state.Comments[index] = action.payload;
      }
    }
  },
});

export const { addComments, editComments } = CommentSlice.actions;
export default CommentSlice.reducer;