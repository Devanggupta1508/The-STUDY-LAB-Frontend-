import NetworkingPrograming from "./NetworkPrograming.pdf"

function SemNotes() {
    const handleClick = (e) => {
        e.preventDefault();
        alert("Notes  will be available before your exam. Stay tuned!");
    };

    return (
        

      <div className="container" style={{ marginTop: "150px" }}>
                     
                 <h1 className="text-center">Backbencher’s SemNotes Zone</h1> <br></br>
                               <h4 className="text-center">MCA Notes Vault 🔥</h4> <br></br> 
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
                                
                                 <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} onClick={handleClick} >Advanced Object Teachnology (20MCA22C1)</a>
     
                       <a href="#" target="_blank" rel="noopener noreferrer"  className="border p-3 text-decoration-none fs-5 m-2"  style={{ borderRadius: "100px" }}  onClick={handleClick}>Advanced Database Warehouse (20MCA22C2) </a>
        
                             
                             <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} 
                             onClick={handleClick} >Operating System & Shell Programming (20MCA22C3) </a> 
     
                              <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} onClick={handleClick}>
                                 
                                 Web Technology(20MCA22DA3)  </a> 
     
                              <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}
                               onClick={handleClick} > Cloud Computing(20MCA22DB1) </a> 
     
                                 <a href="#"className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}  onClick={handleClick}> E-commerce (16COMF2) (Foundation Elective Paper ) </a> 
                              
                              </div>  
     
                                         <h3 className="text-center m-2"> Semester 3</h3> 
                                      
                       <div className="d-flex flex-wrap justify-content-center mt-5 notes">
                                                               
                                   <a href={NetworkingPrograming} className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}} > Networking Programing </a> 
     
                                    <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}  onClick={handleClick}> Android Mobile Application</a>
     
                                    
                                    <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}  onClick={handleClick}> Software testing & Computaional Intelligence</a>
     
                                     
                                    <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}  onClick={handleClick}> Data Mining & Big Data Anakytics</a>
     
                                         
                                    <a href="#" className="border p-3 text-decoration-none fs-5 m-2" style={{borderRadius:"100px"}}  onClick={handleClick}>AICI</a>
     </div>
     <div>
                                         
                                   <br></br>
                                              <h3 className="text-center m-2"> Semester 4</h3>
                                              <p className="text-center"> Semester PYQs Coming Soon...</p>
        
     
                                  
     
                                   
                                     
                                    </div> 
             </div>
        












    );
}

export default SemNotes;