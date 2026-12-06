import { createSlice } from "@reduxjs/toolkit"

export const defaultSubjects = [
  { id: "math", name: "Mathematics" },
  { id: "bio", name: "Biology" },
]

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: defaultSubjects,
  reducers: {
    subjectAdded(state, action) {
      state.push(action.payload)
    },
  },
})

export const { subjectAdded } = subjectsSlice.actions
export const selectSubjects = (s) => s.subjects
export default subjectsSlice.reducer