export type Role = 'owner' | 'teacher' | 'student' | 'parent';

export interface Institute {
    id: string;
    name: string;
    slug: string;
    logo_url?: string;
    address?: string;
    phone?: string;
    email?: string;
    academic_year?: string;
    settings: Record<string, any>;
    subscription_tier: 'free' | 'starter' | 'growth' | 'enterprise';
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface User {
    id: string;
    email: string;
    full_name: string;
    phone?: string;
    avatar_url?: string;
    role: Role;
    institute_id: string;
    is_active: boolean;
    last_login?: string;
    created_at: string;
    updated_at: string;
}

export interface Teacher extends User {
    employee_id?: string;
    qualification?: string;
    subjects: string[];
    joining_date?: string;
    specialization?: string;
}

export interface Student extends User {
    admission_number: string;
    roll_number?: string;
    date_of_birth?: string;
    gender?: string;
    address?: string;
    joining_date?: string;
    current_batch_id?: string;
    parent_id?: string;
}

export interface Parent extends User {
    occupation?: string;
    address?: string;
}

export interface Batch {
    id: string;
    institute_id: string;
    name: string;
    class_level?: string;
    subject?: string;
    description?: string;
    capacity?: number;
    academic_year?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface Attendance {
    id: string;
    batch_id: string;
    student_id: string;
    date: string;
    status: 'present' | 'absent' | 'late';
    marked_by: string;
    remarks?: string;
    created_at: string;
    updated_at: string;
}

export interface Homework {
    id: string;
    batch_id: string;
    teacher_id: string;
    title: string;
    description?: string;
    due_date?: string;
    priority: 'low' | 'medium' | 'high';
    status: 'active' | 'completed' | 'archived';
    created_at: string;
    updated_at: string;
}

export interface Notice {
    id: string;
    institute_id: string;
    created_by: string;
    title: string;
    content?: string;
    audience: string[];
    priority: 'low' | 'normal' | 'high' | 'urgent';
    is_pinned: boolean;
    expires_at?: string;
    attachment_url?: string;
    created_at: string;
    updated_at: string;
}

export interface Fee {
    id: string;
    student_id: string;
    fee_structure_id?: string;
    batch_id?: string;
    amount: number;
    due_date?: string;
    status: 'pending' | 'paid' | 'overdue' | 'cancelled';
    description?: string;
    created_at: string;
    updated_at: string;
}

export interface FeePayment {
    id: string;
    fee_id: string;
    amount: number;
    payment_date: string;
    payment_method?: string;
    transaction_id?: string;
    receipt_number?: string;
    received_by: string;
    notes?: string;
    created_at: string;
    updated_at: string;
}
