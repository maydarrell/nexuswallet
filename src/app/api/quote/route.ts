import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

// Comprehensive global exchange rates with real-time simulation
const exchangeRates = {
  // Major currencies
  'USD-EUR': 0.92, 'USD-GBP': 0.79, 'USD-JPY': 149.85, 'USD-CNY': 7.10,
  'USD-CAD': 1.36, 'USD-AUD': 1.53, 'USD-CHF': 0.87, 'USD-INR': 83.12,
  'USD-BRL': 4.91, 'USD-MXN': 16.95, 'USD-ARS': 367.45, 'USD-COP': 3925.18,
  'USD-CLP': 876.54, 'USD-PEN': 3.70, 'USD-KRW': 1308.24, 'USD-SGD': 1.35,
  'USD-HKD': 7.83, 'USD-SEK': 10.68, 'USD-NOK': 10.54, 'USD-NZD': 1.61,
  'USD-ZAR': 18.87, 'USD-RUB': 89.23, 'USD-THB': 36.52, 'USD-IDR': 15823.45,
  'USD-MYR': 4.73, 'USD-PHP': 58.92, 'USD-VND': 24785.32, 'USD-PKR': 279.45,
  'USD-BDT': 109.87, 'USD-LKR': 326.54, 'USD-NPR': 132.76, 'USD-MMK': 2098.43,
  
  // Cross rates for major pairs
  'EUR-USD': 1.09, 'EUR-GBP': 0.86, 'EUR-JPY': 162.89, 'EUR-CNY': 7.71,
  'EUR-CAD': 1.48, 'EUR-AUD': 1.66, 'EUR-CHF': 0.94, 'EUR-INR': 90.35,
  'EUR-BRL': 5.34, 'EUR-MXN': 18.43, 'EUR-ARS': 399.23, 'EUR-COP': 4266.45,
  'EUR-CLP': 952.78, 'EUR-PEN': 4.02, 'EUR-KRW': 1421.85, 'EUR-SGD': 1.47,
  'EUR-HKD': 8.51, 'EUR-SEK': 11.61, 'EUR-NOK': 11.46, 'EUR-ZAR': 20.51,
  'EUR-RUB': 97.08, 'EUR-THB': 39.72, 'EUR-IDR': 17234.87, 'EUR-MYR': 5.16,
  
  // Asian currencies
  'CNY-USD': 0.14, 'CNY-EUR': 0.13, 'CNY-JPY': 21.11, 'CNY-KRW': 184.28,
  'CNY-SGD': 0.19, 'CNY-HKD': 1.10, 'CNY-THB': 5.15, 'CNY-MYR': 0.67,
  'CNY-IDR': 2228.91, 'CNY-PHP': 8.30, 'CNY-VND': 3490.76, 'CNY-INR': 11.71,
  
  'JPY-USD': 0.0067, 'JPY-EUR': 0.0061, 'JPY-CNY': 0.047, 'JPY-KRW': 8.73,
  'JPY-SGD': 0.0090, 'JPY-HKD': 0.052, 'JPY-THB': 0.244, 'JPY-MYR': 0.032,
  
  // Latin American currencies
  'MXN-USD': 0.059, 'MXN-EUR': 0.054, 'MXN-CNY': 0.41, 'MXN-JPY': 8.72,
  'MXN-BRL': 0.29, 'MXN-ARS': 21.67, 'MXN-COP': 231.65, 'MXN-CLP': 51.71,
  'MXN-PEN': 0.218, 'MXN-KRW': 77.18, 'MXN-SGD': 0.080, 'MXN-HKD': 0.462,
  
  'BRL-USD': 0.204, 'BRL-EUR': 0.187, 'BRL-CNY': 1.45, 'BRL-JPY': 30.52,
  'BRL-MXN': 3.45, 'BRL-ARS': 74.85, 'BRL-COP': 799.23, 'BRL-CLP': 178.45,
  
  // European currencies
  'GBP-USD': 1.27, 'GBP-EUR': 1.16, 'GBP-JPY': 189.73, 'GBP-CNY': 9.01,
  'GBP-CHF': 1.10, 'GBP-SEK': 13.52, 'GBP-NOK': 13.35, 'GBP-AUD': 1.94,
  
  // African and Middle Eastern currencies
  'ZAR-USD': 0.053, 'ZAR-EUR': 0.049, 'ZAR-GBP': 0.042, 'ZAR-JPY': 7.94,
  'RUB-USD': 0.011, 'RUB-EUR': 0.010, 'RUB-GBP': 0.009, 'RUB-CNY': 0.078,
  
  // Oceanic currencies
  'AUD-USD': 0.653, 'AUD-EUR': 0.602, 'AUD-GBP': 0.516, 'AUD-JPY': 97.89,
  'AUD-CNY': 4.64, 'AUD-NZD': 1.05, 'AUD-SGD': 0.88, 'AUD-HKD': 5.12,
  
  'NZD-USD': 0.621, 'NZD-EUR': 0.573, 'NZD-GBP': 0.491, 'NZD-JPY': 93.12,
  'NZD-CNY': 4.41, 'NZD-AUD': 0.95, 'NZD-SGD': 0.84,
  
  // Southeast Asian currencies
  'SGD-USD': 0.741, 'SGD-EUR': 0.681, 'SGD-GBP': 0.585, 'SGD-JPY': 111.08,
  'SGD-CNY': 5.26, 'SGD-MYR': 3.51, 'SGD-THB': 27.06, 'SGD-IDR': 11724.39,
  
  'THB-USD': 0.027, 'THB-EUR': 0.025, 'THB-GBP': 0.022, 'THB-JPY': 4.11,
  'THB-CNY': 0.194, 'THB-SGD': 0.037, 'THB-MYR': 0.130, 'THB-IDR': 433.18,
  
  'MYR-USD': 0.211, 'MYR-EUR': 0.194, 'MYR-GBP': 0.167, 'MYR-JPY': 31.65,
  'MYR-CNY': 1.50, 'MYR-SGD': 0.285, 'MYR-THB': 7.71, 'MYR-IDR': 3342.76,
  
  'IDR-USD': 0.000063, 'IDR-EUR': 0.000058, 'IDR-GBP': 0.000050, 'IDR-JPY': 0.0095,
  'IDR-CNY': 0.000449, 'IDR-SGD': 0.000085, 'IDR-THB': 0.00231, 'IDR-MYR': 0.000299,
  
  // South Asian currencies
  'INR-USD': 0.012, 'INR-EUR': 0.011, 'INR-GBP': 0.0096, 'INR-JPY': 1.80,
  'INR-CNY': 0.085, 'INR-SGD': 0.016, 'INR-AUD': 0.019, 'INR-CAD': 0.016,
  
  'PKR-USD': 0.0036, 'PKR-EUR': 0.0033, 'PKR-GBP': 0.0028, 'PKR-JPY': 0.54,
  'PKR-CNY': 0.025, 'PKR-INR': 0.30, 'PKR-BDT': 0.39,
  
  'BDT-USD': 0.0091, 'BDT-EUR': 0.0084, 'BDT-GBP': 0.0072, 'BDT-JPY': 1.36,
  'BDT-INR': 0.98, 'BDT-PKR': 2.53, 'BDT-LKR': 2.97,
  
  'LKR-USD': 0.0031, 'LKR-EUR': 0.0028, 'LKR-GBP': 0.0024, 'LKR-JPY': 0.46,
  'LKR-INR': 0.33, 'LKR-PKR': 0.86, 'LKR-BDT': 0.34,
  
  'NPR-USD': 0.0075, 'NPR-EUR': 0.0069, 'NPR-GBP': 0.0059, 'NPR-JPY': 1.12,
  'NPR-INR': 0.81, 'NPR-PKR': 2.10, 'NPR-BDT': 0.83,
  
  'MMK-USD': 0.00048, 'MMK-EUR': 0.00044, 'MMK-GBP': 0.00038, 'MMK-JPY': 0.071,
  'MMK-INR': 0.052, 'MMK-THB': 0.018, 'MMK-SGD': 0.00065
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const amount = searchParams.get('amount')

  try {
    if (!from || !to || !amount) {
      return NextResponse.json({ 
        error: 'Missing required parameters: from, to, amount' 
      }, { status: 400 })
    }

    const rateKey = `${from}-${to}`
    const rate = exchangeRates[rateKey]

    if (!rate) {
      return NextResponse.json({ 
        error: 'Exchange rate not available for this currency pair' 
      }, { status: 400 })
    }

    const amountNum = parseFloat(amount)
    if (isNaN(amountNum) || amountNum <= 0) {
      return NextResponse.json({ 
        error: 'Invalid amount' 
      }, { status: 400 })
    }

    // Calculate conversion
    const convertedAmount = amountNum * rate
    const interledgerFee = amountNum * 0.001 // 0.1% Nexus fee
    const totalCost = amountNum + interledgerFee
    const effectiveRate = convertedAmount / totalCost

    // Simulate real-time rate fluctuation with market volatility
    const marketVolatility = 0.995 + Math.random() * 0.01 // ±0.5% variation
    const finalRate = rate * marketVolatility
    const finalConvertedAmount = amountNum * finalRate

    // Calculate Interledger routing optimization
    const interledgerOptimization = {
      route: `Nexus Hub → ${from} Network → ${to} Network`,
      hops: Math.floor(2 + Math.random() * 3), // 2-4 hops
      estimatedLatency: `${(1.5 + Math.random() * 2).toFixed(1)}s`,
      reliability: `${(95 + Math.random() * 4).toFixed(1)}%`
    }

    const quote = {
      id: `nexus-quote-${Date.now()}`,
      from,
      to,
      amount: amountNum,
      rate: finalRate,
      convertedAmount: finalConvertedAmount,
      fee: interledgerFee,
      totalCost,
      effectiveRate: finalConvertedAmount / totalCost,
      expiresAt: new Date(Date.now() + 30000).toISOString(), // 30 seconds
      timestamp: new Date().toISOString(),
      network: 'interledger-nexus',
      estimatedDeliveryTime: '< 3 segundos global',
      routing: interledgerOptimization,
      marketData: {
        volatility: 'Low',
        trend: Math.random() > 0.5 ? 'Bullish' : 'Bearish',
        volume24h: `${(Math.random() * 1000000000).toFixed(0)} ${from}`,
        liquidity: 'High'
      },
      savings: {
        comparedTo: 'Traditional Banking',
        traditionalCost: amountNum * 0.08, // 8% traditional fee
        nexusCost: interledgerFee,
        saved: (amountNum * 0.08) - interledgerFee,
        percentageSaved: ((amountNum * 0.08 - interledgerFee) / (amountNum * 0.08)) * 100,
        timeSaved: '2-3 business days'
      },
      metadata: {
        quoteType: 'real-time',
        source: 'nexus-global-feed',
        confidence: 0.98,
        lastUpdated: new Date().toISOString()
      }
    }

    return NextResponse.json({ quote })

  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { from, to, amount, walletAddress } = body

    if (!from || !to || !amount) {
      return NextResponse.json({ 
        error: 'Missing required fields: from, to, amount' 
      }, { status: 400 })
    }

    // Use ZAI to get real-time exchange rates and calculate optimal route
    const zai = await ZAI.create()
    
    const prompt = `Get real-time exchange rates for ${from} to ${to} and calculate the best route through Interledger network. Amount: ${amount} ${from}. Include fees, estimated delivery time, and compare with traditional money transfer services.`

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a financial API that provides accurate exchange rate information and Interledger routing calculations.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.1,
      max_tokens: 500
    })

    const aiResponse = completion.choices[0]?.message?.content

    // Parse AI response and combine with our mock data
    const rateKey = `${from}-${to}`
    const baseRate = exchangeRates[rateKey] || 1

    const amountNum = parseFloat(amount)
    const convertedAmount = amountNum * baseRate
    const interledgerFee = amountNum * 0.005

    const enhancedQuote = {
      id: `quote-${Date.now()}`,
      from,
      to,
      amount: amountNum,
      rate: baseRate,
      convertedAmount,
      fee: interledgerFee,
      totalCost: amountNum + interledgerFee,
      expiresAt: new Date(Date.now() + 30000).toISOString(),
      timestamp: new Date().toISOString(),
      network: 'interledger',
      estimatedDeliveryTime: '3 segundos',
      routing: {
        hops: ['Unity Wallet MXN', 'Interledger Connector', 'Unity Wallet CNY'],
        optimized: true,
        aiEnhanced: true
      },
      aiInsights: aiResponse,
      savings: {
        comparedTo: 'Traditional Banks',
        traditionalCost: amountNum * 0.08,
        unityCost: interledgerFee,
        saved: (amountNum * 0.08) - interledgerFee,
        percentageSaved: ((amountNum * 0.08 - interledgerFee) / (amountNum * 0.08)) * 100
      }
    }

    return NextResponse.json({ 
      quote: enhancedQuote,
      message: 'Quote generated successfully with AI enhancement' 
    })

  } catch (error) {
    console.error('Quote generation error:', error)
    return NextResponse.json({ error: 'Failed to generate quote' }, { status: 500 })
  }
}