export type BarEvent = {

  id: string

  barId: string

  title: string

  description: string

  time: string

  category: string

  icon: string

}



export const events: BarEvent[] = [

  {
    id:'welcome-night',

    barId:'welcome',

    title:'CYBER NIGHT',

    description:
    'DJ сет и неоновая атмосфера',

    time:'22:00',

    category:'music',

    icon:'◇'
  },


  {
    id:'papas-beer',

    barId:'papas',

    title:'BEER FEST',

    description:
    'Специальное меню и дегустация',

    time:'20:00',

    category:'food',

    icon:'🔥'
  },


  {
    id:'shtab-live',

    barId:'shtab',

    title:'LIVE SESSION',

    description:
    'Живая музыка в центре города',

    time:'21:30',

    category:'music',

    icon:'♪'
  }

]