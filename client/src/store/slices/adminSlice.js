import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  stats: null,
  users: [],
  companies: [],
  jobs: [],
  categories: [],
  loading: false,
  jobsLoading: false,
  error: null,
  pagination: null,
};

export const fetchAdminStats = createAsyncThunk('admin/fetchStats', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/dashboard/stats');
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to load admin stats');
  }
});

export const fetchAdminUsers = createAsyncThunk('admin/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/users', { params: { limit: 200 } });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to load users');
  }
});

export const fetchAdminUser = createAsyncThunk('admin/fetchUser', async (userId, { rejectWithValue }) => {
  try {
    const response = await api.get(`/admin/users/${userId}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to load user');
  }
});

export const updateUserStatus = createAsyncThunk(
  'admin/updateUserStatus',
  async ({ userId, status, reason }, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/admin/users/${userId}/status`, { status, reason });
      return { userId, data: response.data?.data, message: response.data?.message };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update user status');
    }
  }
);

export const fetchAdminCompanies = createAsyncThunk('admin/fetchCompanies', async (filters = {}, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/companies', { params: filters });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to load companies');
  }
});

export const fetchAdminCategories = createAsyncThunk('admin/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/categories');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to load categories');
  }
});

export const fetchAdminJobs = createAsyncThunk('admin/fetchJobs', async (filters = {}, { rejectWithValue }) => {
  try {
    const response = await api.get('/admin/jobs', { params: filters });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to load jobs');
  }
});

export const approveAdminJob = createAsyncThunk('admin/approveJob', async ({ jobId, adminNote }, { rejectWithValue }) => {
  try {
    await api.put(`/admin/jobs/${jobId}/approve`, { adminNote });
    return { jobId };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to approve job');
  }
});

export const rejectAdminJob = createAsyncThunk('admin/rejectJob', async ({ jobId, adminNote }, { rejectWithValue }) => {
  try {
    await api.put(`/admin/jobs/${jobId}/reject`, { adminNote });
    return { jobId };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to reject job');
  }
});

export const updateAdminJobStatus = createAsyncThunk('admin/updateJobStatus', async ({ jobId, status }, { rejectWithValue }) => {
  try {
    await api.patch(`/admin/jobs/${jobId}/status`, { status });
    return { jobId, status };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update job status');
  }
});

export const deleteAdminJob = createAsyncThunk('admin/deleteJob', async (jobId, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/jobs/${jobId}`);
    return jobId;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete job');
  }
});

export const toggleUserSuspension = createAsyncThunk('admin/toggleUserSuspension', async (userId, { rejectWithValue }) => {
  try {
    const response = await api.put(`/admin/users/${userId}/suspend`);
    return { userId, message: response.message };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update user');
  }
});

export const approveCompany = createAsyncThunk('admin/approveCompany', async (companyId, { rejectWithValue }) => {
  try {
    const response = await api.put(`/admin/companies/${companyId}/approve`);
    return { companyId, message: response.message };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to approve company');
  }
});

export const rejectCompany = createAsyncThunk('admin/rejectCompany', async ({ companyId, reason }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/admin/companies/${companyId}/reject`, { reason });
    return { companyId, message: response.message };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to reject company');
  }
});

export const verifyCompany = createAsyncThunk('admin/verifyCompany', async (companyId, { rejectWithValue }) => {
  try {
    const response = await api.put(`/admin/companies/${companyId}/verify`);
    return { companyId, message: response.message };
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to verify company');
  }
});

export const createCategory = createAsyncThunk('admin/createCategory', async (category, { rejectWithValue }) => {
  try {
    const response = await api.post('/admin/categories', category, { skipGlobalErrorToast: true });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create category');
  }
});

export const updateCategory = createAsyncThunk('admin/updateCategory', async ({ id, ...data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/admin/categories/${id}`, data, { skipGlobalErrorToast: true });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update category');
  }
});

export const deleteCategory = createAsyncThunk('admin/deleteCategory', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/admin/categories/${id}`, { skipGlobalErrorToast: true });
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete category');
  }
});

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchAdminStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.data || [];
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAdminUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminCompanies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminCompanies.fulfilled, (state, action) => {
        state.loading = false;
        state.companies = action.payload.data || [];
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchAdminCompanies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAdminCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.data || [];
      })
      .addCase(fetchAdminCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleUserSuspension.fulfilled, (state, action) => {
        const index = state.users.findIndex((user) => user._id === action.payload.userId);
        if (index !== -1) {
          const data = action.payload?.data;
          if (data?.status) {
            state.users[index] = { ...state.users[index], ...data };
          } else {
            state.users[index].isSuspended = !state.users[index].isSuspended;
            state.users[index].status = state.users[index].isSuspended ? 'suspended' : 'active';
          }
        }
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        const data = action.payload?.data;
        if (data) {
          const index = state.users.findIndex((user) => user._id === action.payload.userId);
          if (index !== -1) {
            state.users[index] = { ...state.users[index], ...data };
          }
        }
      })
      .addCase(approveCompany.fulfilled, (state, action) => {
        const index = state.companies.findIndex((company) => company._id === action.payload.companyId);
        if (index !== -1) {
          state.companies[index].isApproved = true;
          state.companies[index].isActive = true;
        }
      })
      .addCase(rejectCompany.fulfilled, (state, action) => {
        const index = state.companies.findIndex((company) => company._id === action.payload.companyId);
        if (index !== -1) {
          state.companies[index].isApproved = false;
          state.companies[index].isActive = false;
        }
      })
      .addCase(verifyCompany.fulfilled, (state, action) => {
        const index = state.companies.findIndex((company) => company._id === action.payload.companyId);
        if (index !== -1) {
          state.companies[index].isVerified = !state.companies[index].isVerified;
        }
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.categories.unshift(action.payload);
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        const index = state.categories.findIndex((c) => c._id === action.payload._id);
        if (index !== -1) state.categories[index] = action.payload;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.categories = state.categories.filter((c) => c._id !== action.payload);
      })
      // ── Jobs ──
      .addCase(fetchAdminJobs.pending, (state) => {
        state.jobsLoading = true;
        state.error = null;
      })
      .addCase(fetchAdminJobs.fulfilled, (state, action) => {
        state.jobsLoading = false;
        state.jobs = action.payload.data || [];
      })
      .addCase(fetchAdminJobs.rejected, (state, action) => {
        state.jobsLoading = false;
        state.error = action.payload;
      })
      .addCase(approveAdminJob.fulfilled, (state, action) => {
        const idx = state.jobs.findIndex((j) => j._id === action.payload.jobId);
        if (idx !== -1) {
          state.jobs[idx].isApproved = true;
          state.jobs[idx].status = 'published';
        }
      })
      .addCase(rejectAdminJob.fulfilled, (state, action) => {
        const idx = state.jobs.findIndex((j) => j._id === action.payload.jobId);
        if (idx !== -1) {
          state.jobs[idx].isApproved = false;
          state.jobs[idx].status = 'rejected';
        }
      })
      .addCase(updateAdminJobStatus.fulfilled, (state, action) => {
        const idx = state.jobs.findIndex((j) => j._id === action.payload.jobId);
        if (idx !== -1) {
          state.jobs[idx].status = action.payload.status;
        }
      })
      .addCase(deleteAdminJob.fulfilled, (state, action) => {
        state.jobs = state.jobs.filter((j) => j._id !== action.payload);
      });
  },
});

export const { clearAdminError } = adminSlice.actions;
export default adminSlice.reducer;
