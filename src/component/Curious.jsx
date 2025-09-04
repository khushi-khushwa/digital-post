import React from 'react'
import './Curious.css'
import Leftside from './Leftside'
import Rightside from './Rightside'

const Curious = () => {

    let images = [
       
        { src: 'figma/robot2.png' },
         { src: 'figma/satallite.png'},
            { src: 'figma/robot4.png'},
             {src: 'figma/robot5.png'},
              { src: 'figma/robot1.png'},
               { src: 'figma/robot3.png'},
             { src: 'figma/robot6.png'},
    ]

        let peopleImages = [
       
        { src: 'figma/image1.png' ,className:'image1' },
         { src: 'figma/image2.png' ,className:'image2'},
            { src: 'figma/image3.png' ,className:'image3'},
             {src: 'figma/image4.png' ,className:'image4'},
              {src: 'figma/image4.png' ,className:'image4'},
               {src: 'figma/whiteimage1.png' ,className:'whiteimage1'},
                {src: 'figma/whiteimage2.png' ,className:'whiteimage2'},
                 {src: 'figma/whiteimage3.png' ,className:'whiteimage3'},
             
    ]
  return (
    <div className='flex  justify-between pt-5'> 
     
    <Leftside></Leftside>
      

    <div className="backgroundColor h-[30rem] w-[49rem] relative z-20 mt-[3rem]  rounded-lg">
        <div className=' '>
           {
            peopleImages.map((image, i)=> (
                <div >
                    <img  src={image.src} className={`${image.className}`}/>
                    </div>
            ))
           }
        </div>
  <div className="text-center space-y-4 flex justify-center items-center flex-col">
    <div className='pt-10'>

    <h1 className="text-3xl font-bold">Curious About IoT..?</h1>
    <h4 className="text-xl">Why Not Create It?</h4>
    </div>

     {/* <img src="figma/whiteimage1.png"/> */}
    <div className="w-[7.8rem] h-[33px] bg-gradient-to-r from-[#B39EFE] to-white rounded-full border border-[#C9BAF8] shadow-md flex items-center justify-between px-3 text-sm font-medium">
  <div className="flex items-center gap-1">
    <img src="/figma/robot.png" alt="icon" className="h-4 w-4" />
    <span className="text-[#2D2D2D]">Pracpoint</span>
  </div>
  <i className="fa-solid fa-arrow-right text-[#2D2D2D] text-xs"></i>

    
</div>

<div  className='space-y-6'>
    <div className='flex gap-4 justify-center'>
        {
            images.slice(0,2).map((item, i)=>(
                <img kry={i}  src={item.src}  alt={`img-${i}`}/>
            ))
        }
    </div>
     <div className="flex gap-4 justify-center">
        {images.slice(2, 5).map((item, idx) => (
          <img key={idx + 2} src={item.src} alt={`img-${idx + 2}`} />
        ))}
      </div>

       <div className="flex gap-4 justify-center">
        {images.slice(5, 7).map((item, idx) => (
          <img key={idx + 5} src={item.src} alt={`img-${idx + 5}`}  />
        ))}
      </div>
</div>

   
  </div>
</div>
<div>
   <Rightside></Rightside>
</div>
    </div>

  )
}

export default Curious