import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MasterRegistrationInput } from '@/lib/validations/auth';
import { UpdateCompanyDetailsInput } from '@/lib/validations/company.validator';
import { UpdateCustomerProfileInput } from '@/lib/validations/customer.validator';
import { PortfolioImageInput } from '@/lib/validations/portfolio-image.validator';
import { UpdateWorkerProfileInput } from '@/lib/validations/worker.validator';
import { ConfirmationResult } from 'firebase/auth';

interface RegistrationState {
  phone?: string;
  email?: string;
  password?: string;
  accountType?: MasterRegistrationInput['accountType'];
  entityType?: MasterRegistrationInput['entityType'];
  image?: string;
  location?: MasterRegistrationInput['location'];
  skills?: number[];
  subSkills?: number[];
  portfolioImages?: PortfolioImageInput[];
  workerProfile?: Partial<UpdateWorkerProfileInput>;
  companyDetails?: Partial<UpdateCompanyDetailsInput>;
  customerProfile?: Partial<UpdateCustomerProfileInput>;
  confirmationResult?: ConfirmationResult | null;
}

const initialState: RegistrationState = {
  confirmationResult: null,
  skills: [],
  subSkills: [],
  portfolioImages: [],
  phone: '',
  accountType: undefined,
  entityType: undefined,
  image: '',
  location: {
    country: '',
    city: '',
    district: '',
  },
};

const authRegistrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    updateUserData: (
      state,
      action: PayloadAction<Partial<RegistrationState>>,
    ) => {
      Object.assign(state, action.payload);
    },
    updateLocation: (
      state,
      action: PayloadAction<Partial<MasterRegistrationInput['location']>>,
    ) => {
      state.location = {
        country: state.location?.country || '',
        city: state.location?.city || '',
        district: state.location?.district || '',
        ...action.payload,
      };
    },
    updateSkills: (state, action: PayloadAction<number[]>) => {
      state.skills = Array.from(new Set(action.payload.map(Number)));
    },
    updateSubSkills: (state, action: PayloadAction<number[]>) => {
      state.subSkills = Array.from(new Set(action.payload.map(Number)));
    },
    updateWorkerProfile: (
      state,
      action: PayloadAction<Partial<UpdateWorkerProfileInput>>,
    ) => {
      state.workerProfile = {
        ...state.workerProfile,
        ...action.payload,
      };
    },
    updateCompanyDetails: (
      state,
      action: PayloadAction<Partial<UpdateCompanyDetailsInput>>,
    ) => {
      state.companyDetails = {
        ...state.companyDetails,
        ...action.payload,
      };
    },
    updateCustomerProfile: (
      state,
      action: PayloadAction<Partial<UpdateCustomerProfileInput>>,
    ) => {
      state.customerProfile = {
        ...state.customerProfile,
        ...action.payload,
      };
    },
    addPortfolioImage: (state, action: PayloadAction<PortfolioImageInput>) => {
      state.portfolioImages = [
        ...(state.portfolioImages || []),
        action.payload,
      ];
    },
    removePortfolioImage: (state, action: PayloadAction<string>) => {
      state.portfolioImages = state.portfolioImages?.filter(
        (img) => img.url !== action.payload,
      );
    },
    setConfirmationResult: (
      state,
      action: PayloadAction<ConfirmationResult | null>,
    ) => {
      state.confirmationResult = action.payload;
    },
    resetRegistration: () => initialState,
  },
});

export const {
  updateUserData,
  updateLocation,
  updateSkills,
  updateSubSkills,
  updateWorkerProfile,
  updateCompanyDetails,
  updateCustomerProfile,
  addPortfolioImage,
  removePortfolioImage,
  setConfirmationResult,
  resetRegistration,
} = authRegistrationSlice.actions;

export default authRegistrationSlice.reducer;
