import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";



const Form = () => {
  return (
    <div className="flex flex-col gap-2 w-[30%] relative">
      <div className="shadow-[0_0_5px_1px_rgba(0,0,0,0.4)] lg:block hidden">
        <div className="flex flex-col gap-2 p-3">
          <div className="w-full">
            <input
              type="text"
              placeholder="Search Memories "
              className="border-1 border-gray-300 text-gray-600 font-medium text-[15px] items-center py-1 px-2 w-full"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Search Tags "
              className="border-1 border-gray-300 px-2 w-full text-gray-600 font-medium text-[15px] items-center py-1"
            />
          </div>
          <div className="w-full">
            <button className="py-[10px] block w-full bg-blue-900 text-white font-medium text-[11px] cursor-pointer">
              SEARCH
            </button>
          </div>
        </div>
      </div>

      <div className="shadow-[0_0_5px_1px_rgba(0,0,0,0.4)] lg:block hidden">
        <h1 className="text-center pt-2 font-medium text-[14px] text-gray-600">
          Creating a Memory
        </h1>
        <div className="flex flex-col gap-2 p-3">
          <div className="w-full">
            <input
              type="text"
              placeholder="Title "
              className="border-1 border-gray-300 text-gray-600 font-medium text-[15px] items-center py-1 px-2 w-full"
            />
          </div>
          <div>
            <textarea
              type="text"
              placeholder="Message "
              className="border-1 border-gray-300 px-2 w-full text-gray-600 font-medium text-[15px] items-center pt-2 h-[90px]"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Tags "
              className="border-1 border-gray-300 px-2 w-full text-gray-600 font-medium text-[15px] items-center py-1"
            />
          </div>
          <div className="w-full">
              {/* 
                phone - 400px >= 600px
                tablet - 600px >= 1024px
                laptop 1024px >= 1400px
                desktop - 1400px upward
              */}
              
              <input type="file" className=" file:bg-blue-300 file:p-[5px] file:rounded-[30px] file:text-blue-700 file:text-[14px] hover:file:text-white text-[14px] file:cursor-pointer w-full"/>
          </div>
          <div className="w-full">
            <button className="py-[10px] block w-full bg-blue-900 text-white font-medium text-[11px] cursor-pointer">
              SUBMIT
            </button>
          </div>
          <div>
            <button className="text-white font-medium text-[11px] bg-[rgba(223,37,84,1)] py-[6px] w-full cursor-pointer">
              CLEAR
            </button>
          </div>
        </div>
      </div>

      <div className="p-2 shadow-[0_0_5px_1px_rgba(0,0,0,0.4)] md:block hidden  md:w-full">

      <div className="flex gap-8 justify-center">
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
    </div>
  );
};

export default Form;
