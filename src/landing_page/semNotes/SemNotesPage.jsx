import NavBar from '../home/NavBar'; 
import Footer from '../home/Footer';
import About from '../home/About';
import SemNotes from './SemNotes.jsx';

function SemNotesPage() {
    return (
        <div>
        <NavBar/> 
         <SemNotes/>
        <Footer/>
        <About/>
        </div>
    )
} 

export default SemNotesPage;