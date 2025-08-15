import { createSlice } from '@reduxjs/toolkit'

const startingState = {
  userInfo: { success: false, userId: null }
}

const userSlice = createSlice({
  name: 'account',
  initialState: startingState,
  reducers: {
    setUser: (state, action) => {
      state.userInfo = action.payload
    },
  },
})

export const { setUser } = userSlice.actions
export default userSlice.reducer
