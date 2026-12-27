import './reservations.css'
import {colors} from "../assets/colors";
import * as icons from '../assets';


function Reservation({
    id,
    type,
    client,
    amount,
    date,
    time,
    duration,
    note,
    startHour,
    onClick,
}) {
    // Wyliczanie kratki rozpoczęcia rezerwacji
    const reservationHour = Number(time.split(":")[0]);
    const reservationMinute = Number(time.split(":")[1]);
    let gridRow = (reservationHour - startHour) * 4 + 1;
    let gridStart = 4;
    if (reservationMinute === 15) {
        gridRow += 1;
        gridStart = 1;
    }
    else if (reservationMinute === 30) {
        gridRow += 2;
        gridStart = 2;
    }
    else if (reservationMinute === 45) {
        gridRow += 3;
        gridStart = 3;
    }

    // Wyliczenie długości kratek rezerwacji
    const durationHour = Number(duration.split(":")[0]);
    const durationMinute = Number(duration.split(":")[1]);
    let gridHeight = durationHour * 4;
    if (durationMinute === 15) {
        gridHeight += 1;
    }
    else if (durationMinute === 30) {
        gridHeight += 2;
    }
    else if (durationMinute === 45) {
        gridHeight += 3;
    }
    let extraClass = "";
    if (durationMinute === 15 && durationHour === 0) {
        extraClass = "littleRes";;
    }

    const reservationTypes = {
        1: icons.Web,
        2: icons.Phone,
        3: icons.WalkIn,
        4: icons.Block,
    };
    const ReservationType = reservationTypes[Number(type)];
    return (
        <section onClick={onClick} className={`reservation ${extraClass} ${type === 4 ? "reservation_blocked" : ""}`}
        style={{
        gridRowEnd: `span ${gridHeight}`,
        gridRowStart: gridRow, 
        height: `calc(${gridHeight} * 30px - 10px)`, 
        gridColumn: `span ${amount}`,
        '--grid-row': gridRow,
        '--grid-start': gridStart,
        '--amount': amount,
        '--grid-height': gridHeight,
        }}
        >
            {[1, 2, 3].includes(type) && (
            <>
            <div className='reservationRow'>
                <div>
                    <icons.Person color={colors.textDarkBlue} height='16px' width='18px'/>
                    {amount}
                </div>
                <div>
                    <icons.Clock color={colors.textDarkBlue} height='16px' width='18px'/>
                    {duration.slice(0, 5)}
                </div>
                <div>
                    {ReservationType && <ReservationType color={colors.textDarkBlue} height='16px' width='18px'/>}
                </div>
            </div>
            <div className='reservationRow'>
                <div>
                    <icons.PersonalID color={colors.textDarkBlue} height='16px' width='18px'/>
                    {client}
                </div>
            </div>
            </>
            )}
            {[4].includes(type) && (
            <>
            <div className='reservation_blocked'>
                {ReservationType && <ReservationType color={colors.textDarkBlue} height='32px' width='38px'/>}
            </div>
            </>
            )}
        </section>
    );
};



export default Reservation;