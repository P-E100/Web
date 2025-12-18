
import { User, UserStatus, Payment, Ticket, UserRole, Referral, SystemLog, Region } from './types';
import { PLANS } from './constants';

const INITIAL_USERS: User[] = [
  {
    id: 1,
    name: "System Admin",
    username: "admin",
    email: "admin@ynetsurf.com",
    phoneNumber: "+254700000000",
    role: "super_admin",
    status: UserStatus.ACTIVE,
    region: 'kenya',
    registrationDate: "2023-01-01",
    nextRenewalDate: "2099-12-31",
  },
  {
    id: 2,
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
    phoneNumber: "+254712345678",
    role: "client",
    status: UserStatus.ACTIVE,
    region: 'kenya',
    planId: 3,
    ipAddress: "192.168.1.50",
    registrationDate: "2024-01-15",
    nextRenewalDate: "2024-11-15",
    referralCode: "YNET-JOHN-2024"
  },
  {
    id: 3,
    name: "Mary Smith",
    username: "marysmith",
    email: "mary@example.com",
    phoneNumber: "+254787654321",
    role: "client",
    status: UserStatus.SUSPENDED,
    region: 'kenya',
    planId: 1,
    ipAddress: "192.168.1.51",
    registrationDate: "2023-11-20",
    nextRenewalDate: "2024-10-20",
    referralCode: "YNET-MARY-2024"
  },
  {
    id: 4,
    name: "Grace Period User",
    username: "graceuser",
    email: "grace@example.rw",
    phoneNumber: "+250780123456",
    role: "client",
    status: UserStatus.EXPIRED,
    region: 'rwanda',
    planId: 2,
    ipAddress: "10.10.1.44",
    registrationDate: "2024-02-01",
    nextRenewalDate: "2024-05-01",
    referralCode: "YNET-GRACE-2024"
  },
  {
    id: 5,
    name: "Testing User",
    username: "test",
    email: "test@example.com",
    phoneNumber: "0000",
    role: "client",
    status: UserStatus.EXPIRED,
    region: 'kenya',
    planId: 2,
    ipAddress: "127.0.0.1",
    registrationDate: "2024-01-01",
    nextRenewalDate: "2024-01-01",
  }
];

const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 1,
    clientId: 2,
    amount: 3500,
    mpesaCode: "QWERTY12345",
    phoneNumber: "+254712345678",
    date: "2024-10-15",
    planId: 3,
    status: "completed",
  }
];

const INITIAL_TICKETS: Ticket[] = [
  {
    id: 101,
    clientId: 2,
    subject: "Slightly slow connection",
    message: "I am experiencing buffering on Netflix today.",
    status: "open",
    priority: "medium",
    createdAt: "2024-10-25",
    replies: []
  }
];

export class AppStore {
  private users: User[] = [...INITIAL_USERS];
  private payments: Payment[] = [...INITIAL_PAYMENTS];
  private tickets: Ticket[] = [...INITIAL_TICKETS];
  private referrals: Referral[] = [];
  private logs: SystemLog[] = [];

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    const savedUsers = localStorage.getItem('ynet_users');
    const savedPayments = localStorage.getItem('ynet_payments');
    const savedTickets = localStorage.getItem('ynet_tickets');
    const savedReferrals = localStorage.getItem('ynet_referrals');
    const savedLogs = localStorage.getItem('ynet_logs');

    if (savedUsers) this.users = JSON.parse(savedUsers);
    if (savedPayments) this.payments = JSON.parse(savedPayments);
    if (savedTickets) this.tickets = JSON.parse(savedTickets);
    if (savedReferrals) this.referrals = JSON.parse(savedReferrals);
    if (savedLogs) this.logs = JSON.parse(savedLogs);
  }

  private saveToStorage() {
    localStorage.setItem('ynet_users', JSON.stringify(this.users));
    localStorage.setItem('ynet_payments', JSON.stringify(this.payments));
    localStorage.setItem('ynet_tickets', JSON.stringify(this.tickets));
    localStorage.setItem('ynet_referrals', JSON.stringify(this.referrals));
    localStorage.setItem('ynet_logs', JSON.stringify(this.logs));
  }

  getUsers() { return this.users; }
  getClients() { return this.users.filter(u => u.role === 'client'); }
  getPayments() { return this.payments; }
  getTickets() { return this.tickets; }
  getReferrals() { return this.referrals; }
  getLogs() { return this.logs; }
  
  getUserById(id: number) { return this.users.find(u => u.id === id); }
  
  updateUserStatus(id: number, status: UserStatus) {
    this.users = this.users.map(u => u.id === id ? { ...u, status } : u);
    this.saveToStorage();
    return this.users.find(u => u.id === id);
  }

  addTicket(ticket: Omit<Ticket, 'id' | 'createdAt' | 'replies'>) {
    const newTicket: Ticket = {
      ...ticket,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      replies: []
    };
    this.tickets.push(newTicket);
    this.saveToStorage();
    return newTicket;
  }

  resolveTicket(id: number) {
    this.tickets = this.tickets.map(t => t.id === id ? { ...t, status: 'closed' } : t);
    this.saveToStorage();
  }

  addPayment(payment: Omit<Payment, 'id'>) {
    const newPayment = { ...payment, id: Date.now() };
    this.payments.push(newPayment);
    
    const user = this.users.find(u => u.id === payment.clientId);
    if (user) {
      user.status = UserStatus.ACTIVE;
      const currentRenewal = new Date();
      currentRenewal.setDate(currentRenewal.getDate() + 30);
      user.nextRenewalDate = currentRenewal.toISOString().split('T')[0];
      
      this.addLog('sms', user.phoneNumber, 'Payment Confirmed', `Your payment of ${user.region === 'kenya' ? 'KES' : 'RWF'} ${payment.amount} has been received. Your internet is active.`);
    }
    
    this.saveToStorage();
  }

  addLog(type: 'sms' | 'email', recipient: string, subject: string, body: string) {
    const newLog: SystemLog = {
      id: Date.now(),
      type,
      recipient,
      subject,
      timestamp: new Date().toLocaleString(),
      status: 'sent'
    };
    this.logs.unshift(newLog);
    this.saveToStorage();
  }

  addClient(client: Partial<User>) {
    const newUser: User = {
      id: Date.now(),
      name: client.name || "New Client",
      username: client.username || "",
      email: client.email || "",
      phoneNumber: client.phoneNumber || "",
      role: 'client',
      status: UserStatus.ACTIVE,
      region: client.region || 'kenya',
      planId: client.planId || 1,
      registrationDate: new Date().toISOString().split('T')[0],
      nextRenewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      referralCode: `YNET-${(client.name || "user").toUpperCase().slice(0, 4)}-${Math.floor(Math.random() * 1000)}`,
      ...client
    };
    this.users.push(newUser);
    this.addLog('sms', newUser.phoneNumber, 'Welcome to YNet', 'Welcome! Your account is active. Use your phone number to login to the portal.');
    this.saveToStorage();
    return newUser;
  }
}

export const store = new AppStore();
