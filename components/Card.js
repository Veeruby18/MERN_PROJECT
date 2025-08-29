import React from "react";
import { BiLike } from "react-icons/bi";

function Card() {
  return (
    <div className="w-full ">
      <div className="shadow-[0_0_5px_1px_rgba(0,0,0,0.4)] rounded-[10px] overflow-hidden ">
        <div className="cardfoto">
          <h1 className="text-[15px] px-3 pt-3 text-white">JavaScript Mastery</h1>
          <p className="text-[11px] px-3 text-white">6 hours ago</p>
        </div>
        <div className="mx-auto flex flex-col p-3">
          <div className="">
            <p className="text-[11px] mb-2">#places #serenity</p>
          </div>
          <h1 className=" font-medium text-[15px]">Lagos</h1>
          <p className="mb-2 text-[12px] py-3">
            nkxn knc cin ckla pb nDUB indklb jlbjzb ibsybj ksahj asldh isjfb
            wuivyd utfsj dyad uigbu fyvaj kkdd dbvh ddbaf.
          </p>
          <div>
            <BiLike />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;
