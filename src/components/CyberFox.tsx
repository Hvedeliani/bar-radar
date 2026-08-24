import {
  useEffect,
  useRef,
} from 'react'

import cyberFoxAnimation from '../assets/pets/cyber-fox-idle.png'


const FRAME_WIDTH = 128
const FRAME_HEIGHT = 128



const animations = {

  idle: {
    frames: [
      0,
    ],
    speed: 1000,
    weight: 0,
  },


  tail: {
    frames: [
      0,
      1,
      2,
      3,
      4,
      5,
    ],
    speed: 130,
    weight: 35,
  },


  blink: {
    frames: [
      6,
      7,
      8,
      9,
      10,
    ],
    speed: 120,
    weight: 50,
  },


  lick: {
    frames: [
      11,
      12,
      13,
      14,
      15,
      16,
    ],
    speed: 160,
    weight: 15,
  },

}


type AnimationName =
  keyof typeof animations



export default function CyberFox() {


  const canvasRef =
    useRef<HTMLCanvasElement | null>(null)



  useEffect(() => {


    const canvas =
      canvasRef.current


    if (!canvas) {
      return
    }


    const ctx =
      canvas.getContext('2d')


    if (!ctx) {
      return
    }


    canvas.width =
      FRAME_WIDTH

    canvas.height =
      FRAME_HEIGHT


    ctx.imageSmoothingEnabled =
      false



    const sprite =
      new Image()


    sprite.src =
      cyberFoxAnimation



    let currentAnimation:
      AnimationName =
      'idle'


    let animationFrameIndex =
      0



    let timer:
      number | null =
      null



    let disposed =
      false



    /*
      Выбираем следующее действие
      как поведение животного
    */

    const chooseBehavior =
      () => {


        const list = [
          {
            name:'tail',
            weight:35,
          },

          {
            name:'blink',
            weight:50,
          },

          {
            name:'lick',
            weight:15,
          },
        ] as const



        const total =
          list.reduce(
            (sum,item)=>
              sum + item.weight,
            0,
          )



        let random =
          Math.random()
          *
          total



        for(
          const item of list
        ){

          random -=
            item.weight


          if(random <= 0){

            return item.name

          }

        }


        return 'blink'

      }



    const drawFrame =
      (
        frame:number,
      )=>{


        ctx.clearRect(
          0,
          0,
          FRAME_WIDTH,
          FRAME_HEIGHT,
        )


        ctx.drawImage(

          sprite,

          frame *
          FRAME_WIDTH,

          0,

          FRAME_WIDTH,
          FRAME_HEIGHT,


          0,
          0,

          FRAME_WIDTH,
          FRAME_HEIGHT,

        )


      }





    const playAnimation =
      (
        name:AnimationName,
      )=>{


        currentAnimation =
          name


        animationFrameIndex =
          0


        nextFrame()

      }



    const nextFrame =
      ()=>{


        if(disposed){
          return
        }


        const animation =
          animations[
            currentAnimation
          ]



        const frame =
          animation.frames[
            animationFrameIndex
          ]



        drawFrame(frame)



        animationFrameIndex++



        /*
          закончили действие
        */

        if(
          animationFrameIndex
          >=
          animation.frames.length
        ){


          currentAnimation =
            'idle'


          animationFrameIndex =
            0



          drawFrame(0)



          /*
            случайная пауза
            перед следующим событием
          */

          const pause =
            2500 +
            Math.random()
            *
            5000



          timer =
            window.setTimeout(
              ()=>{

                playAnimation(
                  chooseBehavior()
                )

              },
              pause,
            )


          return

        }



        timer =
          window.setTimeout(
            nextFrame,
            animation.speed,
          )

      }




    sprite.onload =
      ()=>{


        console.log(
          'CYBER FOX READY',
          sprite.naturalWidth,
          sprite.naturalHeight,
        )


        /*
          старт
        */

        drawFrame(0)


        timer =
          window.setTimeout(
            ()=>{

              playAnimation(
                chooseBehavior()
              )

            },
            4000,
          )

      }




    return()=>{

      disposed =
        true


      if(timer){
        window.clearTimeout(timer)
      }

    }



  },[])



  return (

    <div
      className="fox-animation"
      role="img"
      aria-label="Cyber Fox"
    >

      <div className="fox-sprite-layer">


        <canvas

          ref={canvasRef}

          className="fox-animation-canvas"

        />


        <div className="fox-overlay fox-overlay-shadow" />

        <div className="fox-overlay fox-overlay-green" />

        <div className="fox-overlay fox-overlay-red" />

        <div className="fox-overlay fox-overlay-smoke" />


      </div>


      <div className="fox-floor-light" />


    </div>

  )

}