// src/store/features/worker-ui-slice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { WorkerDetail } from '@/types/worker';

interface WorkerUiState {
  currentWorker: WorkerDetail | null;
  showQRModal: boolean;
}

const initialState: WorkerUiState = {
  currentWorker: null,
  showQRModal: false,
};

const workerUiSlice = createSlice({
  name: 'workerUi',
  initialState,
  reducers: {
    setCurrentWorker: (state, action: PayloadAction<WorkerDetail | null>) => {
      state.currentWorker = action.payload;
    },
    clearCurrentWorker: (state) => {
      state.currentWorker = null;
    },
    setQRModalOpen: (state, action: PayloadAction<boolean>) => {
      state.showQRModal = action.payload;
    },
    toggleQRModal: (state) => {
      state.showQRModal = !state.showQRModal;
    },
  },
});

export const {
  setCurrentWorker,
  clearCurrentWorker,
  setQRModalOpen,
  toggleQRModal,
} = workerUiSlice.actions;

export default workerUiSlice.reducer;
