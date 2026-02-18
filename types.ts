export enum Page {
  DASHBOARD = 'DASHBOARD',
  RESIDENTS = 'RESIDENTS',
  FINANCE = 'FINANCE',
  LETTERS = 'LETTERS',
  COMPLAINTS = 'COMPLAINTS',
  ASSISTANT = 'ASSISTANT'
}

export enum Gender {
  MALE = 'Laki-laki',
  FEMALE = 'Perempuan'
}

export interface Resident {
  id: string;
  nik: string;
  name: string;
  birthDate: string;
  gender: Gender;
  address: string;
  occupation: string;
  phone?: string;
}

export enum TransactionType {
  INCOME = 'Pemasukan',
  EXPENSE = 'Pengeluaran'
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
}

export interface LetterRequest {
  id: string;
  residentId: string;
  residentName: string;
  type: string;
  date: string;
  status: 'Pending' | 'Selesai';
  content?: string;
}

export interface Complaint {
  id: string;
  date: string;
  residentName: string; // Bisa anonim atau nama warga
  category: 'Fasilitas' | 'Keamanan' | 'Kebersihan' | 'Sosial' | 'Lainnya';
  description: string;
  status: 'Diterima' | 'Diproses' | 'Selesai';
  priority: 'Rendah' | 'Sedang' | 'Tinggi';
}

export interface DashboardStats {
  totalResidents: number;
  totalFamilies: number;
  cashBalance: number;
  pendingLetters: number;
}
