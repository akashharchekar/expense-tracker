import { Coffee, ShoppingBag, Car, Zap, Film, Activity, Home, AlertCircle, Smartphone, Banknote, Landmark, ArrowRightLeft } from 'lucide-react';

export const CATEGORIES = [
    { id: 'food', name: 'FOOD', icon: Coffee, color: '#F05D5E' },
    { id: 'shopping', name: 'SHOP', icon: ShoppingBag, color: '#0CAADC' },
    { id: 'transport', name: 'RIDE', icon: Car, color: '#F2C94C' },
    { id: 'bills', name: 'BILL', icon: Zap, color: '#F2994A' },
    { id: 'entertainment', name: 'PLAY', icon: Film, color: '#9B51E0' },
    { id: 'health', name: 'LIFE', icon: Activity, color: '#27AE60' },
    { id: 'rent', name: 'STAY', icon: Home, color: '#56CCF2' },
    { id: 'other', name: 'MISC', icon: AlertCircle, color: '#828282' },
];

export const CURRENCIES = {
    INR: { locale: 'en-IN', symbol: '₹', name: 'INR' },
    USD: { locale: 'en-US', symbol: '$', name: 'USD' },
    EUR: { locale: 'de-DE', symbol: '€', name: 'EUR' },
    GBP: { locale: 'en-GB', symbol: '£', name: 'GBP' },
};

export const PAYMENT_MODES = [
    { id: 'gpay', name: 'GPay', icon: Smartphone },
    { id: 'cash', name: 'Cash', icon: Banknote },
    { id: 'bank', name: 'Bank', icon: Landmark },
    { id: 'other', name: 'Other', icon: ArrowRightLeft },
];

export const formatCurrency = (amount, currency = 'INR') => {
    if (!amount && amount !== 0) return '0';
    const symbol = CURRENCIES[currency]?.symbol || '₹';
    return `${symbol} ${parseFloat(amount).toLocaleString('en-IN')}`;
};

export const formatAmount = (val) => {
    if (!val) return '';
    const num = val.toString().replace(/[^0-9.]/g, '');
    if (!num) return '';
    const parts = num.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join('.');
};

export const numberToWords = (num) => {
    if (!num) return '';
    const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    const n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
    if (!n) return '';

    let str = '';
    str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'Crore ' : '';
    str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'Lakh ' : '';
    str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'Thousand ' : '';
    str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'Hundred ' : '';
    str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + 'Only' : '';
    
    return str;
};
