import React from 'react'
 import './Curious.css'
const Rightside = () => {

  const icons = [

   
        { img: 'figma/google.png' ,
            title:'Google Ads',
           detail:'4.8 Reviews '
        },
            
      
   
        { img: 'figma/robot7.png', 
             title:'Branding',
            detail:'Living Identities'
        },
       
   
  ];


    let uidesign= [
    {name:'Social', img :'figma/download.png'},
     {name:'Creatives', img :'figma/download.png'},
      {name:'Optimizations',img :'figma/download.png'},
       {name:'Leads',img :'figma/download.png'},
        {name:'Trending Things', img :'figma/download.png'},
  ]

  return (
   <div  className='relative'>
          {/* <img  src='/figma/frame.png' className="absolute left-[50%] top-[-7px] w-[15rem] h-[8rem]"/> */}
         
        <div className='relative top-[5rem]  right-[17rem]'>

      {
        icons.map((items, i) => (
            <div className={i ==0 ? 'googlecss' : 'robotcss' }>
                 <div> 
                    <img src={items.img} />
                    </div> 
                    <span>
                       <h5>{items.title}</h5>
                       <p className='text-sm text-slate-400'>{items.detail}</p>
                    </span>
                     
             
                </div>
       
        ))
      }
        </div>

        <div className="absolute w-[22rem] p-4 rounded-2xl h-[14rem] bg-white shadow-lg rotate-[11deg] overflow-hidden right-[7rem] top-[16rem]">

  <div >
      <img
      src="figma/elip4.png"
      className="absolute right-[-1rem] rotate-[6deg] top-[-0.5rem] "
      alt="ellipse 1"
    />

    <img
      src="figma/elip5.png"
      className="absolute right-[3rem] bottom-[3.5rem] -rotate-[12deg]"
      alt="ellipse 2 bottom"
    />
    <img
      src="figma/elip6.png"
      className="absolute right-[3rem] bottom-[3rem] -rotate-[12deg]"
      alt="ellipse 2 top"
    />
  </div>

  <div className="absolute z-10 space-y-2  ">
    <h2 className="text-xl font-semibold">Social Media Marketing</h2>
    <div className='bg-blue-700 w-[5rem] h-1'></div>
    <p className="text-xs text-gray-800 max-w-[300px]" >
      Unlock a world of possibilities of your brand. Our streamlined approach ensures that you can maximizze your Online Presence.
    </p>

    <div className="flex flex-wrap gap-2 max-w-[260px]">
      {uidesign.map((item, index) => (
        <span
          key={index}
          className="flex items-center gap-1 text-xs font-semibold rounded-md px-2 py-1"
          style={{ backgroundColor: '#C9C9C95C' }}
        >
          <img src={item.img} alt={item.name} className="w-3 h-3" />
          <p className="text-[0.5rem]">{item.name}</p>
        </span>
      ))}
    </div>
  </div>
</div>

<div className="absolute w-[21rem]  h-[12rem] p-4 rounded-2xl  shadow-xl -rotate-[19deg] overflow-hidden" style={{background:'linear-gradient(276.17deg, #C0C5F8 5.93%, #FFFFFF 94.07%)'
}}>
  {/* Icons Row */}
  <div className="flex items-center justify-between mb-4">
    <div className="flex gap-6">
      <img src="figma/facebook.png" alt="Facebook" className=" rotate-[10deg]" />
      <img src="figma/instagram.png" alt="Instagram" className="" />
       <div className="flex items-center gap-1 w-[6] text-black text-xs px-2 py-1 rounded-full " style={{background: '#D9D9D959'}}>
      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
      <span>Verified</span>
    </div>
    </div>

    {/* Verified Badge */}
   
  </div>

  {/* Title */}
  <h2 className="text-2xl font-bold leading-tight tracking-tight">META<br />Ads</h2>

  {/* Subtitle */}
  <p className="text-xs text-gray-500 mt-1">Ad Spend, Well Spent.</p>
</div>

    </div>
  )
}

export default Rightside