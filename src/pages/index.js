import React from 'react'
import Navbar from '../component/Navbar'
import TopSlider from '@/component/TopSlider'
import Herosection from '@/component/Herosection'
import Marqueesection from '@/component/Marqueesection'
import Categorysection from '@/component/Categorysection'
import Productsection from '@/component/Productsection'
import OfferBanner from '@/component/OfferBanner'
import Bestsellersection from '@/component/Bestsellersection'
import SliderSection from '@/component/SliderSection'
import Review from '@/component/Review'
import Videosection from '@/component/Videosection'
import BrandSEction from '@/component/BrandSEction'
import Footer from '@/component/Footer'




function index() {
  return (
    <>
    <Navbar/>
    <TopSlider/>
    <Herosection/>
    <Marqueesection/>
    <Categorysection/>
    <Productsection/>
    <OfferBanner/>
    <Bestsellersection/>
    <SliderSection/>
    <Review/>
     <Productsection/>
     
     <Videosection/>
<BrandSEction/>
     <Footer/>
        
    </>
  )
}

export default index;