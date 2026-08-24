import {
  useEffect,
  useState,
} from 'react'

import './EventPage.css'

import { bars } from '../data/bars'

import {
  getEvents,
} from '../services/eventsService'

import type {
  BarEvent,
} from '../data/events'


export default function EventPage(){

  const [
    events,
    setEvents,
  ] = useState<BarEvent[]>([])


  useEffect(()=>{

    getEvents()
      .then(setEvents)

  },[])



  return (

    <section className="events-page">


      <div className="events-status">

        <span />

        EVENT NETWORK ONLINE

      </div>



      <h1>
        СОБЫТИЯ
      </h1>



      <div className="events-list">


      {
        events.map((event)=>{


          const bar =
            bars.find(
              item =>
              item.id === event.barId
            )


          if(!bar){
            return null
          }


          return (

          <article
            className="event-card"
            key={event.id}
          >


            <div className="event-icon">

              {event.icon}

            </div>



            <div className="event-main">


              <span className="event-bar">

                {bar.name}

              </span>


              <h2>

                {event.title}

              </h2>



              <p>

                {event.description}

              </p>



              <time>

                {event.time}

              </time>


            </div>



            <button>

              INFO

            </button>


          </article>

          )


        })
      }


      </div>


    </section>

  )

}