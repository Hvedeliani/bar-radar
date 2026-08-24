import { useState } from 'react'

import './App.css'

import RadarMap from './components/RadarMap'
import PetPage from './components/PetPage'
import EventPage from './components/EventPage'

import { bars } from './data/bars'


type ActiveTab =
  | 'radar'
  | 'pet'
  | 'events'



function RadarIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">

      <circle cx="24" cy="24" r="17" />

      <circle cx="24" cy="24" r="5" />

      <path d="M24 2v9M24 37v9M2 24h9M37 24h9" />

      <path d="M24 24 35 13" />

    </svg>
  )
}



function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">

      <path d="M4 6h16M7 12h10M10 18h4" />

    </svg>
  )
}



function LocateIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">

      <path d="M4 12 20 4l-8 16-2-7-6-1Z" />

    </svg>
  )
}





function App() {


  const [
    activeTab,
    setActiveTab,
  ] =
  useState<ActiveTab>('radar')



  const featuredBars =
    bars
      .filter(
        (bar) =>
          bar.featured,
      )
      .slice(
        0,
        3,
      )



  return (

    <main className="app-shell">


      <div className="crt-overlay" />



      <header className="header">


        <div className="brand">


          <div className="brand-icon">

            <RadarIcon />

          </div>



          <div className="brand-title">

            <h1>
              BAR RADAR
            </h1>


            <span>
              NIGHT NETWORK
            </span>


          </div>


        </div>




        <button
          type="button"
          className="city-selector"
        >

          KRASNOYARSK

          <span>
            ⌄
          </span>


        </button>


      </header>





      {
        activeTab === 'radar' && (

          <>


            <nav className="top-navigation">


              <button
                type="button"
                className="active"
              >

                КАРТА

              </button>



              <button
                type="button"
                onClick={() =>
                  setActiveTab('events')
                }
              >

                СОБЫТИЯ

              </button>



              <button type="button">

                ИЗБРАННОЕ

              </button>



              <button type="button">

                ПРОФИЛЬ

              </button>



            </nav>





            <section className="map-panel">


              <RadarMap />



              <div className="map-phosphor-filter" />

              <div className="map-grid-overlay" />

              <div className="map-glow" />




              <div className="floating-controls">


                <button type="button">

                  <FilterIcon />

                </button>



                <button type="button">

                  <LocateIcon />

                </button>


              </div>




              <div className="pet-signal">


                <span className="pet-dot" />


                FOX // LV.03


              </div>




              <div className="map-coordinate">


                <span>
                  KRASNOYARSK // LIVE
                </span>


                <span>
                  56.0116 N · 92.8702 E
                </span>


              </div>



            </section>





            <section className="recommendations">


              <div className="recommendations-header">


                <h2>
                  КУДА СЕЙЧАС?
                </h2>



                <button type="button">

                  СМОТРЕТЬ ВСЕ

                </button>


              </div>





              <div className="ranking-list">


                {
                  featuredBars.map(
                    (
                      bar,
                      index,
                    ) => (


                      <button

                        key={bar.id}

                        type="button"

                        className="ranking-card"

                      >


                        <span className="ranking-number">

                          {
                            String(
                              index + 1,
                            )
                            .padStart(
                              2,
                              '0',
                            )
                          }

                        </span>





                        <div className="ranking-main">


                          <div className="ranking-name-row">


                            <strong>

                              {bar.name}

                            </strong>



                            <span className="ranking-signal">

                              ●

                            </span>


                          </div>



                          <span>

                            {bar.address}

                          </span>



                        </div>



                        <div className="ranking-count">


                          <strong>

                            ›

                          </strong>


                          <span>

                            INFO

                          </span>


                        </div>



                      </button>


                    ),
                  )
                }



              </div>


            </section>



          </>

        )
      }







      {
        activeTab === 'pet' && (

          <PetPage />

        )
      }







      {
        activeTab === 'events' && (

          <EventPage />

        )
      }







      <nav className="bottom-navigation">





        <button

          type="button"

          className={
            activeTab === 'radar'
              ? 'active'
              : ''
          }


          onClick={() =>
            setActiveTab('radar')
          }

        >

          <span className="nav-radar">

            <RadarIcon />

          </span>


          <b>
            РАДАР
          </b>


        </button>







        <button

          type="button"

          className={
            activeTab === 'pet'
              ? 'active'
              : ''
          }


          onClick={() =>
            setActiveTab('pet')
          }

        >


          <span className="nav-star">

            ☆

          </span>


          <b>
            ПИТОМЕЦ
          </b>



        </button>







        <button

          type="button"

          className={
            activeTab === 'events'
              ? 'active'
              : ''
          }


          onClick={() =>
            setActiveTab('events')
          }

        >


          <span className="nav-event">

            ◇

          </span>



          <b>
            СОБЫТИЯ
          </b>



        </button>







        <button type="button">


          <span className="nav-profile">

            ○

          </span>



          <b>
            ПРОФИЛЬ
          </b>


        </button>



      </nav>



    </main>

  )
}



export default App