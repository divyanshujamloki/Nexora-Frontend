import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface InterviewState {
    currentSession: {
        id: string;
        topic: string;
        status: 'idle' | 'ongoing' | 'completed';
        transcript: string[];
    } | null;
    loading: boolean;
    error: string | null;
}

const initialState: InterviewState = {
    currentSession: null,
    loading: false,
    error: null,
};

const interviewSlice = createSlice({
    name: 'interview',
    initialState,
    reducers: {
        startInterview: (state, action: PayloadAction<{ id: string; topic: string }>) => {
            state.currentSession = {
                id: action.payload.id,
                topic: action.payload.topic,
                status: 'ongoing',
                transcript: [],
            };
        },
        endInterview: (state) => {
            if (state.currentSession) {
                state.currentSession.status = 'completed';
            }
        },
        addTranscript: (state, action: PayloadAction<string>) => {
            if (state.currentSession) {
                state.currentSession.transcript.push(action.payload);
            }
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
    },
});

export const { startInterview, endInterview, addTranscript, setLoading } = interviewSlice.actions;

export default interviewSlice.reducer;
