import { createSlice } from '@reduxjs/toolkit'

export const StatusFilters = {
  All: 'all',
  Active: 'active',
  Completed: 'completed',
}

const initialState = {
  status: StatusFilters.All,
  colors: [],
}

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    statusFilterChanged(state, action) {
      state.status = action.payload
    },
    colorFilterChanged(state, action) {
      const { color, changeType } = action.payload
      const colors = state.colors

      if (changeType === 'added') {
        if (!colors.includes(color)) {
          colors.push(color)
        }
      } else if (changeType === 'removed') {
        state.colors = colors.filter((c) => c !== color)
      }
    },
    colorFiltersCleared(state) {
      state.colors = []
    },
  },
})

export const { statusFilterChanged, colorFilterChanged, colorFiltersCleared } =
  filtersSlice.actions

export default filtersSlice.reducer

export const selectStatusFilter = (state) => state.filters.status
export const selectColorFilters = (state) => state.filters.colors
