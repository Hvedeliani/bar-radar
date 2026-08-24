import {
  useEffect,
  useRef,
  useState,
} from 'react'

import CyberFox from './CyberFox'
import './PetPage.css'
import cyberFoxRoom from '../assets/pets/cyber-fox-room.png'

type StatBarProps = {
  label: string
  value: number
  displayValue?: string
}

function StatBar({
  label,
  value,
  displayValue,
}: StatBarProps) {
  return (
    <div className="pet-screen-stat">
      <div className="pet-screen-stat-head">
        <span>{label}</span>

        <strong>
          {displayValue ??
            `${value}%`}
        </strong>
      </div>

      <div className="pet-screen-stat-track">
        <div
          className="pet-screen-stat-value"
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  )
}

export default function PetPage() {
  const [xp, setXp] =
    useState(245)

  const [food, setFood] =
    useState(72)

  const [energy, setEnergy] =
    useState(84)

  const [mood, setMood] =
    useState(91)

  const [message, setMessage] =
    useState('ENTITY ONLINE')

  const messageTimer =
    useRef<number | null>(null)

  const xpTarget = 400

  const xpPercent =
    Math.min(
      100,
      (xp / xpTarget) * 100,
    )

  const showMessage = (
    value: string,
  ) => {
    setMessage(value)

    if (
      messageTimer.current !== null
    ) {
      window.clearTimeout(
        messageTimer.current,
      )
    }

    messageTimer.current =
      window.setTimeout(() => {
        setMessage('ENTITY ONLINE')
      }, 2200)
  }

  useEffect(() => {
    return () => {
      if (
        messageTimer.current !== null
      ) {
        window.clearTimeout(
          messageTimer.current,
        )
      }
    }
  }, [])

  const feedFox = () => {
    setFood((value) =>
      Math.min(
        100,
        value + 12,
      ),
    )

    setMood((value) =>
      Math.min(
        100,
        value + 3,
      ),
    )

    setXp((value) =>
      value + 5,
    )

    showMessage(
      'FOOD RECEIVED // +5 XP',
    )
  }

  const playWithFox = () => {
    if (energy < 8) {
      showMessage(
        'LOW ENERGY // ACTION DENIED',
      )

      return
    }

    setEnergy((value) =>
      Math.max(
        0,
        value - 8,
      ),
    )

    setMood((value) =>
      Math.min(
        100,
        value + 5,
      ),
    )

    setXp((value) =>
      value + 8,
    )

    showMessage(
      'SYNC COMPLETE // +8 XP',
    )
  }

  return (
    <section className="pet-screen">
      {/* SYSTEM STATUS */}

      <div className="pet-screen-system">
        <div className="pet-screen-system-left">
          <span className="pet-screen-online-dot" />

          <span>
            {message}
          </span>
        </div>

        <span>
          CF-01
        </span>
      </div>

      {/* PET IDENTITY */}

      <header className="pet-screen-header">
        <div>
          <span className="pet-screen-label">
            ACTIVE COMPANION
          </span>

          <h2>
            CYBER FOX
          </h2>

          <span className="pet-screen-subtitle">
            URBAN NETWORK ENTITY
          </span>
        </div>

        <div className="pet-screen-level">
          <span>LEVEL</span>

          <strong>
            03
          </strong>
        </div>
      </header>

      {/* CHARACTER */}

      {/* CHARACTER */}

<section
  className="pet-screen-stage"
  style={{
    backgroundImage: `url(${cyberFoxRoom})`,
  }}
>
  <div className="pet-screen-stage-overlay" />

  <div className="pet-screen-stage-glow" />

  <div className="pet-screen-corner corner-top-left" />
  <div className="pet-screen-corner corner-top-right" />
  <div className="pet-screen-corner corner-bottom-left" />
  <div className="pet-screen-corner corner-bottom-right" />

  <CyberFox />

  <div className="pet-screen-stage-footer">
    <span>
      STATUS // HAPPY
    </span>

    <span>
      SIGNAL // 98%
    </span>
  </div>
</section>

      {/* XP */}

      <section className="pet-screen-xp">
        <div className="pet-screen-xp-head">
          <div>
            <span>
              EXPERIENCE
            </span>

            <strong>
              LV.03
            </strong>
          </div>

          <b>
            {xp} / {xpTarget} XP
          </b>
        </div>

        <div className="pet-screen-xp-track">
          <div
            className="pet-screen-xp-value"
            style={{
              width:
                `${xpPercent}%`,
            }}
          />

          <div className="pet-screen-xp-grid" />
        </div>

        <div className="pet-screen-xp-next">
          NEXT LEVEL
          <span>
            {Math.max(
              0,
              xpTarget - xp,
            )} XP
          </span>
        </div>
      </section>

      {/* STATS */}

      <section className="pet-screen-stats">
        <StatBar
          label="СЫТОСТЬ"
          value={food}
        />

        <StatBar
          label="ЭНЕРГИЯ"
          value={energy}
        />

        <StatBar
          label="НАСТРОЕНИЕ"
          value={mood}
          displayValue="HAPPY"
        />
      </section>

      {/* ACTIONS */}

      <section className="pet-screen-actions">
        <button
          type="button"
          onClick={feedFox}
        >
          <span className="pet-screen-action-icon">
            +
          </span>

          <div>
            <strong>
              КОРМИТЬ
            </strong>

            <small>
              FOOD // +5 XP
            </small>
          </div>
        </button>

        <button
          type="button"
          onClick={playWithFox}
        >
          <span className="pet-screen-action-icon">
            ◇
          </span>

          <div>
            <strong>
              ИГРАТЬ
            </strong>

            <small>
              SYNC // +8 XP
            </small>
          </div>
        </button>
      </section>

      {/* EVOLUTION */}

      <section className="pet-screen-evolution">
        <div className="pet-screen-evolution-head">
          <div>
            <span>
              NEXT EVOLUTION
            </span>

            <strong>
              STREET FOX
            </strong>
          </div>

          <b>
            LV.05
          </b>
        </div>

        <div className="pet-screen-requirements">
          <div className="complete">
            <span>●</span>

            2 / 2 VISITS
          </div>

          <div>
            <span>○</span>

            {xp} / 400 XP
          </div>

          <div>
            <span>○</span>

            VISIT 2 NEW BARS
          </div>
        </div>
      </section>
    </section>
  )
}
