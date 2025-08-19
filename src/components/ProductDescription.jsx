import React from 'react'

const ProductDescription = () => {
  return (
    <div className="mt-20">
        <div className="flex gap-3 mb-4">
            <button className="btn_dark_rounded !rounded-none !text-xs !py-[6px] w-36">Description</button>
            <button className="btn_dark_outline !rounded-none !text-xs !py-[6px] w-36">Care Guide</button>
            <button className="btn_dark_outline !rounded-none !text-xs !py-[6px] w-36">Size Guide</button>
        </div>
        <div className="">
            <p className='text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit dolorum animi repellat, voluptates adipisci voluptatibus perspiciatis corrupti! Culpa quam quidem possimus unde placeat aliquid repudiandae totam eum iure. Debitis suscipit asperiores similique incidunt nemo harum, quisquam, ipsum tempora quo numquam a facilis quidem. Nihil, labore. Ratione, eligendi! Ea, et ipsam?</p>
            <p className='text-sm'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quasi quam libero repudiandae eaque assumenda modi maxime nihil enim accusamus. Labore repellat aperiam alias sed odit, sequi accusantium illo sint quos?</p>
        </div>
    </div>
  )
}

export default ProductDescription