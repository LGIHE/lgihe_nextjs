/**
 * API Client for Laravel Backend
 * 
 * This module provides functions to communicate with the Laravel backend API.
 * All public content (news, jobs, events) is fetched from the Laravel server.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

interface FetchOptions extends RequestInit {
  token?: string;
}

/**
 * Generic API request function
 */
async function apiRequest<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
    // Enable caching for GET requests
    next: fetchOptions.method === 'GET' || !fetchOptions.method 
      ? { revalidate: 60 } // Revalidate every 60 seconds
      : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || `API Error: ${response.statusText}`);
  }

  return response.json();
}

// ============================================================================
// NEWS API
// ============================================================================

export interface NewsItem {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featured_image?: string;
  images?: string[] | null;
  category?: string;
  status: 'draft' | 'published' | 'archived';
  published_at: string;
  created_at: string;
  updated_at: string;
  creator?: {
    id: number;
    name: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const newsApi = {
  /**
   * Get all published news with pagination
   */
  getAll: (page = 1, perPage = 12) =>
    apiRequest<PaginatedResponse<NewsItem>>(`/news?page=${page}&per_page=${perPage}`),
  
  /**
   * Get a single news item by slug
   */
  getBySlug: (slug: string) =>
    apiRequest<NewsItem>(`/news/${slug}`),
  
  /**
   * Get latest news (for homepage)
   */
  getLatest: (limit = 6) =>
    apiRequest<PaginatedResponse<NewsItem>>(`/news?per_page=${limit}`),
};

// ============================================================================
// JOBS API
// ============================================================================

export interface Job {
  id: number;
  title: string;
  slug: string;
  department?: string;
  location?: string;
  employment_type?: string; // full-time, part-time, contract
  description: string;
  purpose_of_role?: string;
  requirements?: string;
  responsibilities?: string;
  core_competencies?: string;
  application_requirements?: string;
  application_process?: string;
  disclaimer?: string;
  salary_range?: string;
  application_deadline?: string;
  apply_here?: string | null;
  status: 'active' | 'closed' | 'draft';
  published_at?: string;
  created_by?: number;
  updated_by?: number;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  reports_to?: string;
  supervises_who?: string;
  document_path?: string | null;
  document_name?: string | null;
  document_type?: string | null;
  document_size?: number | null;
  has_document: boolean;
  document_download_url?: string | null;
  formatted_file_size?: string | null;
  creator?: {
    id: number;
    name: string;
  };
}

export const jobsApi = {
  /**
   * Get all active jobs with pagination
   */
  getAll: (page = 1, perPage = 12) =>
    apiRequest<PaginatedResponse<Job>>(`/jobs?page=${page}&per_page=${perPage}`),
  
  /**
   * Get a single job by ID
   */
  getById: (id: string | number) =>
    apiRequest<Job>(`/jobs/${id}`),
  
  /**
   * Get latest jobs (for homepage)
   */
  getLatest: (limit = 6) =>
    apiRequest<PaginatedResponse<Job>>(`/jobs?per_page=${limit}`),
};

// ============================================================================
// EVENTS API
// ============================================================================

export interface Event {
  id: number;
  title: string;
  description: string;
  location?: string;
  start_date: string;
  end_date?: string;
  featured_image?: string;
  category?: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export const eventsApi = {
  /**
   * Get all upcoming events with pagination
   */
  getAll: (page = 1, perPage = 12) =>
    apiRequest<PaginatedResponse<Event>>(`/events?page=${page}&per_page=${perPage}`),
  
  /**
   * Get a single event by ID
   */
  getById: (id: string | number) =>
    apiRequest<Event>(`/events/${id}`),
  
  /**
   * Get upcoming events (for homepage)
   */
  getUpcoming: (limit = 6) =>
    apiRequest<PaginatedResponse<Event>>(`/events?per_page=${limit}`),
};

// ============================================================================
// TENDERS API
// ============================================================================

export interface TenderDocument {
  id: number;
  name: string;
  type: string; // 'rfp', 'tor', 'other'
  url: string;
  size?: number;
  created_at: string;
}

export interface Tender {
  id: number;
  title: string;
  reference_number?: string;
  description: string;
  requirements?: string;
  deadline: string;
  status: 'open' | 'closed' | 'awarded';
  document_url?: string; // Legacy single document support
  documents?: TenderDocument[]; // Multiple documents support (if backend sends array)
  
  // Backend specific fields for RFP and ToR documents
  rfp_document_path?: string;
  rfp_document_name?: string;
  rfp_document_type?: string;
  rfp_document_size?: number;
  has_rfp_document?: boolean;
  rfp_download_url?: string;
  formatted_rfp_file_size?: string;
  
  tor_document_path?: string;
  tor_document_name?: string;
  tor_document_type?: string;
  tor_document_size?: number;
  has_tor_document?: boolean;
  tor_download_url?: string;
  formatted_tor_file_size?: string;
  
  created_at: string;
  updated_at: string;
}

export const tendersApi = {
  /**
   * Get all open tenders with pagination
   */
  getAll: (page = 1, perPage = 12) =>
    apiRequest<PaginatedResponse<Tender>>(`/tenders?page=${page}&per_page=${perPage}`),
  
  /**
   * Get a single tender by ID
   */
  getById: (id: string | number) =>
    apiRequest<Tender>(`/tenders/${id}`),
};

// ============================================================================
// PRINCIPAL API
// ============================================================================

export interface Principal {
  id: number;
  name: string;
  title: string;
  photo_url: string | null;
  bio: string;
  message: string;
  updated_at: string;
}

export const principalApi = {
  /**
   * Get the principal's profile
   */
  get: () =>
    apiRequest<{ data: Principal }>(`/principal`),
};

// ============================================================================
// MEDIA GALLERY API
// ============================================================================

export interface Gallery {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  cover_url: string | null;
  image_count: number;
  event_date: string | null;
  updated_at: string;
}

export interface GalleryDetail extends Gallery {
  images: string[];
}

export interface Video {
  id: number;
  title: string;
  description: string | null;
  youtube_url: string;
  youtube_id: string | null;
  embed_url: string | null;
  thumbnail_url: string | null;
  duration: string | null;
  recorded_at: string | null;
}

export const galleryApi = {
  /**
   * Get published photo galleries (without the full image list)
   */
  getAll: (page = 1, perPage = 12) =>
    apiRequest<PaginatedResponse<Gallery>>(`/galleries?page=${page}&per_page=${perPage}`),

  /**
   * Get a single published gallery with all image URLs
   */
  getBySlug: (slug: string) =>
    apiRequest<{ data: GalleryDetail }>(`/galleries/${encodeURIComponent(slug)}`),
};

export const videoApi = {
  /**
   * Get published videos
   */
  getAll: (page = 1, perPage = 12) =>
    apiRequest<PaginatedResponse<Video>>(`/videos?page=${page}&per_page=${perPage}`),
};

// ============================================================================
// RESEARCH API
// ============================================================================

export interface Research {
  id: number;
  title: string;
  authors?: string;
  abstract?: string;
  content: string;
  category?: string;
  published_date?: string;
  document_url?: string;
  status: 'published' | 'draft';
  created_at: string;
  updated_at: string;
}

export const researchApi = {
  /**
   * Get all published research with pagination
   */
  getAll: (page = 1, perPage = 12) =>
    apiRequest<PaginatedResponse<Research>>(`/research?page=${page}&per_page=${perPage}`),
  
  /**
   * Get a single research item by ID
   */
  getById: (id: string | number) =>
    apiRequest<Research>(`/research/${id}`),
};

// ============================================================================
// MEDIA API
// ============================================================================

export interface Media {
  id: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  url: string;
  thumbnail_url?: string;
  created_at: string;
}

export const mediaApi = {
  /**
   * Get all media files with pagination
   */
  getAll: (page = 1, perPage = 20) =>
    apiRequest<PaginatedResponse<Media>>(`/media?page=${page}&per_page=${perPage}`),
  
  /**
   * Get media by type (image, document, video)
   */
  getByType: (type: string, page = 1, perPage = 20) =>
    apiRequest<PaginatedResponse<Media>>(`/media?type=${type}&page=${page}&per_page=${perPage}`),
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Get full URL for media files
 */
export function getMediaUrl(path?: string): string {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:8000';
  return `${baseUrl}/storage/${path}`;
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
