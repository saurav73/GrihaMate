/** Backend API clients (auth, properties, favorites, subscriptions, payments) and DTO types. */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api';
import axios from 'axios';

export interface AuthResponse {
  token: string;
  user: UserDto;
}

export interface UserDto {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  profileImageUrl?: string;
  role: 'SEEKER' | 'LANDLORD' | 'ADMIN';
  active: boolean;
  emailVerified: boolean;
  citizenshipNumber?: string;
  citizenshipFrontUrl?: string;
  citizenshipBackUrl?: string;
  kycDocumentType?: 'CITIZENSHIP' | 'PASSPORT' | 'DRIVING_LICENSE';
  kycDocumentUrl?: string;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  subscriptionStatus?: 'FREE' | 'PREMIUM';
  subscriptionExpiry?: string;
  createdAt: string;
}

export interface PropertyDto {
  id: number;
  title: string;
  description: string;
  address: string;
  city: string;
  district: string;
  province: string;
  latitude?: number;
  longitude?: number;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  propertyType: 'ROOM' | 'FLAT' | 'APARTMENT' | 'HOUSE';
  status: 'AVAILABLE' | 'RENTED' | 'UNAVAILABLE';
  imageUrls: string[];
  virtualTourUrl?: string;
  verified: boolean;
  landlordId: number;
  landlordName: string;
  landlordEmail?: string;
  landlordPhone?: string;
  features?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface RegisterRequest {
  userType: 'SEEKER' | 'LANDLORD';
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  profileImageUrl?: string;
  citizenshipNumber?: string;
  citizenshipFrontUrl?: string;
  citizenshipBackUrl?: string;
  kycDocumentType?: 'CITIZENSHIP' | 'PASSPORT' | 'DRIVING_LICENSE';
  kycDocumentUrl?: string;
  propertyAddress?: string;
  propertyDocumentUrl?: string;
}

export interface PropertySearchParams {
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: string;
  minBedrooms?: number;
}

/** Mirrors backend FeedbackDto (seekerName falls back to "Anonymous"). */
export interface FeedbackDto {
  id: number;
  seekerName: string;
  comment: string;
  rating: number;
  createdAt: string;
}

/** Mirrors backend AvailabilitySubscription entity (seeker is @JsonIgnore'd). */
export interface AvailabilitySubscriptionDto {
  id: number;
  preferredCity: string;
  preferredDistrict?: string;
  active: boolean;
  createdAt: string;
}

/** eSewa form fields from PaymentController; every value is a string, posted as hidden inputs. */
export interface EsewaInitiateResponse {
  [key: string]: string;
  action: string;
  amount: string;
  total_amount: string;
  transaction_uuid: string;
  product_code: string;
  signature: string;
  signed_field_names: string;
}

export interface StripeInitiateResponse {
  transactionId: string;
  amount: number;
  status: string;
  paymentUrl: string;
  message: string;
}

export interface PaymentStatusResponse {
  status: string;
  message: string;
  data?: string;
  transactionId?: string;
}

export interface CardDetails {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

// Get auth token from localStorage
const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

// API request helper
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = 'An error occurred';
    try {
      const error = await response.json();
      // Handle different error response formats
      if (error.message) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      } else if (error.error) {
        errorMessage = error.error;
      }
    } catch {
      // If JSON parsing fails, use status text
      errorMessage = response.statusText || `Request failed with status ${response.status}`;
    }
    throw new Error(errorMessage);
  }

  return response.json();
};

// Auth API
export const authAPI = {
  register: async (data: RegisterRequest): Promise<UserDto> => {
    return apiRequest<UserDto>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  getProfile: async (): Promise<UserDto> => {
    return apiRequest<UserDto>('/auth/profile');
  },

  verifyEmail: async (token: string): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/auth/verify-email?token=${token}`);
  },

  resendVerification: async (email: string): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/auth/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  sendOtp: async (email: string, userName?: string): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ email, userName }),
    });
  },

  verifyOtp: async (email: string, otp: string): Promise<{ message: string; verified: boolean }> => {
    return apiRequest<{ message: string; verified: boolean }>('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  },

  forgotPassword: async (email: string): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  validateResetToken: async (token: string): Promise<{ valid: boolean }> => {
    return apiRequest<{ valid: boolean }>('/auth/validate-reset-token', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  },

  resetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  },
};

// Properties API
export const propertiesAPI = {
  getAll: async (): Promise<PropertyDto[]> => {
    return apiRequest<PropertyDto[]>('/properties');
  },

  getById: async (id: number): Promise<PropertyDto> => {
    return apiRequest<PropertyDto>(`/properties/${id}`);
  },

  getByCity: async (city: string): Promise<PropertyDto[]> => {
    return apiRequest<PropertyDto[]>(`/properties/city/${city}`);
  },

  create: async (data: Partial<PropertyDto>): Promise<PropertyDto> => {
    return apiRequest<PropertyDto>('/properties/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getMyProperties: async (): Promise<PropertyDto[]> => {
    return apiRequest<PropertyDto[]>('/properties/my-properties');
  },

  update: async (id: number, data: Partial<PropertyDto>): Promise<PropertyDto> => {
    return apiRequest<PropertyDto>(`/properties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/properties/${id}`, {
      method: 'DELETE',
    });
  },

  search: async (params: PropertySearchParams): Promise<PropertyDto[]> => {
    const queryParams = new URLSearchParams();
    if (params.city) queryParams.append('city', params.city);
    if (params.minPrice) queryParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice) queryParams.append('maxPrice', params.maxPrice.toString());
    if (params.propertyType) queryParams.append('type', params.propertyType);
    if (params.minBedrooms) queryParams.append('minBedrooms', params.minBedrooms.toString());

    return apiRequest<PropertyDto[]>(`/properties/search?${queryParams.toString()}`);
  },

  updateStatus: async (id: number, status: string): Promise<PropertyDto> => {
    return apiRequest<PropertyDto>(`/properties/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  requestProperty: async (propertyId: number, message: string): Promise<PropertyRequestDto> => {
    return propertyRequestAPI.create(propertyId, message);
  },
};

// Feedback API
export const feedbackAPI = {
  submit: async (comment: string, rating: number): Promise<FeedbackDto> => {
    return apiRequest<FeedbackDto>('/feedbacks/submit', {
      method: 'POST',
      body: JSON.stringify({ comment, rating }),
    });
  },
  getAll: async (): Promise<FeedbackDto[]> => {
    return apiRequest<FeedbackDto[]>('/feedbacks');
  },
  delete: async (id: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/feedbacks/${id}`, {
      method: 'DELETE',
    });
  },
  checkStatus: async (): Promise<{ hasSubmitted: boolean }> => {
    return apiRequest<{ hasSubmitted: boolean }>('/feedbacks/check');
  }
};

// Availability Subscription API
export const availabilitySubscriptionAPI = {
  subscribe: async (city: string, district: string): Promise<AvailabilitySubscriptionDto> => {
    return apiRequest<AvailabilitySubscriptionDto>('/availability-subscriptions/subscribe', {
      method: 'POST',
      body: JSON.stringify({ city, district }),
    });
  },
  getMySubscriptions: async (): Promise<AvailabilitySubscriptionDto[]> => {
    return apiRequest<AvailabilitySubscriptionDto[]>('/availability-subscriptions/my-subscriptions');
  },
  unsubscribe: async (id: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/availability-subscriptions/${id}`, {
      method: 'DELETE',
    });
  }
};

// Contact API
export const contactAPI = {
  contactLandlord: async (propertyId: number, message?: string, phone?: string): Promise<{ message: string; landlordEmail: string; landlordPhone: string }> => {
    return apiRequest<{ message: string; landlordEmail: string; landlordPhone: string }>(`/contact/landlord/${propertyId}`, {
      method: 'POST',
      body: JSON.stringify({ message, phone }),
    });
  },
};

// Payment API
export const paymentAPI = {
  initiateEsewa: async (amount: number, requestId?: number, type: 'booking' | 'subscription' = 'booking'): Promise<EsewaInitiateResponse> => {
    return apiRequest<EsewaInitiateResponse>('/payment/esewa', {
      method: 'POST',
      body: JSON.stringify({ amount, request_id: requestId, type }),
    });
  },
  verifyEsewa: async (data: string, signature: string = ''): Promise<PaymentStatusResponse> => {
    const url = signature 
      ? `/payment/verify?data=${encodeURIComponent(data)}&signature=${encodeURIComponent(signature)}`
      : `/payment/verify?data=${encodeURIComponent(data)}`
    return apiRequest<PaymentStatusResponse>(url, {
      method: 'POST',
    });
  },
  initiateStripe: async (amount: number, requestId?: number, type: 'booking' | 'subscription' = 'booking'): Promise<StripeInitiateResponse> => {
    return apiRequest<StripeInitiateResponse>('/payment/stripe/initiate', {
      method: 'POST',
      body: JSON.stringify({ amount, request_id: requestId, type }),
    });
  },
  processStripe: async (transactionId: string, cardDetails: CardDetails, type: string, requestId: number): Promise<PaymentStatusResponse> => {
    return apiRequest<PaymentStatusResponse>('/payment/stripe/process', {
      method: 'POST',
      body: JSON.stringify({ transactionId, ...cardDetails, type, requestId }),
    });
  },
};

// Admin API
export const adminAPI = {
  getAllUsers: async (): Promise<UserDto[]> => {
    return apiRequest<UserDto[]>('/admin/users');
  },
  getUserById: async (userId: number): Promise<UserDto> => {
    return apiRequest<UserDto>(`/admin/users/${userId}`);
  },
  getPremiumUsers: async (): Promise<UserDto[]> => {
    return apiRequest<UserDto[]>('/admin/users/premium');
  },
  verifyUser: async (userId: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/admin/users/${userId}/verify`, {
      method: 'PUT',
    });
  },
  rejectUser: async (userId: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/admin/users/${userId}/reject`, {
      method: 'PUT',
    });
  },
  resetUserVerificationStatus: async (userId: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/admin/users/${userId}/reset-verification`, {
      method: 'PUT',
    });
  },
  downgradeSubscription: async (userId: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/admin/users/${userId}/downgrade-subscription`, {
      method: 'PUT',
    });
  },
  getAllProperties: async (): Promise<PropertyDto[]> => {
    return apiRequest<PropertyDto[]>('/admin/properties');
  },
  getLandlordProperties: async (userId: number): Promise<PropertyDto[]> => {
    return apiRequest<PropertyDto[]>(`/admin/users/${userId}/properties`);
  },
  verifyProperty: async (propertyId: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/admin/properties/${propertyId}/verify`, {
      method: 'PUT',
    });
  },
  rejectProperty: async (propertyId: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/admin/properties/${propertyId}/reject`, {
      method: 'PUT',
    });
  },
  getStats: async (): Promise<AdminStats> => {
    return apiRequest<AdminStats>('/admin/stats');
  },
  getAllPropertyRequests: async (): Promise<PropertyRequestDto[]> => {
    return apiRequest<PropertyRequestDto[]>('/admin/property-requests');
  },
};

export interface AdminStats {
  totalUsers: number;
  verifiedUsers: number;
  pendingUsers: number;
  totalProperties: number;
  verifiedProperties: number;
  pendingProperties: number;
  totalRoomRequests: number;
  totalPropertyInquiries: number;
  growthData: { name: string; users: number }[];
}

// Room Request API
export interface RoomRequestDto {
  id?: number;
  seekerId?: number;
  seekerName?: string;
  seekerEmail?: string;
  seekerPhone?: string;
  city: string;
  district: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  maxPrice?: number;
  minPrice?: number;
  minBedrooms?: number;
  maxBedrooms?: number;
  propertyType?: 'ROOM' | 'FLAT' | 'APARTMENT' | 'HOUSE';
  additionalRequirements?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PropertyRequestDto {
  id: number;
  seekerId: number;
  seekerName: string;
  seekerEmail: string;
  seekerPhone: string;
  seekerImage: string | null;
  propertyId: number;
  propertyTitle: string;
  propertyPrice?: number;
  propertyImage?: string;
  message: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'PAID';
  createdAt: string;
}

export const propertyRequestAPI = {
  create: async (propertyId: number, message: string): Promise<PropertyRequestDto> => {
    return apiRequest<PropertyRequestDto>('/property-requests', {
      method: 'POST',
      body: JSON.stringify({ propertyId, message }),
    });
  },

  getMyRequests: async (): Promise<PropertyRequestDto[]> => {
    return apiRequest<PropertyRequestDto[]>('/property-requests/my-requests');
  },

  getLandlordRequests: async (): Promise<PropertyRequestDto[]> => {
    return apiRequest<PropertyRequestDto[]>('/property-requests/landlord-requests');
  },

  updateStatus: async (id: number, status: string): Promise<PropertyRequestDto> => {
    return apiRequest<PropertyRequestDto>(`/property-requests/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
  checkStatus: async (propertyId: number): Promise<PropertyRequestDto | null> => {
    return apiRequest<PropertyRequestDto | null>(`/property-requests/check?propertyId=${propertyId}`);
  },
  delete: async (id: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/property-requests/${id}`, {
      method: 'DELETE',
    });
  },
  deleteAllRejected: async (): Promise<{ message: string; count: string }> => {
    return apiRequest<{ message: string; count: string }>('/property-requests/rejected', {
      method: 'DELETE',
    });
  },
};

export const roomRequestAPI = {
  create: async (data: RoomRequestDto): Promise<RoomRequestDto> => {
    return apiRequest<RoomRequestDto>('/room-requests', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getMyRequests: async (): Promise<RoomRequestDto[]> => {
    return apiRequest<RoomRequestDto[]>('/room-requests/my-requests');
  },

  getAll: async (): Promise<RoomRequestDto[]> => {
    return apiRequest<RoomRequestDto[]>('/room-requests/all');
  },

  getByCity: async (city: string): Promise<RoomRequestDto[]> => {
    return apiRequest<RoomRequestDto[]>(`/room-requests/city/${city}`);
  },

  update: async (id: number, data: Partial<RoomRequestDto>): Promise<RoomRequestDto> => {
    return apiRequest<RoomRequestDto>(`/room-requests/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id: number): Promise<{ message: string }> => {
    return apiRequest<{ message: string }>(`/room-requests/${id}`, {
      method: 'DELETE',
    });
  },
};

// Image Upload API
export const imageAPI = {
  upload: async (file: File): Promise<{ url: string; message: string }> => {
    const token = getToken();
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/images/upload`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  },

  uploadImage: async (file: File): Promise<{ url: string }> => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE_URL}/images/upload`, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header - browser will set it with boundary for FormData
      });

      if (!response.ok) {
        let errorMessage = 'Upload failed';
        try {
          const error = await response.json();
          errorMessage = error.message || errorMessage;
        } catch {
          if (response.status === 0 || response.status === 404) {
            errorMessage = 'Backend server is not running. Please start the backend server.';
          } else {
            errorMessage = `Upload failed with status ${response.status}`;
          }
        }
        throw new Error(errorMessage);
      }

      const result = await response.json();
      if (!result.url) {
        throw new Error('No URL returned from upload');
      }
      return { url: result.url };
    } catch (error: unknown) {
      // Handle network errors
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Cannot connect to server. Please ensure the backend is running on http://localhost:8081');
      }
      // Re-throw with more context
      throw new Error(error instanceof Error ? error.message : 'Failed to upload image');
    }
  },

  uploadDocument: async (file: File): Promise<{ url: string; message: string }> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/images/upload-document`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  },

  uploadCitizenship: async (file: File, type: 'front' | 'back'): Promise<{ url: string; message: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const response = await fetch(`${API_BASE_URL}/images/upload-citizenship`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  },

  uploadKyc: async (file: File): Promise<{ url: string; message: string }> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/images/upload-kyc`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return response.json();
  },
};


const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const subscriptionAPI = {
  upgrade: async () => {
    const response = await api.post('/subscription/upgrade');
    return response.data;
  }
};
