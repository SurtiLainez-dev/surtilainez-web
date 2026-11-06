export const useOrdenEntregaFirma = () => {

    /*
    |--------------------------------------------------------------------------
    | ESTADO
    |--------------------------------------------------------------------------
    */

    const firmaAbierta =
        ref(false)

    const firmaCanvas =
        ref<HTMLCanvasElement | null>(null)

    const firmaData =
        ref<string | null>(null)

    const firmando =
        ref(false)

    const firmaTieneTrazos =
        ref(false)

    /*
    |--------------------------------------------------------------------------
    | PREPARAR CANVAS
    |--------------------------------------------------------------------------
    */

    const prepararCanvasFirma =
        async () => {
            await nextTick()

            const canvas =
                firmaCanvas.value

            if (!canvas) {
                return
            }

            const rect =
                canvas.getBoundingClientRect()

            const ratio =
                window.devicePixelRatio || 1

            canvas.width =
                Math.max(
                    1,
                    Math.floor(
                        rect.width * ratio
                    )
                )

            canvas.height =
                Math.max(
                    1,
                    Math.floor(
                        rect.height * ratio
                    )
                )

            const ctx =
                canvas.getContext('2d')

            if (!ctx) {
                return
            }

            ctx.setTransform(
                ratio,
                0,
                0,
                ratio,
                0,
                0
            )

            ctx.fillStyle =
                '#ffffff'

            ctx.fillRect(
                0,
                0,
                rect.width,
                rect.height
            )

            ctx.strokeStyle =
                '#0f172a'

            ctx.lineWidth = 2.2
            ctx.lineCap = 'round'
            ctx.lineJoin = 'round'

            firmaTieneTrazos.value =
                false
        }

    /*
    |--------------------------------------------------------------------------
    | ABRIR
    |--------------------------------------------------------------------------
    */

    const abrirFirma =
        async () => {
            firmaAbierta.value =
                true

            await nextTick()

            setTimeout(
                () => {
                    prepararCanvasFirma()
                },
                100
            )
        }

    /*
    |--------------------------------------------------------------------------
    | POSICIÓN
    |--------------------------------------------------------------------------
    */

    const obtenerPosicionFirma = (
        event: PointerEvent
    ) => {
        const canvas =
            firmaCanvas.value

        if (!canvas) {
            return {
                x: 0,
                y: 0
            }
        }

        const rect =
            canvas.getBoundingClientRect()

        return {
            x:
                event.clientX -
                rect.left,

            y:
                event.clientY -
                rect.top
        }
    }

    /*
    |--------------------------------------------------------------------------
    | INICIAR
    |--------------------------------------------------------------------------
    */

    const iniciarFirma = (
        event: PointerEvent
    ) => {
        const canvas =
            firmaCanvas.value

        if (!canvas) {
            return
        }

        event.preventDefault()

        firmando.value = true
        firmaTieneTrazos.value = true

        canvas.setPointerCapture(
            event.pointerId
        )

        const ctx =
            canvas.getContext('2d')

        if (!ctx) {
            return
        }

        const posicion =
            obtenerPosicionFirma(
                event
            )

        ctx.beginPath()

        ctx.moveTo(
            posicion.x,
            posicion.y
        )

        ctx.lineTo(
            posicion.x + 0.1,
            posicion.y + 0.1
        )

        ctx.stroke()
    }

    /*
    |--------------------------------------------------------------------------
    | DIBUJAR
    |--------------------------------------------------------------------------
    */

    const dibujarFirma = (
        event: PointerEvent
    ) => {
        if (!firmando.value) {
            return
        }

        event.preventDefault()

        const canvas =
            firmaCanvas.value

        if (!canvas) {
            return
        }

        const ctx =
            canvas.getContext('2d')

        if (!ctx) {
            return
        }

        const posicion =
            obtenerPosicionFirma(
                event
            )

        ctx.lineTo(
            posicion.x,
            posicion.y
        )

        ctx.stroke()
    }

    /*
    |--------------------------------------------------------------------------
    | TERMINAR
    |--------------------------------------------------------------------------
    */

    const terminarFirma = (
        event?: PointerEvent
    ) => {
        firmando.value = false

        if (
            event &&
            firmaCanvas.value?.hasPointerCapture(
                event.pointerId
            )
        ) {
            firmaCanvas.value
                .releasePointerCapture(
                    event.pointerId
                )
        }
    }

    /*
    |--------------------------------------------------------------------------
    | LIMPIAR
    |--------------------------------------------------------------------------
    */

    const limpiarFirma =
        async () => {
            firmaData.value = null

            firmaTieneTrazos.value =
                false

            await prepararCanvasFirma()
        }

    /*
    |--------------------------------------------------------------------------
    | GUARDAR
    |--------------------------------------------------------------------------
    */

    const guardarFirma = () => {
        const canvas =
            firmaCanvas.value

        if (
            !canvas ||
            !firmaTieneTrazos.value
        ) {
            return
        }

        firmaData.value =
            canvas.toDataURL(
                'image/png'
            )

        firmaAbierta.value =
            false
    }

    return {
        firmaAbierta,
        firmaCanvas,
        firmaData,
        firmando,
        firmaTieneTrazos,

        prepararCanvasFirma,
        abrirFirma,

        iniciarFirma,
        dibujarFirma,
        terminarFirma,

        limpiarFirma,
        guardarFirma
    }
}
