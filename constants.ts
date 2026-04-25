
import { InvestmentProduct } from './types';

export const INVESTMENT_PRODUCTS: InvestmentProduct[] = [
  {
    id: 'goldkinen-savings',
    name: 'Digital Gold',
    partner: 'GoldKinen',
    type: 'Gold',
    yield: 12.5,
    minInvest: 500,
    durationMonths: 12,
    riskLevel: 'Medium',
    description: 'Buy 24K Hallmark Gold digitally starting from 500 BDT.',
    tags: ['Inflation Hedge', 'Liquid', 'Shariah Compliant'],
    benefits: ['Inflation protection', 'Instant liquidation', 'Start small (500৳)']
  },
  {
    id: 'idlc-growth-fund',
    name: 'Balanced Growth Fund',
    partner: 'IDLC Asset Mgmt',
    type: 'Mutual Fund',
    yield: 14.5,
    minInvest: 5000,
    durationMonths: 36,
    riskLevel: 'Medium',
    description: 'Professionally managed basket of top-performing stocks and bonds.',
    tags: ['Professional Mgmt', 'Tax Rebate', 'Diversified'],
    benefits: ['Tax rebate eligible', 'Professional mgmt', 'Dividends']
  },
  {
    id: 'shanta-income-fund',
    name: '1st Income Unit Fund',
    partner: 'Shanta Asset Mgmt',
    type: 'Mutual Fund',
    yield: 13.8,
    minInvest: 3000,
    durationMonths: 24,
    riskLevel: 'Medium',
    description: 'Focuses on generating steady income with capital appreciation.',
    tags: ['Income Gen', 'High Dividend', 'Stable'],
    benefits: ['Consistent dividends', 'Low volatility', 'Expert managed']
  },
  {
    id: 'icb-amcl-unit',
    name: 'ICB AMCL Unit Fund',
    partner: 'ICB',
    type: 'Mutual Fund',
    yield: 11.5,
    minInvest: 2000,
    durationMonths: 36,
    riskLevel: 'Low',
    description: 'One of the most trusted government-backed mutual funds in BD.',
    tags: ['Govt Backed', 'Long Term', 'Safe'],
    benefits: ['Highest security', 'Historic track record', 'Tax benefits']
  },
  {
    id: 'ifarmer-cattle-1',
    name: 'Cattle Partnership',
    partner: 'iFarmer',
    type: 'Agriculture',
    yield: 15.0,
    minInvest: 15000,
    durationMonths: 6,
    riskLevel: 'Medium',
    description: 'Managed cattle farming with high returns.',
    tags: ['High returns', 'Managed', '6-month'],
    benefits: ['High short-term yield', 'Impact investment', 'Insured']
  },
  {
    id: 'ifarmer-crops-1',
    name: 'Crop Investment',
    partner: 'iFarmer',
    type: 'Agriculture',
    yield: 14.0,
    minInvest: 10000,
    durationMonths: 4,
    riskLevel: 'Medium',
    description: 'Seasonal crop investments with expert management.',
    tags: ['Seasonal', 'Expertise', 'Insured'],
    benefits: ['Quick turnover', 'Farmer support', 'Asset backed']
  },
  {
    id: 'jomee-land-1',
    name: 'Fractional Land',
    partner: 'Jomee Jomaa',
    type: 'Land',
    yield: 18.0,
    minInvest: 50000,
    durationMonths: 60,
    riskLevel: 'High',
    description: 'Own land in prime locations with legal ownership.',
    tags: ['Real estate', 'Legal ownership', 'Appreciation'],
    benefits: ['High appreciation', 'Land ownership', 'Long-term wealth']
  },
  {
    id: 'ucb-islamic-dps',
    name: 'Islamic DPS',
    partner: 'UCB Islamic Banking',
    type: 'Islamic',
    yield: 9.5,
    minInvest: 1000,
    durationMonths: 12,
    riskLevel: 'Low',
    description: 'Shariah-compliant deposit pension scheme.',
    tags: ['Halal investment', 'Fixed returns', 'Secure'],
    benefits: ['Shariah compliant', 'Risk free', 'Monthly savings']
  },
  {
    id: 'sanchay-patra',
    name: 'Sanchay Patra',
    partner: 'Bangladesh Bank',
    type: 'Govt',
    yield: 9.0,
    minInvest: 100000,
    durationMonths: 60,
    riskLevel: 'Low',
    description: 'Government savings certificates with zero risk.',
    tags: ['Zero risk', 'Govt backed', '5-year'],
    benefits: ['Sovereign guarantee', 'Quarterly profit', 'Tax benefits']
  },
  {
    id: 'brac-fd',
    name: 'Fixed Deposit',
    partner: 'BRAC Bank',
    type: 'FD',
    yield: 8.0,
    minInvest: 50000,
    durationMonths: 12,
    riskLevel: 'Low',
    description: 'Guaranteed returns, govt insured.',
    tags: ['Govt. insured', 'Fixed returns', 'Auto-renewal'],
    benefits: ['Guaranteed return', 'Loan facility', 'Flexible tenure']
  }
];

export const ONBOARDING_QUESTIONS = [
  {
    id: 'income',
    question: 'Monthly Net Income?',
    options: ['< 30k BDT', '30k - 80k BDT', '80k - 200k BDT', '200k+ BDT']
  },
  {
    id: 'horizon',
    question: 'Investment Horizon?',
    options: ['Short (< 1 Year)', 'Medium (1-3 Years)', 'Long (5+ Years)']
  },
  {
    id: 'risk',
    question: 'Reaction to 10% Market Drop?',
    options: ['Panic Sell', 'Wait it out', 'Buy More (Aggressive)']
  },
  {
    id: 'liquidity',
    question: 'Liquidity Needs?',
    options: ['I need monthly payouts', 'I can lock funds for years', 'I need flexible withdrawal']
  }
];
