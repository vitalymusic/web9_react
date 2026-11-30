import Logo from "./Logo";
import {Link} from 'react-router-dom';
import {navObj} from './data/NavData'
function Navigacija() {
    



    return (
        <>
            <nav className="flex justify-between align-middle px-10 bg-blue-900">
                <Logo></Logo>
                <div className="p-4 flex justify-content-center gap-3">
                    
                    {navObj.map((item)=>{
                        return ( 
                            <>
                                <Link className="text-white"
                                    to={item.link}  key={item.id} 
                                   >{item.pageName}
                                </Link>
                            </>
                        
                    )
                    })}
                </div>
            </nav>
        </>);
}

export default Navigacija;