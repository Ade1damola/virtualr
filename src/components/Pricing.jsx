// icons
import { CheckCircle2 } from "lucide-react"

// constants
import { pricingOptions } from "../constants"

const Pricing = () => {
  return (
    <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wider">Pricing</h2>
        <div className="flex flex-wrap">
            {pricingOptions.map((options, index) => (
                <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-2">
                    <div className="border border-neutral-700 p-10 rounded-xl">
                        <p className="text-4xl mb-8">
                            {options.title}
                            {options.title === "Pro" && <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text text-xl mb-4 ml-2">(Most Popular)</span>}
                        </p>
                        <p className="mb-8">
                            <span className="text-4xl mt-6 mr-2">{options.price}</span>
                            <span className="text-neutral-400 tracking-tight">/Month</span>
                        </p>
                        <ul className="">
                            {options.features.map((feature, index) => (
                                <li key={index} className="flex items-center mt-8">
                                    <CheckCircle2 />
                                    <span className="ml-2">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <a href="#" className="inline-flex justify-center items-center w-full h-12 mt-20 p-5 tracking-tight text-xl border border-orange-900 hover:bg-orange-900 transition duration-200">Subscribe</a>
                    </div>
                </div>
        
            ))}
        </div>
    </div>
  )
}

export default Pricing
