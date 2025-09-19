import React, { useState } from "react";
import 'remixicon/fonts/remixicon.css'
import getYouTubeID from "get-youtube-id";
import { ToastContainer,toast } from "react-toastify";

const App = () => {
  const urlModel = [
    {
      width:120,
      height:90,
      url:"https://img.youtube.com/vi",
      filename:'default.jpg'
    },
     {
      width:320,
      height:180,
      url:"https://img.youtube.com/vi",
      filename:'mqdefault.jpg'
    },
     {
      width:480,
      height:360,
      url:"https://img.youtube.com/vi",
      filename:'hqdefault.jpg'
    },
    {
      width:640,
      height:480,
      url:"https://img.youtube.com/vi",
      filename:'sddefault.jpg'
    },
     {
      width:1280,
      height:720,
      url:"https://img.youtube.com/vi",
      filename:'maxresdefault.jpg'
    }
     
  ]
  
  const [url,setUrl] = useState('')
  const [thumbnails,setThumbnails] = useState([])
  const fetchThumbnail = (e)=>{
    e.preventDefault()
    const videoId = getYouTubeID(url)
    if(videoId)
    {
      
      const model = urlModel.map((item)=>{
        return {
          ...item,
          url:`${item.url}/${videoId}/${item.filename}`
        }
    })


    setThumbnails(model)
   
    }else{
      toast.error("Invalid Url !")
    }
  }

return(
  <div className="min-h-screen bg-gray-200 py-8">
    <div className="text-center">
    <h1 className="font-bold text-4xl">Youtube Thubnail Downloader</h1>
    <form className="space-x-4 mt-8" onSubmit={fetchThumbnail}>
      <input className="rounded-lg bg-white p-3 w-[450px]"
      type="url"
      required
      placeholder="Enter Youtube video url"
      onChange={(e)=>setUrl(e.target.value)}
      />
      <button className="p-3 rounded-lg text-white font-medium bg-indigo-600"><i className="ri-download-line mr-2"></i>Search</button>
    </form>
    </div>

    <div className="mt-12 grid grid-cols-3 gap-12 w-10/12 mx-auto">
    {
      thumbnails.map((item,index)=>(
      <div key={index} className="bg-white rounded-lg">
        <img src={item.url} className="w-full h-[250px] object-cover rounded-t-xl"/>
        <div className="p-3 bg-white rounded-b-xl">
          <h1>{item.width}*{item.height}</h1>
          <a href={item.url} target = "_blank">
          <button className="p-2 mt-3 rounded-lg text-white font-medium bg-green-600"><i className="ri-download-line mr-2"></i>Download</button>
          </a>
        </div>
      </div>
      ))
    }
      
     
    </div>
    <ToastContainer />
  </div>
)
}

export default App