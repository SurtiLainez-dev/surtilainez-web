interface Recaptcha {
  ready(callback: () => void): void
  execute(key: string, options: { action: string }): Promise<string>
}

let carga: Promise<Recaptcha> | undefined

export function useGarantiaCaptcha() {
  const config = useRuntimeConfig()
  return async () => {
    const key = config.public.recaptchaSiteKey
    if (!key) throw new Error('La verificación de seguridad no está configurada.')
    carga ??= new Promise<Recaptcha>((resolve, reject) => {
      const script = document.createElement('script')
      const fallar = () => {
        clearTimeout(timer)
        script.remove()
        carga = undefined
        reject(new Error('No se pudo cargar reCAPTCHA. Revisa tu conexión e intenta nuevamente.'))
      }
      const timer = window.setTimeout(fallar, 12_000)
      script.src = 'https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(key)
      script.async = true
      script.onerror = fallar
      script.onload = () => {
        const captcha = (window as Window & { grecaptcha?: Recaptcha }).grecaptcha
        if (!captcha) return fallar()
        captcha.ready(() => {
          clearTimeout(timer)
          resolve(captcha)
        })
      }
      document.head.append(script)
    })
    const captcha = await carga
    return captcha.execute(key, { action: 'garantia_consulta' })
  }
}
