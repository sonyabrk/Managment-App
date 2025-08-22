import { useNavigate } from 'react-router-dom';
import './Main.scss';

function Main() {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/users');  
    };

    return(
        <div className = "mainCont">
            <p className = "mainTitle">MY PEOPLE</p>
            <p className = "mainText">All your people in one place.  Create and edit!</p>
            <button className = "mainButton" onClick = { handleClick }>VIEW</button>
        </div>
    );
}

export default Main;