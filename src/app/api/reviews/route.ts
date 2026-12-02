import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { submitReview, getApprovedReviews } from '@/lib/supabase/reviews';

async function sendFeedbackNotification(params: {
  name: string;
  position: string;
  company: string;
  review: string;
  rating: number;
}) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return;
  }

  const isSiteFeedback =
    params.company === 'Website Feedback' || params.position === 'Site Visitor';
  const typeLabel = isSiteFeedback ? 'Site Feedback' : 'Work Testimony';

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"${params.name}" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
    subject: `New ${typeLabel} (${params.rating}/5 ★) from ${params.name}`,
    text: `You received a new ${typeLabel} on your portfolio.\n\nName: ${params.name}\nType: ${typeLabel}\nPosition: ${params.position || '-'}\nCompany: ${params.company || '-'}\nRating: ${params.rating}/5\n\nFeedback:\n${params.review}`,
    html: `
      <div style="font-family: sans-serif; padding: 20px; background-color: #f9f9f9; border-radius: 8px;">
        <h2>New ${typeLabel} Received</h2>
        <p><strong>Name:</strong> ${params.name}</p>
        <p><strong>Type:</strong> ${typeLabel}</p>
        <p><strong>Position:</strong> ${params.position || '-'}</p>
        <p><strong>Company:</strong> ${params.company || '-'}</p>
        <p><strong>Rating:</strong> ${params.rating} / 5 ★</p>
        <hr style="border: 1px solid #eee; margin: 16px 0;" />
        <h3>Feedback:</h3>
        <p style="white-space: pre-wrap;">${params.review}</p>
      </div>
    `,
  });
}

export async function GET() {
  try {
    const reviews = await getApprovedReviews();
    return NextResponse.json(reviews);
  } catch (error: unknown) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, position, company, review, rating } = body;

    if (!name || !review) {
      return NextResponse.json({ error: 'Name and review are required' }, { status: 400 });
    }

    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
    const reviewPayload = {
      name,
      position: position || '',
      company: company || '',
      review,
      rating: Number(rating) || 5,
      avatar: avatarUrl,
      is_approved: false,
    };

    try {
      const data = await submitReview(reviewPayload);

      // Send email notification in the background without failing the review save
      try {
        await sendFeedbackNotification(reviewPayload);
      } catch (mailError) {
        console.error('Feedback email notification failed:', mailError);
      }

      return NextResponse.json({ success: true, data });
    } catch (supabaseError: unknown) {
      console.error('Supabase Save Failed:', supabaseError);
      return NextResponse.json({
        error: 'Failed to save review to database.',
        details: supabaseError instanceof Error ? supabaseError.message : JSON.stringify(supabaseError),
      }, { status: 500 });
    }
  } catch (error: unknown) {
    console.error('General API Error:', error);
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Internal Server Error',
      details: error instanceof Error ? error.stack : undefined,
    }, { status: 500 });
  }
}
