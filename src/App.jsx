import { IoIosArrowDown } from "react-icons/io";
import photo1 from "./assets/Group 1.png";
import photo2 from "./assets/Units Icon.png";
import photo3 from "./assets/Noise.png";
import photo4 from "./assets/sunny.png";
import photo5 from "./assets/rain.png";
import photo6 from "./assets/drizzle.png";
import photo7 from "./assets/sun.png";
import photo8 from "./assets/partly.png";
import photo9 from "./assets/stomars.png";
import photo10 from "./assets/Weather Icon.png";
import photo11 from "./assets/Fog.png";

export default function App() {
  return (
    <div className="w-full h-auto flex justify-center bg-[#02012C]">
      <div className=" container w-full  flex flex-col">

        <header className="flex justify-between items-center p-4">
          <div className="left flex gap-2.5 items-center">
            <img
              className="w-[27.9px] h-[17.5px] md:w-[39px] md:h-10"
              src={photo1}
            />
            <h1 className="text-white font-bold text-[15.4px] md:text-[22px]">
              Weather Now
            </h1>
          </div>
          <div className="w-[89px] h-[33px] md:w-[119px] md:h-[43px] bg-[#262540] rounded-xl flex items-center gap-3 p-3">
            <img className="w-3.5 h-3.5 md:w-4 md:h-4 " src={photo2} />
            <p className="text-white  text-[14.4px] md:text-[16px]">Units</p>
            <IoIosArrowDown  className="text-white"/>
          </div>  
        </header>

        <div className="content mt-16 flex justify-center">
          <h1 className="text-white font-bold text-[52px] text-center pl-4 pr-4">
            How’s the sky looking today?
          </h1>
        </div>

        <div className="flex flex-wrap pl-4 pr-4 mt-16 justify-center gap-4">
          <input
            className="w-[526px] h-14 bg-[#262540] rounded-xl text-[20px] text-[#D4D3D9] p-3 "
            placeholder=" Search for a place..."
          />
          <button className=" w-[526px] h-14 md:w-[114px] md:h-14 bg-[#4658D9] rounded-xl text-white text-[20px]">
            search
          </button>
        </div>

        <div className="islam pl-4 pr-4  mt-16 flex flex-wrap justify-between ">
          <div>
            <div
              className="w-full h-[343px] md:w-[800px] md:h-[286px] bg-cover bg-center flex items-center rounded-2xl justify-center md:justify-between flex-wrap"
              style={{ backgroundImage: `url(${photo3})` }}
            >
              <div className="flex gap-3 flex-col pt-5  pl-5 ">
                <h1 className="text-white text-[28px] text-bold ">
                  Berlin, Germany
                </h1>
                <h1 className="text-[#FFFFFF] text-[18px] opacity-80 ">
                  Tuesday, Aug 5, 2025
                </h1>
              </div>
              <div className="flex items-center p-5  w-[294px]">
                <img className="w-[120px] h-[120px]" src={photo4} />
                <h1 className="text-[96px] text-white">20°</h1>
              </div>
            </div>

            <div className="mt-8 flex gap-3 md:gap-6 flex-wrap">
              <div className="w-[163.5px] h-[118px] md:w-[182px] bg-[#3C3B5E] flex flex-col rounded-2xl pt-5 pb-5 pl-5 gap-3">
                <h1 className="text-[#D4D3D9] text-[18px]">Feels Like</h1>
                <p className="text-white  text-[32px]">18°</p>
              </div>
              <div className="w-[163.5px] h-[118px] md:w-[182px] bg-[#3C3B5E] flex flex-col rounded-2xl pt-5 pl-5 gap-3">
                <h1 className="text-[#D4D3D9] text-[18px]">Humidity</h1>
                <p className="text-white  text-[32px]">46%</p>
              </div>
              <div className="w-[163.5px] h-[118px] md:w-[182px] bg-[#3C3B5E] flex flex-col rounded-2xl pt-5 pl-5 gap-3">
                <h1 className="text-[#D4D3D9] text-[18px]">Wind</h1>
                <p className="text-white  text-[32px]">14 km/h</p>
              </div>
              <div className="w-[163.5px] h-[118px] md:w-[182px] bg-[#3C3B5E] flex flex-col rounded-2xl pt-5 pl-5 gap-3">
                <h1 className="text-[#D4D3D9] text-[18px]">Precipitation</h1>
                <p className="text-white  text-[32px]">0 mm</p>
              </div>
            </div>

            <h1 className="text-white text-[20px] mb-5 mt-12">
              Daily forecast
            </h1>

            <div className="w-full md:w-[800px] flex flex-wrap gap-3.5 md:gap-4 mb-5">
              <div className="w-[103.5px] h-[165px] md:w-[100px] bg-[#3C3B5E] rounded-2xl flex flex-col items-center pt-4 pb-4 gap-[10.5px] ">
                <h1 className="text-white text-[18px] ">tue</h1>
                <img className=" w-[60px] h-[60px]" src={photo5} />
                <div className="flex gap-3">
                  <h1 className="text-white text-[16px]">20°</h1>
                  <span className="text-white text-[16px] ">14°</span>
                </div>
              </div>

              <div className="w-[103.5px] h-[165px] md:w-[100px] bg-[#3C3B5E] rounded-2xl flex flex-col items-center pt-4 pb-4 gap-[10.5px]">
                <h1 className="text-white text-[18px] ">wed</h1>
                <img className=" w-[60px] h-[60px]" src={photo6} />
                <div className="flex gap-3">
                  <h1 className="text-white text-[16px]">21°</h1>
                  <span className="text-white text-[16px] ">15°</span>
                </div>
              </div>

              <div className="w-[103.5px] h-[165px] md:w-[100px] bg-[#3C3B5E] rounded-2xl flex flex-col items-center pt-4 pb-4 gap-[10.5px]">
                <h1 className="text-white text-[18px] ">thu</h1>
                <img className=" w-[60px] h-[60px]" src={photo7} />
                <div className="flex gap-3">
                  <h1 className="text-white text-[16px]">24°</h1>
                  <span className="text-white text-[16px] ">14°</span>
                </div>
              </div>

              <div className="w-[103.5px] h-[165px] md:w-[100px] bg-[#3C3B5E] rounded-2xl flex flex-col items-center pt-4 pb-4 gap-[10.5px]">
                <h1 className="text-white text-[18px] ">fri</h1>
                <img className=" w-[60px] h-[60px]" src={photo8} />
                <div className="flex gap-3">
                  <h1 className="text-white text-[16px]">25°</h1>
                  <span className="text-white text-[16px] ">13°</span>
                </div>
              </div>

              <div className="w-[103.5px] h-[165px] md:w-[100px] bg-[#3C3B5E] rounded-2xl flex flex-col items-center pt-4 pb-4 gap-[10.5px]">
                <h1 className="text-white text-[18px] ">sat</h1>
                <img className=" w-[60px] h-[60px]" src={photo9} />
                <div className="flex gap-3">
                  <h1 className="text-white text-[16px]">21°</h1>
                  <span className="text-white text-[16px] ">15°</span>
                </div>
              </div>

              <div className="w-[103.5px] h-[165px] md:w-[100px] bg-[#3C3B5E] rounded-2xl flex flex-col items-center pt-4 pb-4 gap-[10.5px]">
                <h1 className="text-white text-[18px] ">sun</h1>
                <img className=" w-[60px] h-[60px]" src={photo10} />
                <div className="flex gap-3">
                  <h1 className="text-white text-[16px]">25°</h1>
                  <span className="text-white text-[16px] ">16°</span>
                </div>
              </div>

              <div className="w-[103.5px] h-[165px] md:w-[100px] bg-[#3C3B5E] rounded-2xl flex flex-col items-center pt-4 pb-4 gap-[10.5px]">
                <h1 className="text-white text-[18px] ">mon</h1>
                <img className=" w-[60px] h-[60px]" src={photo11} />
                <div className="flex gap-3">
                  <h1 className="text-white text-[16px]">24°</h1>
                  <span className="text-white text-[16px] ">15°</span>
                </div>
              </div>
            </div>
          </div>

          <div className=" w-[343px] h-[685px] md:w-[384px] md:h-[693px] bg-[#262540] rounded-2xl mb-5 pl-6 pt-[30.5px] pr-6 flex  flex-col gap-5">
            <div className="flex items-center justify-between">
            <h1 className="text-[20px] text-white">Hourly forecast</h1>
            <div className="w-[89px] h-[33px] md:w-[120px] md:h-[37px] bg-[#3C3B5E] rounded-xl flex items-center gap-3 p-3">
            <p className="text-white  text-[14.4px] md:text-[16px]">Tuesday</p>
            <IoIosArrowDown  className="text-white"/>
          </div>
            </div>
            <div className="flex items-center flex-col gap-4">
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo9} />
              <h1 className="text-[22px] text-white mr-19">3 PM</h1>
              <h1 className="text-[20px] text-white">20°</h1>
            </div>
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo8} />
              <h1 className="text-[22px] text-white mr-19">4 PM</h1>
              <h1 className="text-[20px] text-white">20°</h1>
            </div>
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo7} />
              <h1 className="text-[22px] text-white mr-19">5 PM</h1>
              <h1 className="text-[20px] text-white">20°</h1>
            </div>
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo9} />
              <h1 className="text-[22px] text-white mr-19">6 PM</h1>
              <h1 className="text-[20px] text-white">19°</h1>
            </div>
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo10} />
              <h1 className="text-[22px] text-white mr-19">7 PM</h1>
              <h1 className="text-[20px] text-white">18°</h1>
            </div>
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo11} />
              <h1 className="text-[22px] text-white mr-19">8 PM</h1>
              <h1 className="text-[20px] text-white">18°</h1>
            </div>
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo10} />
              <h1 className="text-[22px] text-white mr-19">9 PM</h1>
              <h1 className="text-[20px] text-white">19°</h1>
            </div>
            <div className="w-[311px] h-[60px] md:w-[336px] md:h-[60px] bg-[#3C3B5E] rounded-xl flex items-center justify-between pl-5 pr-5">
              <img className=" w-10 h-10" src={photo9} />
              <h1 className="text-[22px] text-white mr-19">10 PM</h1>
              <h1 className="text-[20px] text-white">17°</h1>
            </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}