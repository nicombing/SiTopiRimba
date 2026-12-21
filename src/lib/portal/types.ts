export type ServiceType = "1A" | "1B";
export type StepStatus = "pending" | "in_progress" | "done";
export type ProjectStatus = "active" | "completed" | "cancelled";
export type InvoiceStatus = "unpaid" | "paid" | "void";

export interface Project {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  plot_name: string;
  location: string;
  altitude_masl: number | null;
  area_ha: number | null;
  service_type: ServiceType;
  status: ProjectStatus;
  start_date: string | null;
  end_date: string | null;
  next_visit_date: string | null;
  field_lead: string | null;
  created_at: string;
}

export interface ProjectStep {
  id: string;
  project_id: string;
  position: number;
  title: string;
  description: string | null;
  status: StepStatus;
  completed_at: string | null;
  updated_at: string;
}

export interface ProjectUpdate {
  id: string;
  project_id: string;
  step_id: string | null;
  body: string;
  photo_paths: string[];
  created_at: string;
}

export interface Invoice {
  id: string;
  project_id: string;
  number: string;
  description: string;
  amount_idr: number;
  due_date: string | null;
  status: InvoiceStatus;
  paid_at: string | null;
  created_at: string;
}

export interface ProjectSummary extends Project {
  steps_total: number;
  steps_done: number;
}

export interface UpdateWithPhotos extends ProjectUpdate {
  photo_urls: string[];
}

export interface ProjectDetail {
  project: Project;
  steps: ProjectStep[];
  updates: UpdateWithPhotos[];
  invoices: Invoice[];
}
