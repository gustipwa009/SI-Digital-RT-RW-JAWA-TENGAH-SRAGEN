import { useState, useEffect } from 'react';
import { Resident, Transaction, LetterRequest, Complaint, Gender, TransactionType } from '../types';

// Mock Initial Data
const INITIAL_RESIDENTS: Resident[] = [
  { id: '1', nik: '3301010101900001', name: 'Budi Santoso', birthDate: '1990-01-01', gender: Gender.MALE, address: 'RT 01 RW 01 No. 5', occupation: 'Petani' },
  { id: '2', nik: '3301010202950002', name: 'Siti Aminah', birthDate: '1995-05-20', gender: Gender.FEMALE, address: 'RT 01 RW 01 No. 5', occupation: 'Guru' },
  { id: '3', nik: '3301010303850003', name: 'Slamet Raharjo', birthDate: '1985-12-12', gender: Gender.MALE, address: 'RT 02 RW 01 No. 8', occupation: 'Wiraswasta' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2024-05-01', description: 'Iuran Warga Bulan Mei', amount: 1500000, type: TransactionType.INCOME, category: 'Iuran' },
  { id: '2', date: '2024-05-05', description: 'Pembelian Alat Kebersihan', amount: 250000, type: TransactionType.EXPENSE, category: 'Perlengkapan' },
  { id: '3', date: '2024-05-10', description: 'Sumbangan Donatur', amount: 500000, type: TransactionType.INCOME, category: 'Sumbangan' },
];

const INITIAL_LETTERS: LetterRequest[] = [
  { id: '1', residentId: '1', residentName: 'Budi Santoso', type: 'Surat Pengantar SKCK', date: '2024-05-15', status: 'Pending' },
  { id: '2', residentId: '2', residentName: 'Siti Aminah', type: 'Surat Keterangan Domisili', date: '2024-05-14', status: 'Selesai' },
];

const INITIAL_COMPLAINTS: Complaint[] = [
  { id: '1', date: '2024-05-18', residentName: 'Slamet Raharjo', category: 'Keamanan', description: 'Lampu pos ronda mati, mohon diganti.', status: 'Diterima', priority: 'Sedang' },
  { id: '2', date: '2024-05-19', residentName: 'Anonim', category: 'Kebersihan', description: 'Selokan di gang 2 mampet menyebabkan bau.', status: 'Diproses', priority: 'Tinggi' },
];

export const useData = () => {
  const [residents, setResidents] = useState<Resident[]>(() => {
    const saved = localStorage.getItem('sipendopo_residents');
    return saved ? JSON.parse(saved) : INITIAL_RESIDENTS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('sipendopo_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [letters, setLetters] = useState<LetterRequest[]>(() => {
    const saved = localStorage.getItem('sipendopo_letters');
    return saved ? JSON.parse(saved) : INITIAL_LETTERS;
  });

  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem('sipendopo_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  useEffect(() => {
    localStorage.setItem('sipendopo_residents', JSON.stringify(residents));
  }, [residents]);

  useEffect(() => {
    localStorage.setItem('sipendopo_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('sipendopo_letters', JSON.stringify(letters));
  }, [letters]);

  useEffect(() => {
    localStorage.setItem('sipendopo_complaints', JSON.stringify(complaints));
  }, [complaints]);

  const addResident = (resident: Omit<Resident, 'id'>) => {
    const newResident = { ...resident, id: Date.now().toString() };
    setResidents(prev => [...prev, newResident]);
  };

  const deleteResident = (id: string) => {
    setResidents(prev => prev.filter(r => r.id !== id));
  };

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: Date.now().toString() };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const addLetter = (letter: Omit<LetterRequest, 'id' | 'status'>) => {
    const newLetter: LetterRequest = { ...letter, id: Date.now().toString(), status: 'Pending' };
    setLetters(prev => [newLetter, ...prev]);
  };

  const updateLetterStatus = (id: string, status: 'Pending' | 'Selesai') => {
    setLetters(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const addComplaint = (complaint: Omit<Complaint, 'id' | 'status'>) => {
    const newComplaint: Complaint = { ...complaint, id: Date.now().toString(), status: 'Diterima' };
    setComplaints(prev => [newComplaint, ...prev]);
  };

  const updateComplaintStatus = (id: string, status: 'Diterima' | 'Diproses' | 'Selesai') => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  };

  return {
    residents, addResident, deleteResident,
    transactions, addTransaction,
    letters, addLetter, updateLetterStatus,
    complaints, addComplaint, updateComplaintStatus
  };
};
