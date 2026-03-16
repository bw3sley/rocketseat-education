import { createFileRoute } from '@tanstack/react-router'

import { Suspense } from 'react'

import { WebhookDetails } from '../components/webhook-details'

export const Route = createFileRoute('/webhooks/$id')({
  component: RouteComponent,
})

function RouteComponent() {
    const { id } = Route.useParams()

    return (
        <Suspense fallback={<div className='text-zinc-400 p-4'>Loading...</div>}>
            <WebhookDetails id={id} />
        </Suspense>
    )
}
