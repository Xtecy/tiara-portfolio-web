import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

interface SanityWebhookPayload {
  _type?: string
  slug?: {
    current?: string
  }
}

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET
    if (!secret) {
      return NextResponse.json(
        { message: 'Missing environment variable SANITY_REVALIDATE_SECRET' },
        { status: 500 },
      )
    }

    const { isValidSignature, body } = await parseBody<SanityWebhookPayload>(
      req,
      secret,
      true,
    )

    if (!isValidSignature) {
      return NextResponse.json(
        { message: 'Invalid signature', isValidSignature },
        { status: 401 },
      )
    }

    if (!body?._type) {
      return NextResponse.json(
        { message: 'Bad Request: missing _type' },
        { status: 400 },
      )
    }

    const tags: string[] = [body._type]
    revalidateTag(body._type, 'max')

    if (body._type === 'project') {
      tags.push('projects')
      revalidateTag('projects', 'max')

      if (body.slug?.current) {
        const slugTag = `project:${body.slug.current}`
        tags.push(slugTag)
        revalidateTag(slugTag, 'max')
      }
    }

    return NextResponse.json(
      { revalidated: true, tags, now: Date.now() },
      { status: 200 },
    )
  } catch (error) {
    console.error('Sanity revalidate webhook error:', error)
    return NextResponse.json(
      { message: 'Error processing revalidation webhook' },
      { status: 500 },
    )
  }
}
