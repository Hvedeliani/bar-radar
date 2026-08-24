import {
  events,
  type BarEvent,
} from '../data/events'


export async function getEvents(): Promise<BarEvent[]> {

  return new Promise(
    (resolve) => {

      setTimeout(
        () => {

          resolve(events)

        },
        300,
      )

    },
  )

}