import React, { useState } from 'react'

import pic1 from '../../assets/poert1.png'
import pic2 from '../../assets/port2.png'
import pic3 from '../../assets/port3.png'


export default function Portfolio() {

    const [selectedImage, setSelectedImage] = useState(null);

    const handleImageClick=(imgSrc)=>{
          setSelectedImage(imgSrc)
    }

    const closeModal = () => {
    setSelectedImage(null);
  };

    

    const images=[pic1,pic2,pic3,pic3,pic2,pic1];


  return <>

<h1 className='text-center text-3xl  py-3'>PORTFOLIO COMPONENT</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 py-5 my-5 mx-5">
        

        {images.map((img, index) => (
          <div className="" key={index}>
            <div className="inner group">
              <div className="img relative">
                <img src={img} alt={`portfolio-${index}`} className='w-full' />
                <div
                  className="absolute inset-0 text-white opacity-0 group-hover:opacity-100 bg-teal-600 flex justify-center items-center transition-opacity duration-300 rounded-xl"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleImageClick(img)}
                >
                  <i className="fa-solid fa-plus text-5xl"></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

  
      {selectedImage && (
  <div
    className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
    style={{ zIndex: 1050 }}
    onClick={closeModal} 
  >
    <div
      className="relative"
      onClick={(e) => e.stopPropagation()}  
    >
      <img
      src={selectedImage}
      alt="Enlarged"
      className="max-h-[90vh] rounded shadow-lg"
      onClick={(e) => e.stopPropagation()}
    />
    </div>
  </div>
)}
  </>
}
