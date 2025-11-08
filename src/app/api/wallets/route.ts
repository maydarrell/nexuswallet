import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

// Global Nexus wallets database with multi-currency support
const nexusWallets = [
  {
    id: 'nexus-wallet-americas-001',
    userId: 'user-north-america-001',
    email: 'user@nexus.global',
    phone: '+12125551234',
    region: 'Americas',
    balance: {
      USD: 10000.00,
      MXN: 150000.00,
      CAD: 8000.00,
      BRL: 25000.00,
      ARS: 1500000.00,
      COP: 20000000.00,
      CLP: 5000000.00,
      PEN: 25000.00,
      EUR: 8500.00,
      JPY: 1200000.00
    },
    primaryCurrency: 'USD',
    isActive: true,
    tier: 'Premium',
    kycLevel: 'Level 2',
    createdAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  },
  {
    id: 'nexus-wallet-asia-001',
    userId: 'user-asia-001',
    email: 'user@nexus.global',
    phone: '+8613812345678',
    region: 'Asia-Pacific',
    balance: {
      CNY: 50000.00,
      JPY: 800000.00,
      KRW: 8000000.00,
      SGD: 8000.00,
      HKD: 45000.00,
      THB: 150000.00,
      MYR: 20000.00,
      IDR: 150000000.00,
      PHP: 300000.00,
      VND: 250000000.00,
      USD: 7000.00,
      EUR: 6000.00
    },
    primaryCurrency: 'CNY',
    isActive: true,
    tier: 'Premium',
    kycLevel: 'Level 2',
    createdAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  },
  {
    id: 'nexus-wallet-europe-001',
    userId: 'user-europe-001',
    email: 'user@nexus.global',
    phone: '+4420712345678',
    region: 'Europe',
    balance: {
      EUR: 12000.00,
      GBP: 10000.00,
      CHF: 9000.00,
      SEK: 100000.00,
      NOK: 90000.00,
      USD: 11000.00,
      CAD: 12000.00,
      AUD: 15000.00,
      JPY: 1400000.00,
      CNY: 70000.00
    },
    primaryCurrency: 'EUR',
    isActive: true,
    tier: 'Premium',
    kycLevel: 'Level 2',
    createdAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  },
  {
    id: 'nexus-wallet-africa-001',
    userId: 'user-africa-001',
    email: 'user@nexus.global',
    phone: '+27123456789',
    region: 'Africa-Middle East',
    balance: {
      ZAR: 150000.00,
      NGN: 2500000.00,
      KES: 800000.00,
      GHS: 70000.00,
      EGP: 200000.00,
      USD: 5000.00,
      EUR: 4200.00,
      GBP: 3500.00
    },
    primaryCurrency: 'ZAR',
    isActive: true,
    tier: 'Standard',
    kycLevel: 'Level 1',
    createdAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  },
  {
    id: 'nexus-wallet-oceania-001',
    userId: 'user-oceania-001',
    email: 'user@nexus.global',
    phone: '+61212345678',
    region: 'Oceania',
    balance: {
      AUD: 15000.00,
      NZD: 12000.00,
      USD: 9000.00,
      EUR: 7500.00,
      JPY: 1000000.00,
      CNY: 50000.00,
      SGD: 10000.00
    },
    primaryCurrency: 'AUD',
    isActive: true,
    tier: 'Premium',
    kycLevel: 'Level 2',
    createdAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  }
]

const nexusTransactions = [
  {
    id: 'nexus-txn-001',
    fromWallet: 'nexus-wallet-americas-001',
    toWallet: 'nexus-wallet-asia-001',
    amount: 1000.00,
    fromCurrency: 'USD',
    toCurrency: 'CNY',
    rate: 7.10,
    fee: 1.00,
    status: 'completed',
    description: 'Cross-border business payment',
    routing: {
      hops: ['Nexus Americas Hub', 'Interledger Router', 'Nexus Asia Hub'],
      latency: '2.1s',
      path: 'optimal'
    },
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString()
  },
  {
    id: 'nexus-txn-002',
    fromWallet: 'nexus-wallet-europe-001',
    toWallet: 'nexus-wallet-africa-001',
    amount: 500.00,
    fromCurrency: 'EUR',
    toCurrency: 'ZAR',
    rate: 20.51,
    fee: 0.50,
    status: 'pending',
    description: 'Remittance to family',
    routing: {
      hops: ['Nexus Europe Hub', 'Interledger Router', 'Nexus Africa Hub'],
      latency: '2.8s',
      path: 'optimal'
    },
    createdAt: new Date().toISOString()
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const walletId = searchParams.get('walletId')
  const userId = searchParams.get('userId')
  const region = searchParams.get('region')

  try {
    if (walletId) {
      const wallet = nexusWallets.find(w => w.id === walletId)
      if (!wallet) {
        return NextResponse.json({ error: 'Nexus wallet not found' }, { status: 404 })
      }
      return NextResponse.json({ wallet })
    }

    if (userId) {
      const wallet = nexusWallets.find(w => w.userId === userId)
      if (!wallet) {
        return NextResponse.json({ error: 'Nexus wallet not found for this user' }, { status: 404 })
      }
      return NextResponse.json({ wallet })
    }

    if (region) {
      const regionWallets = nexusWallets.filter(w => w.region.toLowerCase().includes(region.toLowerCase()))
      return NextResponse.json({ wallets: regionWallets })
    }

    return NextResponse.json({ 
      wallets: nexusWallets,
      totalWallets: nexusWallets.length,
      totalCurrencies: [...new Set(nexusWallets.flatMap(w => Object.keys(w.balance)))].length,
      regions: [...new Set(nexusWallets.map(w => w.region))]
    })
  } catch (error) {
    return NextResponse.json({ error: 'Nexus server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, email, phone, primaryCurrency, region } = body

    if (!userId || !email || !primaryCurrency || !region) {
      return NextResponse.json({ 
        error: 'Missing required fields: userId, email, primaryCurrency, region' 
      }, { status: 400 })
    }

    // Validate region
    const validRegions = ['Americas', 'Asia-Pacific', 'Europe', 'Africa-Middle East', 'Oceania']
    if (!validRegions.includes(region)) {
      return NextResponse.json({ 
        error: 'Invalid region. Must be one of: ' + validRegions.join(', ') 
      }, { status: 400 })
    }

    const newWallet = {
      id: `nexus-wallet-${Date.now()}`,
      userId,
      email,
      phone: phone || null,
      region,
      balance: {
        [primaryCurrency]: 0.00,
        USD: 0.00,
        EUR: 0.00
      },
      primaryCurrency,
      isActive: true,
      tier: 'Standard',
      kycLevel: 'Level 0',
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString()
    }

    nexusWallets.push(newWallet)

    return NextResponse.json({ 
      message: 'Nexus wallet created successfully',
      wallet: newWallet 
    }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Nexus server error' }, { status: 500 })
  }
}