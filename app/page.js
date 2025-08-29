import Navbar from "@/components/Navbar";
import React from "react";
import Card from "../components/Card";
import Form from "../components/Form"
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";


function page() {
  return (
    <div className="">
      <Navbar />
      <div className="mx-auto w-[80%] xl:w-[1200px]">
        <div className="lg:flex gap-4 md" >
          <div className="grid w-[90%] lg:grid-cols-4 gap-4 md:grid-cols-2  ">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
              return <Card key={num} />;
            })}
          </div>
           <div className="p-2 shadow-[0_0_5px_1px_rgba(0,0,0,0.4)] md:hidden block rounded-[8px] w-full">
          
                <div className="flex gap-50 justify-center">
                  <div className="border flex justify-center align-center w-5 h-5 rounded-[10px] text-gray-600">
                    <IoIosArrowBack className="text-gray-600" />
                  </div>
                  <div className="border flex justify-center align-center w-5 h-5 text-[12px] rounded-[10px] text-gray-600">1
                    
                  </div>
                  <div className="border flex justify-center align-center w-5 h-5 rounded-[10px] text-gray-600">
                    <IoIosArrowForward className="text-gray-600"/>
                  </div>
          
          
                </div>
                </div>
          <Form/>
        </div>
      </div>
    </div>
  );
}

export default page;
