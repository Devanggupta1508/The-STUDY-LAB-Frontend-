import Ecommerce from "./EcommerceSamplePaper.pdf";
import ADBD from "./ADBD Sample paper.pdf";
import   CloudComputing from "./CloudComputingSamplePaper.pdf";
import Android from "./Anoriord Development syllabus.pdf";
import DataMinning from "./DATA MINNING SYLLBUS.pdf";
import AICI from "./Artifical intellegence Computer.pdf";
import SoftwareTesting from "./Software Testing .pdf"
import Networking from "./Networking.pdf";
import AOT from "./AOT Sample paper.pdf";
import OS from "./OS SAMPLE PAPER.pdf";
import WEBTechnology from "./WEB TECHNOLOGY.pdf"

function PYQs(){
     const handleClick = (e) => {
        e.preventDefault();
        alert("Sample paper will be available before your exam. Stay tuned!");
    };

    return( 

     
            <div className="container" style={{ marginTop: "150px" }}>
                
            <h1 className="text-center">Backbencher’s PYQ Zone</h1> <br></br>
                          <h4 className="text-center">MCA PYQ Vault 🔥</h4> <br></br> 
                          <h3 className="text-center"> Semester 1</h3>
                    <div className="d-flex flex-wrap justify-content-center mt-5 notes">
                           
                        <a href="#" className=" border p-3 text-decoration-none fs-5 m-2 " style={{borderRadius:"100px"}} onClick={handleClick}
                        >Object Oriented Programing Using Java (20MCA21C1)</a>

                        <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}
                        onClick={handleClick} > Compiler Design (20MCA21C2)</a>

                        
                        <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}
                        onClick={handleClick} > Computer Graphics & Multimedia (20MCA21C3)</a>

                        <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}
                        onClick={handleClick}>Digital Design & Computer Architecture (20MCA21C4) </a> 

                        <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} 
                        onClick={handleClick} > Advanced Data Structures (20MCA21C5) </a>  </div> 

                         
                                       <h3 className="text-center m-2"> Semester 2</h3>
                          <div className="d-flex flex-wrap justify-content-center mt-5 notes">
                           
                            <a href={AOT} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}>Advanced Object Teachnology (20MCA22C1)</a>

                  <a href={ADBD} target="_blank" rel="noopener noreferrer"  className="border p-3 text-decoration-none fs-5 m-2"  style={{ borderRadius: "100px" }}>Advanced Database Warehouse (20MCA22C2) </a>
   
                        
                        <a href={OS} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} 
                        >Operating System & Shell Programming (20MCA22C3) </a> 

                         <a href={WEBTechnology} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}>
                            
                            Web Technology(20MCA22DA3)  </a> 

                         <a href={CloudComputing} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} > Cloud Computing(20MCA22DB1) </a> 

                            <a href={Ecommerce} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}> E-commerce (16COMF2) (Foundation Elective Paper ) </a> 
                         
                         </div>  

                                    <h3 className="text-center m-2"> Semester 3</h3> 
                                 
                  <div className="d-flex flex-wrap justify-content-center mt-5 notes">
                                                          
                              <a href={Networking} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} > Networking Programing </a> 

                               <a href={Android} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}> Android Mobile Application</a>

                               
                               <a href={SoftwareTesting} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}> Software testing & Computaional Intelligence</a>

                                
                               <a href={DataMinning} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}> Data Mining & Big Data Anakytics</a>

                                    
                               <a href={AICI} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} >AICI</a>
</div>
<div>
                                    
                              <br></br>
                                         <h3 className="text-center m-2"> Semester 4</h3>
                                         <p className="text-center"> Semester PYQs Coming Soon...</p>
   

                             

                              
                                
                               </div> 
        </div>
    )
}
export default PYQs;