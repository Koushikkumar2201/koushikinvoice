
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Client, Product, Quotation, Invoice, CompanySettings, User, QuotationStatus, InvoiceStatus, LineItem } from './types.ts';
import { generateId } from './utils.ts';

const STORAGE_KEY = 'ultrakey_hub_data';

interface StoreContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  quotations: Quotation[];
  setQuotations: React.Dispatch<React.SetStateAction<Quotation[]>>;
  invoices: Invoice[];
  setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
  settings: CompanySettings;
  setSettings: React.Dispatch<React.SetStateAction<CompanySettings>>;
  isFirstLogin: boolean;
  setIsFirstLogin: React.Dispatch<React.SetStateAction<boolean>>;
  addDemoData: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ultrakey_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [settings, setSettings] = useState<CompanySettings>({
    name: 'Ultrakey IT Solutions Private Limited',
    email: 'support@ultrakeyit.com',
    phone: '+91 9876543210',
    address: 'Flat No. 204, 2nd Floor, Cyber Residency,\nIndra Nagar, Gachibowli,\nHyderabad, Telangana, India-500032',
    website: 'https://ultrakeyit.com',
    extraBusinessInfo: '<b>GST No:</b> 36AADCUS062A1ZO',
    gstin: '36AADCUS062A1ZO',
    defaultPaymentTerms: 30,
    defaultNotes: 'Thank you for your business! We appreciate your trust in our services.',
    defaultTerms: 'This is a fixed price quote. If accepted, we require a deposit upfront.',
    language: 'English',
    fiscalYearStart: '01 Apr',
    fiscalYearEnd: '31 Mar',
    predefinedItems: '1 | Domain Registration Charges | 1600 | Per Year\n1 | Hosting Plan | 2500 | 1 Year\n1 | SSL Certificate | 1200 | 1 Year',
    defaultGstRate: 18,
    enableOnlinePayments: true,
    merchantId: 'UK-M-9901',
    paymentSecret: '********',
    logo: 'https://ultrakeyit.com/wp-content/uploads/2024/05/Ultrakey-Logo.png',
    
    // Interface & Extras
    theme: 'light',
    sidebarPosition: 'Left',
    enableAiAssistant: false,
    
    // Licensing
    licenseKey: '',
    subscriptionTier: 'Free',

    // Quotes
    quotePrefix: 'AKEYQ-',
    quoteSuffix: '',
    quoteAutoIncrement: true,
    quoteNextNumber: '52',
    quoteValidForDays: 15,
    quoteHideAdjustField: false,
    quoteFooter: 'Thanks for choosing Ultrakey IT Solutions',
    quoteTemplate: 'Template 1',
    quoteCustomCss: '',

    // Invoices
    invoicePrefix: 'AKEYI-',
    invoiceSuffix: '',
    invoiceAutoIncrement: true,
    invoiceNextNumber: '126',
    invoiceDueDateDays: 14,
    invoiceHideAdjustField: false,
    invoiceTerms: 'Payment is due within 14 days.',
    invoiceFooter: 'Thanks for choosing Ultrakey IT Solutions',
    invoiceTemplate: 'Template 1',
    invoiceCustomCss: '',

    // Formats
    currencySymbol: '₹',
    currencyPosition: 'Left',
    thousandSeparator: ',',
    decimalSeparator: '.',
    numberOfDecimals: 0,

    // Emails
    emailSettingsAddress: 'support@ultrakeyit.com',
    emailSettingsName: 'Ultrakey IT Solutions',
    emailSettingsBcc: true,
    emailQuoteSubject: 'New quote %number% available',
    emailQuoteContent: 'Hi %client_first_name%,\n\nYou have a new quote available ( %number% ) which can be viewed at %link%.',
    emailQuoteButtonText: 'View quote online',
    emailInvoiceSubject: 'New invoice %number% available',
    emailInvoiceContent: 'Hi %client_first_name%,\n\nYou have a new invoice available ( %number% ) which can be viewed at %link%.',
    emailInvoiceButtonText: 'View invoice online',
    emailPaymentReceivedSubject: 'Payment Received for %number%',
    emailPaymentReceivedContent: 'Hi %client_first_name%,\n\nThanks for your payment.',
    emailReminderDays: ['-1', '0', '7'],
    emailReminderSubject: 'Friendly Reminder: Invoice %number%',
    emailReminderContent: 'Hi %client_first_name%,\n\nYour invoice %number% is due.',
    emailGlobalFooter: '© Ultrakey IT Solutions. All rights reserved.',

    // Translations
    labelQuote: 'Quote',
    labelQuotePlural: 'Quotes',
    labelInvoice: 'Invoice',
    labelInvoicePlural: 'Invoices',
    labelQty: 'Hrs/Qty',
    labelService: 'Service',
    labelPrice: 'Rate/Price',
    labelAdjust: 'Adjust',
    labelSubtotal: 'Sub Total',
    labelDiscount: 'Discount',
    labelTotal: 'Total',
    labelTotalDue: 'Total Due',

    // PDF
    pdfPaperSize: 'A4',
    pdfOrientation: 'Portrait',
    pdfShowHeader: true,
    pdfShowFooter: true,
    pdfAccentColor: '#6366f1'
  });

  const [isFirstLogin, setIsFirstLogin] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return !saved;
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      if (data.clients) setClients(data.clients);
      if (data.products) setProducts(data.products);
      if (data.quotations) setQuotations(data.quotations);
      if (data.invoices) setInvoices(data.invoices);
      if (data.settings) setSettings(prev => ({ ...prev, ...data.settings }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      clients,
      products,
      quotations,
      invoices,
      settings
    }));
  }, [clients, products, quotations, invoices, settings]);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('ultrakey_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ultrakey_user');
  };

  const addDemoData = () => {
    const now = new Date();
    
    const demoClients: Client[] = [
      { id: 'c1', name: 'Global Tech Corp', email: 'billing@globaltech.com', phone: '+1 555-0199', address: 'San Francisco, CA', createdAt: now.toISOString(), tags: ['Enterprise', 'USA'] },
      { id: 'c2', name: 'Creative Studio', email: 'hello@creativestudio.io', phone: '+44 20 7946 0012', address: 'London, UK', createdAt: now.toISOString(), tags: ['Creative', 'Europe'] },
      { id: 'c3', name: 'Modern Retail Ltd', email: 'accounts@modernretail.in', phone: '+91 90000 11111', address: 'Mumbai, India', createdAt: now.toISOString(), tags: ['Retail', 'Domestic'] },
      { id: 'c4', name: 'Indus Valley Dev', email: 'info@indusvalley.com', phone: '+91 80000 22222', address: 'Bangalore, India', createdAt: now.toISOString(), tags: ['Tech', 'Domestic'] }
    ];

    const demoProducts: Product[] = [
      { id: 'p1', name: 'Cloud Infrastructure Management', description: 'Enterprise-grade AWS/GCP architecture setup and monitoring.', price: 85000, tax: 18, soldCount: 0, createdAt: now.toISOString() },
      { id: 'p2', name: 'Mobile App Maintenance', description: 'Monthly security patches, feature updates, and performance tuning.', price: 42000, tax: 12, soldCount: 0, createdAt: now.toISOString() },
      { id: 'p3', name: 'Security Audit & Compliance', description: 'Complete system penetration testing and compliance reporting.', price: 65000, tax: 18, soldCount: 0, createdAt: now.toISOString() },
      { id: 'p4', name: 'Custom API Integration', description: 'Developing and connecting custom REST/GraphQL endpoints.', price: 28000, tax: 18, soldCount: 0, createdAt: now.toISOString() }
    ];
    
    setClients(demoClients);
    setProducts(demoProducts);

    const createItems = (pIdxs: number[], forceQty?: number): LineItem[] => pIdxs.map(i => {
      const p = demoProducts[i];
      const qty = forceQty || (Math.floor(Math.random() * 2) + 1);
      const subtotal = p.price * qty;
      const taxTotal = subtotal * (p.tax / 100);
      return {
        id: generateId(),
        productId: p.id,
        name: p.name,
        quantity: qty,
        price: p.price,
        tax: p.tax,
        total: subtotal + taxTotal
      };
    });

    const demoInvoices: Invoice[] = [];
    const demoQuotations: Quotation[] = [];

    // Monthly tracking history for the last 6 months
    for (let i = 0; i < 6; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 15);
      const dateStr = date.toISOString().split('T')[0];
      
      // 3 Invoices per month
      for (let j = 0; j < 3; j++) {
        const client = demoClients[(i + j) % demoClients.length];
        const items = createItems([(i + j) % 4]);
        const subtotal = items.reduce((s, item) => s + (item.price * item.quantity), 0);
        const total = items.reduce((s, item) => s + item.total, 0);
        
        demoInvoices.push({
          id: generateId(),
          invoiceNumber: `AKEYI-${1000 + (i * 10) + j}`,
          clientId: client.id,
          clientName: client.name,
          date: dateStr,
          status: InvoiceStatus.PAID,
          items: items,
          subtotal: subtotal,
          taxAmount: total - subtotal,
          total: total,
          paidAmount: total,
          notes: `Monthly tracking data for ${items[0].name}`
        });
      }

      // 1 Quotation per month
      const qClient = demoClients[(i + 2) % demoClients.length];
      const qItems = createItems([(i + 3) % 4]);
      const qSubtotal = qItems.reduce((s, item) => s + (item.price * item.quantity), 0);
      const qTotal = qItems.reduce((s, item) => s + item.total, 0);

      demoQuotations.push({
        id: generateId(),
        clientId: qClient.id,
        clientName: qClient.name,
        date: dateStr,
        status: i === 0 ? QuotationStatus.SENT : QuotationStatus.APPROVED,
        items: qItems,
        subtotal: qSubtotal,
        taxAmount: qTotal - qSubtotal,
        total: qTotal,
        notes: `System generated monthly tracking quote.`
      });
    }

    setInvoices(demoInvoices);
    setQuotations(demoQuotations);
    setIsFirstLogin(false);
    
    // Trigger local storage save
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      clients: demoClients,
      products: demoProducts,
      quotations: demoQuotations,
      invoices: demoInvoices,
      settings
    }));
  };

  const value = {
    user, login, logout,
    clients, setClients,
    products, setProducts,
    quotations, setQuotations,
    invoices, setInvoices,
    settings, setSettings,
    isFirstLogin, setIsFirstLogin,
    addDemoData
  };

  return React.createElement(StoreContext.Provider, { value: value }, children);
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
