import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { bars, type BarLocation } from '../data/bars'

type RadarMapProps = {
  center?: [number, number]
  zoom?: number
}

/*
 * Пока GPS телефона не подключён,
 * используем тестовую позицию в центре Красноярска.
 *
 * Позже эти координаты заменит navigator.geolocation.
 */
const TEST_USER_POSITION: [number, number] = [
  56.0116,
  92.8702,
]

function createBarIcon(featured = false) {
  return L.divIcon({
    className: 'bar-marker-container',

    html: `
      <div class="bar-map-dot ${featured ? 'featured' : ''}">
        <div class="bar-map-dot-core"></div>
      </div>
    `,

    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

function createUserIcon() {
  return L.divIcon({
    className: 'user-marker-container',

    html: `
      <div class="user-map-marker">

        <div class="sonar-wave sonar-wave-one"></div>

        <div class="sonar-wave sonar-wave-two"></div>

        <div class="user-map-core"></div>

      </div>
    `,

    iconSize: [16, 16],
    iconAnchor: [8, 8],
  })
}

function createPopupContent(bar: BarLocation) {
  const container = document.createElement('div')
  container.className = 'radar-popup'

  const status = document.createElement('div')
  status.className = 'radar-popup-status'
  status.textContent = 'SIGNAL DETECTED'

  const title = document.createElement('strong')
  title.className = 'radar-popup-title'
  title.textContent = bar.name

  const description = document.createElement('p')
  description.className = 'radar-popup-description'
  description.textContent = bar.description

  const address = document.createElement('div')
  address.className = 'radar-popup-address'
  address.textContent = bar.address

  container.append(
    status,
    title,
    description,
    address,
  )

  return container
}

export default function RadarMap({
  center = [56.0105, 92.8525],
  zoom = 14.75,
}: RadarMapProps) {
  const containerRef =
    useRef<HTMLDivElement | null>(null)

  const mapRef =
    useRef<L.Map | null>(null)

  useEffect(() => {
    const container = containerRef.current

    if (!container || mapRef.current) {
      return
    }

    const map = L.map(container, {
      center,
      zoom,

      zoomControl: false,
      attributionControl: true,

      dragging: true,
      touchZoom: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,

      boxZoom: false,
      keyboard: false,

      minZoom: 11,
      maxZoom: 19,

      zoomSnap: 0.25,
      zoomDelta: 0.5,
    })

    mapRef.current = map

    /*
     * Настоящая OpenStreetMap.
     */
   L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  {
    minZoom: 11,
    maxZoom: 19,
    maxNativeZoom: 19,

    /*
     * Ключевая настройка для iPhone Retina.
     * Leaflet будет запрашивать тайлы повышенной
     * детализации вместо растягивания обычных.
     */
    detectRetina: true,

    /*
     * Обновляем карту прямо во время zoom-жеста.
     */
    updateWhenZooming: true,
    updateWhenIdle: false,

    /*
     * Держим соседние тайлы в памяти,
     * чтобы при движении не появлялась пустота.
     */
    keepBuffer: 4,

    attribution:
      '&copy; OpenStreetMap contributors',
  },
).addTo(map)

    /*
     * Тестовая позиция пользователя.
     *
     * Маленькая центральная точка +
     * еле заметный расходящийся SONAR.
     */
    L.marker(TEST_USER_POSITION, {
      icon: createUserIcon(),
      interactive: false,
      zIndexOffset: 1000,
    }).addTo(map)

    /*
     * Реальные бары.
     */
    bars.forEach((bar) => {
      const marker = L.marker(
        [
          bar.latitude,
          bar.longitude,
        ],
        {
          icon: createBarIcon(bar.featured),

          title: bar.name,

          keyboard: true,

          zIndexOffset:
            bar.featured
              ? 500
              : 100,
        },
      )

      marker.bindPopup(
        createPopupContent(bar),
        {
          className: 'bar-radar-popup',

          closeButton: true,

          maxWidth: 260,

          offset: [0, -9],
        },
      )

      marker.addTo(map)
    })

    /*
     * Leaflet иногда запускается раньше,
     * чем браузер окончательно рассчитает
     * размер мобильного контейнера.
     */
    const resizeTimer =
      window.setTimeout(() => {
        map.invalidateSize()
      }, 150)

    return () => {
      window.clearTimeout(resizeTimer)

      map.remove()

      mapRef.current = null
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="real-map"
      aria-label="Карта BAR RADAR"
    />
  )
}