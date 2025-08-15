import { configureStore } from '@reduxjs/toolkit'
import videosSlice from '../redux/videosSlice.js'
import userSlice from '../redux/userSlice.js'

const store = configureStore({
  reducer: {
    youtubeSlice: videosSlice,
    user: userSlice,
  }
})

export default store
