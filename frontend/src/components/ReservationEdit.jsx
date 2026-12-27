import './ReservationEdit.css'
import {colors} from "../assets/colors";
import * as icons from '../assets';


function ReservationEdit({ reservation, onClose }) {
    const reservationTypes = {
        1: icons.Web,
        2: icons.Phone,
        3: icons.WalkIn,
        4: icons.Block,
    };
    const ReservationType = reservationTypes[Number(reservation.type)];
    return (
        <section className='reservationOpen'>

                <div>
                    {reservation.type && <ReservationType color="white" height='16px' width='18px'/>}
                </div>
                
                <div>
                    <icons.Person color="white" height='16px' width='18px'/>
                    {reservation.amount}
                </div>

                <div>
                    <icons.Clock color="white" height='16px' width='18px'/>
                    {reservation.duration.slice(0, 5)}
                </div>


                <div>
                    <icons.PersonalID color="white" height='16px' width='18px'/>
                    {reservation.client}
                </div>
            
        </section>
    );
};



export default ReservationEdit;