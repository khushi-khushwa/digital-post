import React from 'react';
 import './Curious.css'
const Leftside = () => {

  const icons = [
    {
      name: 'Blockchain',
      icon: [
        { img: 'figma/b1.png' },
        { img: 'figma/b2.png' },
        { img: 'figma/b3.png' },
        { img: 'figma/b4.png' },
        { img: 'figma/b5.png' }
      ]
    },
    {
      name: 'Automation',
      icon: [
        { img: 'figma/a1.png' },
        { img: 'figma/a2.png' },
        { img: 'figma/a3.png' },
        { img: 'figma/a4.png' },
        { img: 'figma/a5.png' }
      ]
    }
  ];

  let uidesign= [
    {name:'Figma', img :'figma/figma2.png'},
     {name:'Adobe XD', img :'figma/xd.png'},
      {name:'Wireframe', img :'figma/wireframelogo.png'},
       {name:'Prototype', img :'figma/mobile.png'},
        {name:'Design System', img :'figma/download.png'},
  ]

  return (
    <div  className='relative'>
          {/* <img  src='/figma/frame.png' className="absolute left-[50%] top-[-7px] w-[15rem] h-[8rem]"/> */}
         
         <div className='absolute  top-[2rem] p-4 rounded-2xl  shadow-xl   left-[-4rem] w-[21rem] h-[13rem]' style={{background:'linear-gradient(276.17deg, #C0C5F8 5.93%, #FFFFFF 94.07%)',  zIndex: 9999, transform:'rotate(30deg)'}}>
    <div className='flex flex-col justify-center  items-center'>
  <p>Artifical Intelligence</p>
<p>Startup Growth</p>
    </div>
          
<div className='flex gap-4  items-center justify-end'>
   <div className="h-[6rem] w-[3rem]  bg-[#ACB6F8] rounded-md flex items-center justify-center mobile">
      <p className="text-white text-xs font-semibold">Mobile</p>
    </div>
               <div className="h-[6rem] w-[3rem]  bg-[#737FE8] rounded-md flex items-center justify-center  relative application">
      <p className="text-white text-xs font-semibold">Web-Application</p>
      </div>

</div>
           
         </div>
        

        {/* <div className="relative w-[14rem] h-[8rem] p-4 rounded-2xl bg-gradient-to-br from-white to-[#E6E3FB] shadow-xl -rotate-[12deg] overflow-hidden">

  <h3 className="text-[0.7rem] text-black font-semibold mb-2">
    Artificial Intelligence
  </h3>


  <div className="flex gap-2 mt-3">

    <div className="h-[4rem] w-[2.5rem] bg-[#ACB6F8] rounded-md flex items-center justify-center rotate-[90deg]">
      <p className="text-white text-xs font-semibold">Mobile</p>
    </div>


    <div className="h-[4rem] w-[2.5rem] bg-[#737FE8] rounded-md flex items-center justify-center rotate-[90deg] relative">
      <p className="text-white text-xs font-semibold">Web-Application</p>

      <div className="absolute -left-[1.8rem] top-[50%] translate-y-[-50%]">
        <div className="w-[2rem] h-[2px] bg-[#C965FF] rotate-[-30deg] origin-left"></div>
        <div className="w-3 h-3 bg-[#C965FF] rounded-full absolute -right-[0.5rem] top-[50%] -translate-y-1/2"></div>
      </div>
    </div>
  </div>
</div> */}

        <div className='relative top-[4rem]  left-[18rem] '>

      {
        icons.map((items, i) => (
            <div className={i !==0 ? 'automationcss' : 'blockchaincss' }>
               <div key={i} className='space-y-2'>
                <h3>{items.name}</h3>
                <div className="flex gap-5 ">
                  {
                    items.icon.map((iconObj, j) => (
                      <div key={j}>
                        <img src={iconObj.img} alt={`icon-${j}`} />
                      </div>
                    ))
                  }
                </div>
              </div>
             
                </div>
       
        ))
      }
        </div>

 <div className="absolute w-[22rem] p-4 rounded-2xl h-[14rem] bg-white shadow-lg -rotate-[12deg] overflow-hidden left-[8rem] top-[16rem]">
  {/* Gradient Blob (top-right corner) */}
  <div >
      <img
      src="figma/elip1.png"
      className="absolute right-[-1rem] rotate-[24deg] top-[-0.5rem]"
      alt="ellipse 1"
    />

    <img
      src="figma/elip2.png"
      className="absolute right-[3rem] bottom-[3.5rem] -rotate-[12deg]"
      alt="ellipse 2 bottom"
    />
    <img
      src="figma/elip3.png"
      className="absolute right-[3rem] bottom-[3rem] -rotate-[12deg]"
      alt="ellipse 2 top"
    />
  </div>


  <div className="relative z-10 space-y-2">
    <h2 className="text-xl font-semibold">UI/UX Designing</h2>
    <div className='bg-blue-700 w-[5rem] h-1'></div>
    <p className="text-xs text-gray-800">
      Crafting intuitive, aesthetic, and user-friendly digital experiences
    </p>

    <div className="flex flex-wrap gap-2 max-w-[220px]">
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


           


    </div>
  );
}

export default Leftside;

// <div class="relative bg-white rounded-3xl p-6 max-w-xs w-full shadow-lg" style="transform: rotate(-15deg);">
//    <div class="absolute top-0 right-0 w-24 h-24 rounded-full" style="background: linear-gradient(135deg, #f97316, #a855f7); clip-path: ellipse(70% 70% at 70% 30%);">
//     <img alt="Decorative gradient shape in orange to purple" class="w-full h-full object-cover rounded-full" height="96" src="https://storage.googleapis.com/a1aa/image/d8936b37-0c6c-4c5c-2fb2-00f205cc6174.jpg" width="96"/>
//    </div>
//    <h2 class="text-xl font-bold leading-tight mb-2">
//     UI/UX Designing
//    </h2>
//    <p class="text-sm text-gray-800 mb-4 max-w-[220px]">
//     Crafting intuitive, aesthetic, and user-friendly digital experiences
//    </p>
   
//   </div>