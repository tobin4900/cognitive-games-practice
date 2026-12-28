let promptEvent = null
const listeners = new Set()
const announce = () => listeners.forEach((listener) => listener())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    promptEvent = event
    announce()
  })
  window.addEventListener('appinstalled', () => {
    promptEvent = null
    announce()
  })
}

export const canInstall = () => promptEvent !== null

export function onInstallChange(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export async function install() {
  const event = promptEvent
  if (!event) return
  promptEvent = null
  announce()
  await event.prompt()
}
