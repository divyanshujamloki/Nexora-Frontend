import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ResumeState {
    currentResume: Resume | null;
    editingSection: string | null;
    loading: boolean;
    error: string | null;
}

interface Resume {
    id: string;
    title: string;
    content: string; // Placeholder for now
    sections: string[];
}

const initialState: ResumeState = {
    currentResume: null,
    editingSection: null,
    loading: false,
    error: null,
};

const resumeSlice = createSlice({
    name: 'resume',
    initialState,
    reducers: {
        setResume: (state, action: PayloadAction<Resume>) => {
            state.currentResume = action.payload;
        },
        updateSection: (state, action: PayloadAction<{ section: string; content: string }>) => {
            // Logic to update resume section content
        },
        setEditingSection: (state, action: PayloadAction<string | null>) => {
            state.editingSection = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
    },
});

export const { setResume, updateSection, setEditingSection, setLoading } = resumeSlice.actions;

export default resumeSlice.reducer;
