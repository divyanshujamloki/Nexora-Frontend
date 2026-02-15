import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SubscriptionState {
    plan: 'free' | 'pro' | 'enterprise';
    credits: number;
    status: 'active' | 'expired' | 'canceled';
    loading: boolean;
    error: string | null;
}

const initialState: SubscriptionState = {
    plan: 'free',
    credits: 5,
    status: 'active',
    loading: false,
    error: null,
};

const subscriptionSlice = createSlice({
    name: 'subscription',
    initialState,
    reducers: {
        setSubscription: (state, action: PayloadAction<{ plan: 'free' | 'pro' | 'enterprise'; credits: number; status: 'active' | 'expired' | 'canceled' }>) => {
            state.plan = action.payload.plan;
            state.credits = action.payload.credits;
            state.status = action.payload.status;
        },
        decrementCredits: (state) => {
            if (state.credits > 0) {
                state.credits -= 1;
            }
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
    },
});

export const { setSubscription, decrementCredits, setLoading } = subscriptionSlice.actions;

export default subscriptionSlice.reducer;
