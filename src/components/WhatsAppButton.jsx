
import { MessageCircle } from 'lucide-react'

function WhatsAppButton() {
  const phoneNumber = '919876543456'
  const message = 'Hello! I would like to know more about Raynott International School.'

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappLink}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle size={27} />
    </a>
  )
}

export default WhatsAppButton
