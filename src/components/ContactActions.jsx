import { contact } from '../data/contact.js'
import { site } from '../data/site.js'
import { Button } from './Button.jsx'

export function ContactActions() {
  const number = site.phone?.replace(/[^+\d]/g, '')

  return (
    <div className="grid w-full grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap">
      <Button href={`mailto:${contact.email}`} magnetic={false}>Email me</Button>
      <Button href={contact.links.linkedin} magnetic={false} variant="secondary">Message on LinkedIn</Button>
      {number && (
        <>
          <Button href={`sms:${number}`} magnetic={false} variant="secondary">Text me</Button>
          <Button href={`tel:${number}`} magnetic={false} variant="secondary">Call {site.phone}</Button>
        </>
      )}
    </div>
  )
}
