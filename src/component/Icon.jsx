import React from 'react'
import './Iconcss.css'
const Icon = () => {

    let images = [
        { src: 'figma/figma.png', className: 'figma' },
         { src: 'figma/aws.png', className: 'aws' },
          { src: 'figma/n.png', className: 'n' },
           { src: 'figma/seo.png', className: 'seo' },
            { src: 'figma/nft.png', className: 'nft' },
             {src: 'figma/chat.png', className: 'chat' },
    ]

      let cardData = [
   {
      image: 'figma/1.png',
      title: 'Salasar Tech',
      left_des: 'Tired of Your 9-5?',
      right_des:'Posting but getting Zero traction?',
       left_title:'Dreaming of your own brand?',
        right_title:'Social Media Marketing',
        icon:"fa-solid fa-arrow-right",
        className:'leftside1'
    },
    {
      image: 'figma/2.png',
      title: 'Salasar Tech',
       left_des: 'quit Dreaming, Start Building',
      
        className:'leftside2'
      
    },
    {
      image: 'figma/frame1.png',
       className:'leftside3'
    
    },

     {
      image: 'figma/1.png',
      title: 'Salasar Tech',
      right_des:'Posting but getting Zero traction?',
        right_title:'Social Media Marketing',
        icon:"fa-solid fa-arrow-right",
        className:'rightside1'
    },
    {
      image: 'figma/2.png',
      title: 'salasar Tech',
      
       right_des:'Start online Business?',
       className:'rightside2',
    },
    {
      image: 'figma/frame1.png',
       className:'rightside3',
    },
  ]
  return (
    <div className='flex justify-evenly pt-1'>

<div className="flex  justify-center gap-6 relative">

       {
        cardData.slice(0, 3).map((item, i )=> (
          <div className={`${item.className} flex gap-2 justify-center  items-center   `}>
            <div>
              {
                  i < 2 ? <img  src={item.image} className=' w-[3rem] h-[3rem]' /> : <img  src={item.image} className='w-[11rem]' />
              }
              </div>     
                 <div >
                  <p className='text-[0.6rem] pb-0 mb-0 text-slate-400'>{item.title}</p>
                    <p className='text-[0.7rem] pb-0 mb-0'>{item. left_des}</p>

                    {/* {
                      i === 0 ? <span className=' text-[0.8rem] flex align-middle pb-0 mb-0' > <i className={`${item.icon} text-[#2D2D2D] text-xs`}></i>  <p className='pb-0 mb-0 text-[0.7rem]'>{item.left_title}</p></span> : ''
                    } */}
                   
                  </div>
            </div>  
           
        ))
       }
     
    </div>
    <div className="image-container h-[10rem]">
      {images.map((item, index) => (
        <div>

            <img key={index} src={item.src} className={item.className} alt={`img-${index}`} />
            </div>
      ))}
    </div>

<div className=" justify-center gap-6 relative">

       {
        cardData.slice(3, 6).map((item, i )=> (
          <div className={`${item.className} flex gap-2 justify-center  items-center   `}>
            <div>
              {
                  i < 2 ? <img  src={item.image} className=' w-[3rem] h-[3rem]' /> : <img  src={item.image} className='w-[11rem]' />
              }
              </div>     
                 <div >
                  <p className='text-[0.6rem] pb-0 mb-0 text-slate-400'>{item.title}</p>
                    <p className='text-[0.7rem] pb-0 mb-0'>{item. right_des}</p>

                    {/* {
                      i === 0 ? <span className=' text-[0.8rem] flex align-middle pb-0 mb-0' > <i className={`${item.icon} text-[#2D2D2D] text-xs`}></i>  <p className='pb-0 mb-0 text-[0.7rem]'>{item.right_title}</p></span> : ''
                    } */}
                   
                  </div>
            </div>  
           
        ))
       }
     
    </div>

    </div>
  )
}

export default Icon