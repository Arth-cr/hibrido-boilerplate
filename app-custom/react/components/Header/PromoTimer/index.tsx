import moment from 'moment'
import React, { useState, useEffect } from 'react'
import { useDevice } from 'vtex.device-detector'
import { useCssHandles } from 'vtex.css-handles'

const HANDLES = [
  'PromoTimer',
  'PromoTimer_container',
  'PromoTimer_title',
  'PromoTimer_button',
  'PromoTimer_timer',
  'PromoTimer_timerText',
  'PromoTimer_timerContainer',
  'PromoTimer_timerSpan',
  'PromoTimer_timerStrong',
  'PromoTimer_timerB',
] as const

interface PromoTimerProps {
  active: boolean
  theme: string
  link: string
  endDate: string
}

export const PromoTimer = ({
  active,
  theme,
  link,
  endDate,
}: PromoTimerProps) => {
  const { isMobile } = useDevice()
  const { handles } = useCssHandles(HANDLES)
  if (!active) {
    return <></>
  }

  const [timeLeftEnd, setTimeLeftEnd] = useState(
    moment().endOf('day').diff(moment())
  )

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeftEnd(moment(endDate, 'YYYYMMDD').endOf('day').diff(moment()))

      if (timeLeftEnd <= 0) {
        clearInterval(interval)
      }
    }, 1000)
  }, [endDate])

  if (timeLeftEnd <= 0) {
    return <></>
  }

  const duration = moment.duration(timeLeftEnd)

  const days = String(duration.days()).padStart(2, '0')
  const hours = String(duration.hours()).padStart(2, '0')
  const minutes = String(duration.minutes()).padStart(2, '0')
  const seconds = String(duration.seconds()).padStart(2, '0')

  if (isMobile) {
    return (
      <section className={handles.PromoTimer}>
        <div className={handles.PromoTimer_container}>
          <h2 className={handles.PromoTimer_title}>{theme}</h2>
          <div className={handles.PromoTimer_timer}>
            <p className={handles.PromoTimer_timerContainer}>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {days}
                </strong>
                Dias
              </span>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {hours}
                </strong>
                Horas
              </span>
              <b className={handles.PromoTimer_timerB}>:</b>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {minutes}
                </strong>
                Minutos
              </span>
              <b className={handles.PromoTimer_timerB}>:</b>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {seconds}
                </strong>
                Segundos
              </span>
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={handles.PromoTimer}>
      <div className={handles.PromoTimer_container}>
        <h2 className={handles.PromoTimer_title}>{theme}</h2>
        <div className={handles.PromoTimer_timer}>
          <p className={handles.PromoTimer_timerText}>
            Acaba em
            <div className={handles.PromoTimer_timerContainer}>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {days}
                </strong>
                Dias
              </span>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {hours}
                </strong>
                Horas
              </span>
              <b className={handles.PromoTimer_timerB}>:</b>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {minutes}
                </strong>
                Minutos
              </span>
              <b className={handles.PromoTimer_timerB}>:</b>
              <span className={handles.PromoTimer_timerSpan}>
                <strong className={handles.PromoTimer_timerStrong}>
                  {seconds}
                </strong>
                Segundos
              </span>
            </div>
          </p>
        </div>
        <a className={handles.PromoTimer_button} href={link}>
          Aproveite!
        </a>
      </div>
    </section>
  )
}

PromoTimer.schema = {
  title: 'Timer de Promoções',
}
