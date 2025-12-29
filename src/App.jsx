import CrossIcon from "./commponents/icons/CrossIcon"
import MoonIcon from "./commponents/icons/MoonIcon";

const App = () => {
  return(
  <div className="bg-[url('./assets/images/bg-desktop-light.jpg')] bg-contain bg-no-repeat
  min-h-screen
   bg-gray-300">
  <header className="container mx-auto px-4 pt-8">
    <div className="flex justify-between">
  <h1 className="uppercase text-white font-semibold tracking-[0.3em] text-3xl">
    Todo
  </h1>
  <button>
    <MoonIcon className="fill-red-400" />
  </button>
  </div>
  <form className="rounded-md bg-white overflow-hidden py-4 flex gap-4 items-center px-4
  mt-8">
    <span className="inline-block rounded-full border-2 w-5 h-5" ></span>
    <input type="text"
    className="w-full text-gray-400 outline-none  "
    placeholder="Create a new todo..." />
    
  </form>
  </header>
  <main className="container mx-auto bg-white  mt-8">

<div className="bg-white rounded-md ">

<article className="flex gap-4 py-4 px-4 border-b-gray-400 border-b-2 ">
  <button className="inline-block rounded-full border-2 w-5 h-5"></button>
  <p className="grow text-gray-500">complete online Javascript curse im BluWeb</p>
  <button className="flex-none"><CrossIcon/></button>
</article >
<article className="flex gap-4 py-4 px-4 border-b-gray-400 border-b-2 ">
  <button className="inline-block rounded-full border-2 w-5 h-5"></button>
  <p>complete online Javascript curse im BluWeb</p>
  <button><CrossIcon/></button>
</article>
<article className="flex gap-4 py-4 px-4 border-b-gray-400 border-b-2 ">
  <button className="inline-block rounded-full border-2 w-5 h-5"></button>

  <p>complete online Javascript curse im BluWeb</p>
  <button><CrossIcon/></button>
</article>
<article className="flex gap-4 py-4 px-4 border-b-gray-400 border-b-2 ">
   <button className="inline-block rounded-full border-2 w-5 h-5"></button>

  <p>complete online Javascript curse im BluWeb</p>
  <button><CrossIcon/></button>
</article>
<article className="flex gap-4 py-4 px-4 border-b-gray-400 border-b-2 ">
    <button className="inline-block rounded-full border-2 w-5 h-5"></button>

  <p>complete online Javascript curse im BluWeb</p>
  <button><CrossIcon/></button>

</article>

</div>


<section className="py-4 px-4 flex justify-between">
  <span className="text-gray-400">
    5 items left
  </span>
  <button className="text-gray-400"> Clear completed</button>
</section>
  </main>
  
<section className="container mx-auto px-4 mt-8 gap-4 flex justify-center bg-white rounded-md p-4">
<button className="text-blue-500">All</button>
<button className="hover:text-blue-500">Active</button>
<button className="hover:text-blue-500">completed</button>
</section>
<p className="text-center mt-8 ">drag and drop</p>
  </div>
  )
}
export default App;