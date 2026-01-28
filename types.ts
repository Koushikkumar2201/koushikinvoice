
export enum QuotationStatus {
  DRAFT = 'Draft',
  SENT = 'Sent',
  APPROVED = 'Approved'
}

export enum InvoiceStatus {
  UNPAID = 'Unpaid',
  PARTIAL = 'Partial',
  PAID = 'Paid'
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  website?: string;
  extraInfo?: string;
  tags?: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  tax: number;
  soldCount?: number;
  createdAt: string;
}

export interface LineItem {
  id: string;
  productId: string;
  name: string;
  quantity: number;
  price: number;
  tax: number;
  total: number;
}

export interface Quotation {
  id: string;
  clientId: string;
  clientName: string;
  date: string;
  status: QuotationStatus;
  items: LineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
  notes?: string;
  terms?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  quotationId?: string;
  clientId: string;
  clientName: string;
  date: string;
  status: InvoiceStatus;
  items: LineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
  paidAmount: number;
  notes?: string;
  terms?: string;
}

export interface CompanySettings {
  logo?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  extraBusinessInfo?: string;
  gstin?: string;
  defaultPaymentTerms: number;
  defaultNotes: string;
  defaultTerms: string;
  language: 'English' | 'Telugu' | 'Hindi';
  fiscalYearStart: string;
  fiscalYearEnd: string;
  predefinedItems: string;
  defaultGstRate: number;
  enableOnlinePayments: boolean;
  merchantId?: string;
  paymentSecret?: string;
  
  // Interface & Extras
  theme: 'light' | 'dark' | 'system';
  sidebarPosition: 'Left' | 'Right';
  enableAiAssistant: boolean;
  
  // Licensing
  licenseKey: string;
  subscriptionTier: 'Free' | 'Pro' | 'Enterprise';
  
  // Quote Settings
  quotePrefix: string;
  quoteSuffix: string;
  quoteAutoIncrement: boolean;
  quoteNextNumber: string;
  quoteValidForDays: number;
  quoteHideAdjustField: boolean;
  quoteFooter: string;
  quoteTemplate: string;
  quoteCustomCss: string;
  
  // Invoice Settings
  invoicePrefix: string;
  invoiceSuffix: string;
  invoiceAutoIncrement: boolean;
  invoiceNextNumber: string;
  invoiceDueDateDays: number;
  invoiceHideAdjustField: boolean;
  invoiceTerms: string;
  invoiceFooter: string;
  invoiceTemplate: string;
  invoiceCustomCss: string;

  // Currency & Formats
  currencySymbol: string;
  currencyPosition: 'Left' | 'Right';
  thousandSeparator: string;
  decimalSeparator: string;
  numberOfDecimals: number;

  // Email Settings
  emailSettingsAddress: string;
  emailSettingsName: string;
  emailSettingsBcc: boolean;
  emailQuoteSubject: string;
  emailQuoteContent: string;
  emailQuoteButtonText: string;
  emailInvoiceSubject: string;
  emailInvoiceContent: string;
  emailInvoiceButtonText: string;
  emailPaymentReceivedSubject: string;
  emailPaymentReceivedContent: string;
  emailReminderDays: string[];
  emailReminderSubject: string;
  emailReminderContent: string;
  emailGlobalFooter: string;

  // Translation Settings
  labelQuote: string;
  labelQuotePlural: string;
  labelInvoice: string;
  labelInvoicePlural: string;
  labelQty: string;
  labelService: string;
  labelPrice: string;
  labelAdjust: string;
  labelSubtotal: string;
  labelDiscount: string;
  labelTotal: string;
  labelTotalDue: string;

  // PDF Settings
  pdfPaperSize: 'A4' | 'Letter' | 'Legal';
  pdfOrientation: 'Portrait' | 'Landscape';
  pdfShowHeader: boolean;
  pdfShowFooter: boolean;
  pdfAccentColor: string;
}

export interface User {
  username: string;
  email: string;
  role: UserRole;
}

export type Language = 'English' | 'Telugu' | 'Hindi';

export interface Translation {
  dashboard: string;
  clients: string;
  products: string;
  quotations: string;
  invoices: string;
  settings: string;
  logout: string;
  totalQuatations: string;
  totalInvoices: string;
  totalRevenue: string;
  pendingAmount: string;
  newQuotation: string;
  addClient: string;
  addProduct: string;
  save: string;
  cancel: string;
  edit: string;
  delete: string;
  view: string;
  convertToInvoice: string;
  status: string;
  amount: string;
}
