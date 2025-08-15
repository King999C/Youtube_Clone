import { createSlice } from '@reduxjs/toolkit'

const initialData = {
  videosList: []
}

const videosSlice = createSlice({
  name: 'videos',
  initialState: initialData,
  reducers: {
    updateVideos: (state, action) => {
      state.videosList = action.payload || []
    },
  },
})

export const { updateVideos } = videosSlice.actions
export default videosSlice.reducer
