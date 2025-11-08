import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

// Mock grants database
const mockGrants = [
  {
    id: 'grant-001',
    type: 'incoming-payment',
    walletId: 'wallet-china-001',
    amount: 500.00,
    currency: 'CNY',
    description: 'Pago por diseño gráfico',
    expiresAt: new Date(Date.now() + 3600000).toISOString(), // 1 hour
    status: 'active',
    accessToken: 'access-token-001',
    createdAt: new Date().toISOString()
  },
  {
    id: 'grant-002',
    type: 'outgoing-payment',
    walletId: 'wallet-mexico-001',
    amount: 1200.00,
    currency: 'MXN',
    description: 'Compra en tienda online',
    expiresAt: new Date(Date.now() + 1800000).toISOString(), // 30 minutes
    status: 'pending',
    accessToken: 'access-token-002',
    createdAt: new Date().toISOString()
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const walletId = searchParams.get('walletId')
  const type = searchParams.get('type')
  const status = searchParams.get('status')

  try {
    let grants = mockGrants

    if (walletId) {
      grants = grants.filter(grant => grant.walletId === walletId)
    }

    if (type) {
      grants = grants.filter(grant => grant.type === type)
    }

    if (status) {
      grants = grants.filter(grant => grant.status === status)
    }

    return NextResponse.json({ grants })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, walletId, amount, currency, description, interact } = body

    if (!type || !walletId || !amount || !currency) {
      return NextResponse.json({ 
        error: 'Missing required fields: type, walletId, amount, currency' 
      }, { status: 400 })
    }

    // Validate grant type
    const validTypes = ['incoming-payment', 'outgoing-payment', 'quote']
    if (!validTypes.includes(type)) {
      return NextResponse.json({ 
        error: 'Invalid grant type. Must be one of: ' + validTypes.join(', ') 
      }, { status: 400 })
    }

    // Generate access token using GNAP-like flow
    const accessToken = `gnap-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Create grant
    const newGrant = {
      id: `grant-${Date.now()}`,
      type,
      walletId,
      amount: parseFloat(amount),
      currency,
      description: description || `${type} grant`,
      expiresAt: new Date(Date.now() + 3600000).toISOString(), // 1 hour
      status: interact ? 'pending' : 'active',
      accessToken,
      interact: interact || null,
      createdAt: new Date().toISOString()
    }

    mockGrants.push(newGrant)

    // If interactive authorization is required, simulate GNAP flow
    if (interact) {
      // Simulate user interaction delay
      setTimeout(() => {
        newGrant.status = 'active'
        console.log(`Grant ${newGrant.id} authorized by user`)
      }, 5000)
    }

    return NextResponse.json({ 
      message: 'Grant created successfully',
      grant: newGrant 
    }, { status: 201 })

  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Grant continuation endpoint for GNAP flow
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { grantId, interactRef } = body

    if (!grantId) {
      return NextResponse.json({ 
        error: 'Missing grant ID' 
      }, { status: 400 })
    }

    const grant = mockGrants.find(g => g.id === grantId)
    if (!grant) {
      return NextResponse.json({ 
        error: 'Grant not found' 
      }, { status: 404 })
    }

    // Simulate grant continuation
    if (interactRef) {
      grant.status = 'active'
      grant.continuation = {
        accessToken: `continuation-${Date.now()}`,
        expiresAt: new Date(Date.now() + 3600000).toISOString()
      }
    }

    return NextResponse.json({ 
      message: 'Grant continued successfully',
      grant 
    })

  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}