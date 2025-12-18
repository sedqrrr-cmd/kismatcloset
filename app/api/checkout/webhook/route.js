import { NextResponse } from 'next/server';
import { buffer } from 'stream/consumers';
import { Stripe } from 'stripe';
import dbConnect from '@/lib/db/connection';
import Order from '@/lib/models/Order';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    await dbConnect();

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;

      await Order.findOneAndUpdate(
        { stripeSessionId: session.id },
        {
          paymentStatus: 'paid',
          orderStatus: 'processing',
        }
      );
    }

    if (event.type === 'charge.refunded') {
      const charge = event.data.object;

      await Order.findOneAndUpdate(
        { stripePaymentIntentId: charge.payment_intent },
        {
          paymentStatus: 'refunded',
          orderStatus: 'cancelled',
        }
      );
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}
