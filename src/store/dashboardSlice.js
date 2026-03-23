import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchQuery: '',
  profileData: {
    name: 'Admin User',
    email: 'admin@shopeers.com',
    position: 'Store Manager',
    profileImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  metrics: {
    pageViews: { value: '16,431', change: 15.5, vs: '14,553 last period', trend: 'up' },
    visitors: { value: '6,225', change: 8.4, vs: '5,732 last period', trend: 'up' },
    click: { value: '2,832', change: -10.5, vs: '3,294 last period', trend: 'down' },
    orders: { value: '1,224', change: 4.4, vs: '1,188 last period', trend: 'up' }
  },
  profitData: [
    { date: '1 Jan', value: 5000 },
    { date: '8 Jan', value: 4800 },
    { date: '15 Jan', value: 12324 },
    { date: '22 Jan', value: 8000 },
    { date: '29 Jan', value: 9500 }
  ],
  totalProfit: '$446.7K',
  profitChange: 24.4,
  customerStats: {
    retailers: 2884,
    distributors: 1432,
    wholesalers: 562
  },
  activeDays: [
    { day: 'Sun', value: 3000 },
    { day: 'Mon', value: 4500 },
    { day: 'Tue', value: 8162 },
    { day: 'Wed', value: 4800 },
    { day: 'Thu', value: 4200 },
    { day: 'Fri', value: 5000 },
    { day: 'Sat', value: 4000 }
  ],
  products: [
    { id: '#83009', name: 'Hybrid Active Noise Cance...', sold: 2310, revenue: '$124,839', rating: 5.0 },
    { id: '#83001', name: 'Casio G-Shock Shock Resi...', sold: 1230, revenue: '$92,662', rating: 4.8 },
    { id: '#83004', name: 'SAMSUNG Galaxy S25 Ultr...', sold: 812, revenue: '$74,048', rating: 4.7 },
    { id: '#83002', name: 'Xbox Wireless Gaming Co...', sold: 645, revenue: '$62,820', rating: 4.5 },
    { id: '#83008', name: 'Timex Men\'s Easy Reader...', sold: 572, revenue: '$48,724', rating: 4.5 }
  ],
  repeatCustomerRate: 68
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    updateProfile: (state, action) => {
      state.profileData = { ...state.profileData, ...action.payload };
    }
  }
});

export const { setSearchQuery, updateProfile } = dashboardSlice.actions;
export default dashboardSlice.reducer;
