import About from "@/components/About/About";
import Menu from "@/components/Header/Menu/Menu";
import TopNav from "@/components/Header/TopNav/TopNav";
import Product from "@/components/Product/Product";
import Service from "@/components/Service/Service";
import Slider from "@/components/Slider/Slider";
import Image from "next/image";

export default function Home() {
  return (
    <div className="overflow-x-hidden"> 
      <header id="header">
        <TopNav/>
        <Menu/>
      </header>

      <main className="content">
        <Slider/>
        <About/>
        <Product/>
        <Service/>
      </main>
    
    </div>
    
  );
}
