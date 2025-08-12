// constants
import { testimonials } from "../constants"

// assets


const Testimonials = () => {
  return (
    <div className="mt-10 tracking-wide">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20">What people are saying</h2>
      <div className="flex flex-wrap justify-center">
        {testimonials.map((testimonial, index) => (
            <div key={index} className="w-full sm:w-1/3 lg:w-1/3 px-4 py-2">
                <div className="bg-neutral rounded-md p-6 text-md border border-neutral-800 font-thin">
                    <p className="text-gray-300 mb-4">{testimonial.text}</p>
                    <div className="flex mt-8 items-center justify-center">
                        <img src={testimonial.image} alt={testimonial.user} className="w-12 h-12 rounded-full mr-6 border border-neutral-300"/>
                        <div>
                            <h6 className="text-lg font-semibold text-gray-200">{testimonial.user}</h6>
                            <p className="text-sm text-neutral-600 italic font-normal">{testimonial.company}</p>
                        </div>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials
