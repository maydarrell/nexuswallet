import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

// Mock exchange rates
const exchangeRates = {
  'MXN-CNY': 0.41,
  'MXN-PEN': 0.20,
  'MXN-USD': 0.059,
  'MXN-EUR': 0.054,
  'CNY-MXN': 2.44,
  'CNY-PEN': 0.49,
  'CNY-USD': 0.14,
  'CNY-EUR': 0.13,
  'PEN-MXN': 5.00,
  'PEN-CNY': 2.04,
  'PEN-USD': 0.27,
  'PEN-EUR': 0.25,
  'USD-MXN': 16.95,
  'USD-CNY': 7.10,
  'USD-PEN': 3.70,
  'USD-EUR': 0.92,
  'EUR-MXN': 18.43,
  'EUR-CNY': 7.71,
  'EUR-PEN': 4.02,
  'EUR-USD': 1.09
}

// Mock wallets
const mockWallets = [
  {
    id: 'wallet-mexico-001',
    userId: 'user-mexico-001',
    balance: { MXN: 5000.00, USD: 295.00, EUR: 270.00 }
  },
  {
    id: 'wallet-china-001',
    userId: 'user-china-001',
    balance: { CNY: 3500.00, USD: 490.00, EUR: 450.00 }
  },
  {
    id: 'wallet-peru-001',
    userId: 'user-peru-001',
    balance: { PEN: 2000.00, USD: 540.00, EUR: 500.00 }
  }
]

let mockTransactions = [
  {
    id: 'txn-001',
    fromWallet: 'wallet-mexico-001',
    toWallet: 'wallet-china-001',
    amount: 500.00,
    fromCurrency: 'MXN',
    toCurrency: 'CNY',
    rate: 0.41,
    fee: 2.50,
    status: 'completed',
    description: 'Pago por diseño gráfico',
    createdAt: new Date().toISOString()
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const walletId = searchParams.get('walletId')
  const status = searchParams.get('status')

  try {
    let transactions = mockTransactions

    if (walletId) {
      transactions = transactions.filter(
        txn => txn.fromWallet === walletId || txn.toWallet === walletId
      )
    }

    if (status) {
      transactions = transactions.filter(txn => txn.status === status)
    }

    return NextResponse.json({ transactions })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      fromWallet, 
      toWallet, 
      amount, 
      fromCurrency, 
      toCurrency, 
      description 
    } = body

    if (!fromWallet || !toWallet || !amount || !fromCurrency || !toCurrency) {
      return NextResponse.json({ 
        error: 'Missing required fields' 
      }, { status: 400 })
    }

    // Get exchange rate
    const rateKey = `${fromCurrency}-${toCurrency}`
    const rate = exchangeRates[rateKey]

    if (!rate) {
      return NextResponse.json({ 
        error: 'Exchange rate not available for this currency pair' 
      }, { status: 400 })
    }

    // Calculate fee (0.5% of amount)
    const fee = amount * 0.005
    const convertedAmount = amount * rate

    // Check if sender has sufficient balance
    const senderWallet = mockWallets.find(w => w.id === fromWallet)
    if (!senderWallet || senderWallet.balance[fromCurrency] < amount + fee) {
      return NextResponse.json({ 
        error: 'Insufficient balance' 
      }, { status: 400 })
    }

    // Create transaction
    const newTransaction = {
      id: `txn-${Date.now()}`,
      fromWallet,
      toWallet,
      amount,
      fromCurrency,
      toCurrency,
      rate,
      fee,
      status: 'pending',
      description: description || 'Transferencia vía Unity Wallet',
      createdAt: new Date().toISOString()
    }

    // Simulate Interledger processing
    setTimeout(() => {
      newTransaction.status = 'completed'
      
      // Update balances (in real app, this would be done atomically)
      const sender = mockWallets.find(w => w.id === fromWallet)
      const receiver = mockWallets.find(w => w.id === toWallet)
      
      if (sender && receiver) {
        sender.balance[fromCurrency] -= (amount + fee)
        
        if (!receiver.balance[toCurrency]) {
          receiver.balance[toCurrency] = 0
        }
        receiver.balance[toCurrency] += convertedAmount
      }
    }, 3000) // Simulate 3-second Interledger processing

    mockTransactions.push(newTransaction)

    return NextResponse.json({ 
      message: 'Transaction initiated successfully',
      transaction: newTransaction 
    }, { status: 201 })

  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}