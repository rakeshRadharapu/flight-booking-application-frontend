

// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import { sendSeatUpdate } from "../services/websocket";

// import {
//     updateSeat,
//     confirmFlightSeat,
//     removeConfirmedSeat,
// } from "../slice/flightSlice";

// const FlightCard = ({
//     flight,
//     onSelect,
//     selected = false,
// }) => {

//     const dispatch = useDispatch();

//     const [showDetails, setShowDetails] = useState(false);
//     const [showSeats, setShowSeats] = useState(false);
//     const [selectedSeat, setSelectedSeat] = useState(null);


//     // ==========================================
//     // REDUX
//     // ==========================================

//     const seatUpdates = useSelector(
//         (state) =>
//             state.flight?.seatUpdates?.[flight.id] || {}
//     );

//     const confirmedSeat = useSelector(
//         (state) =>
//             state.flight?.confirmSeat?.[flight.id] || null
//     );


//     // ==========================================
//     // CABIN / SEAT CONFIGURATION
//     // ==========================================

//     const cabinType = flight.cabin || "Economy";

//     const cabinConfig = {

//         First: {
//             rows: 5,
//             columns: ["A", "B", "C"],
//             layout: "1-2",
//             label: "First Class",
//         },

//         Business: {
//             rows: 7,
//             columns: ["A", "B", "C", "D"],
//             layout: "2-2",
//             label: "Business Class",
//         },

//         Premium_Economy: {
//             rows: 8,
//             columns: [
//                 "A",
//                 "B",
//                 "C",
//                 "D",
//                 "E",
//                 "F",
//                 "G",
//             ],
//             layout: "2-3-2",
//             label: "Premium Economy",
//         },

//         Economy: {
//             rows: 10,
//             columns: [
//                 "A",
//                 "B",
//                 "C",
//                 "D",
//                 "E",
//                 "F",
//             ],
//             layout: "3-3",
//             label: "Economy Class",
//         },
//     };


//     const currentCabin =
//         cabinConfig[cabinType] ||
//         cabinConfig.Premium_Economy;

//     const seatRows = currentCabin.rows;
//     const seatColumns = currentCabin.columns;


//     // ==========================================
//     // GET WEBSOCKET SEAT STATUS
//     // ==========================================

//     const getWebSocketSeatStatus = (seat) => {

//         return seatUpdates?.[seat] || null;
//     };


//     // ==========================================
//     // CHECK IF SEAT IS OCCUPIED
//     // ==========================================

//     const isSeatOccupied = (seat) => {

//         const status = getWebSocketSeatStatus(seat);

//         return (
//             status === "BOOKED" ||
//             status === "OCCUPIED"
//         );
//     };


//     // ==========================================
//     // GET SEAT STATUS
//     // ==========================================

//     const getSeatStatus = (seat) => {

//         const status =
//             getWebSocketSeatStatus(seat);

//         // Confirmed seat from Redux
//         if (confirmedSeat === seat) {
//             return "BOOKED";
//         }

//         return status || "AVAILABLE";
//     };


//     // ==========================================
//     // HANDLE SEAT CLICK
//     // ==========================================

//     const handleSeatClick = (seat) => {

//         // Don't allow occupied seats
//         if (isSeatOccupied(seat)) {
//             return;
//         }


//         // Don't allow another user's
//         // SELECTED seat
//         const status =
//             getWebSocketSeatStatus(seat);

//         if (status === "SELECTED") {
//             return;
//         }


//         // Release previous local selection
//         if (
//             selectedSeat &&
//             selectedSeat !== seat
//         ) {

//             sendSeatUpdate(
//                 flight.id,
//                 selectedSeat,
//                 "AVAILABLE"
//             );

//             dispatch(
//                 updateSeat({
//                     flightId: flight.id,
//                     seatNumber: selectedSeat,
//                     status: "AVAILABLE",
//                 })
//             );
//         }


//         // Select new seat
//         setSelectedSeat(seat);


//         // Update Redux
//         dispatch(
//             updateSeat({
//                 flightId: flight.id,
//                 seatNumber: seat,
//                 status: "SELECTED",
//             })
//         );


//         // Send WebSocket update
//         sendSeatUpdate(
//             flight.id,
//             seat,
//             "SELECTED"
//         );
//     };


//     // ==========================================
//     // TOGGLE SEATS
//     // ==========================================

//     const toggleSeats = () => {

//         const newState = !showSeats;

//         setShowSeats(newState);

//         if (!newState) {

//             // Release local selected seat
//             if (selectedSeat) {

//                 sendSeatUpdate(
//                     flight.id,
//                     selectedSeat,
//                     "AVAILABLE"
//                 );

//                 dispatch(
//                     updateSeat({
//                         flightId: flight.id,
//                         seatNumber: selectedSeat,
//                         status: "AVAILABLE",
//                     })
//                 );
//             }

//             setSelectedSeat(null);
//         }
//     };


//     // ==========================================
//     // TOGGLE DETAILS
//     // ==========================================

//     const toggleDetails = () => {

//         setShowDetails(!showDetails);
//     };


//     // ==========================================
//     // CONFIRM SEAT
//     // ==========================================

//     const handleConfirmSeat = () => {

//         if (!selectedSeat) {
//             return;
//         }



//         dispatch(
//             confirmFlightSeat({
//                 flightId: flight.id,
//                 seatNumber: selectedSeat,
//             })
//         );


//         // ======================================
//         // UPDATE REDUX SEAT STATUS
//         // ======================================

//         dispatch(
//             updateSeat({
//                 flightId: flight.id,
//                 seatNumber: selectedSeat,
//                 status: "BOOKED",
//             })
//         );


//         // ======================================
//         // SEND BOOKED STATUS THROUGH WEBSOCKET
//         // ======================================

//         sendSeatUpdate(
//             flight.id,
//             selectedSeat,
//             "BOOKED"
//         );


//         console.log(
//             "Seat confirmed:",
//             flight.id,
//             selectedSeat
//         );


//         // Clear temporary local selection
//         setSelectedSeat(null);

//         // Close seat map
//         setShowSeats(false);
//     };


//     // ==========================================
//     // CANCEL CONFIRMED SEAT
//     // ==========================================

//     const handleRemoveConfirmedSeat = () => {

//         if (!confirmedSeat) {
//             return;
//         }


//         // Remove from Redux
//         dispatch(
//             removeConfirmedSeat(flight.id)
//         );


//         // Update WebSocket
//         sendSeatUpdate(
//             flight.id,
//             confirmedSeat,
//             "AVAILABLE"
//         );


//         // Update Redux seat status
//         dispatch(
//             updateSeat({
//                 flightId: flight.id,
//                 seatNumber: confirmedSeat,
//                 status: "AVAILABLE",
//             })
//         );


//         console.log(
//             "Confirmed seat removed:",
//             flight.id,
//             confirmedSeat
//         );
//     };


//     // ==========================================
//     // RENDER
//     // ==========================================

//     return (

//         <div
//             className={`
//                 w-full
//                 bg-white
//                 rounded-2xl
//                 border
//                 p-4
//                 sm:p-5
//                 lg:p-6
//                 transition-all
//                 duration-200
                

//                 ${
//                     selected
//                         ? `
//                             border-blue-500
//                             ring-2
//                             ring-blue-100
//                             shadow-lg
//                         `
//                         : `
//                             border-gray-200
//                             hover:border-blue-300
//                             hover:shadow-md
//                         `
//                 }
//             `}
//         >

//             {/* ========================================== */}
//             {/* HEADER */}
//             {/* ========================================== */}

//             <div
//                 className="
//                     flex
//                     flex-col
//                     xs:flex-row
//                     sm:flex-row
//                     items-start
//                     justify-between
//                     gap-3
//                     mb-5
//                 "
//             >

//                 <div className="min-w-0">

//                     <h3
//                         className="
//                             text-base
//                             sm:text-lg
//                             font-bold
//                             text-gray-800
//                             truncate
//                         "
//                     >
//                         {flight.airline}
//                     </h3>

//                     <p
//                         className="
//                             text-xs
//                             sm:text-sm
//                             text-gray-500
//                             mt-1
//                         "
//                     >
//                         Flight No: {flight.flightNumber}
//                     </p>

//                 </div>


//                 <span
//                     className="
//                         shrink-0
//                         px-2.5
//                         py-1
//                         rounded-md
//                         bg-green-50
//                         text-green-600
//                         text-xs
//                         font-semibold
//                     "
//                 >
//                     Available
//                 </span>

//             </div>


//             {/* ========================================== */}
//             {/* ROUTE */}
//             {/* ========================================== */}

//             <div
//                 className="
//                     grid
//                     grid-cols-[1fr_auto_1fr]
//                     items-center
//                     gap-2
//                     sm:gap-4
//                 "
//             >

//                 {/* Departure */}

//                 <div className="min-w-0">

//                     <strong
//                         className="
//                             block
//                             text-xl
//                             sm:text-2xl
//                             lg:text-3xl
//                             font-bold
//                             text-gray-800
//                         "
//                     >
//                         {flight.departureTime}
//                     </strong>

//                     <span
//                         className="
//                             block
//                             mt-1
//                             text-sm
//                             sm:text-base
//                             font-medium
//                             text-gray-600
//                             truncate
//                         "
//                     >
//                         {flight.source}
//                     </span>

//                     <span
//                         className="
//                             block
//                             text-xs
//                             text-gray-400
//                             mt-1
//                         "
//                     >
//                         Departure
//                     </span>

//                 </div>


//                 {/* Route */}

//                 <div
//                     className="
//                         flex
//                         flex-col
//                         items-center
//                         justify-center
//                         min-w-17.5
//                         sm:min-w-27.5
//                     "
//                 >

//                     <span
//                         className="
//                             text-[10px]
//                             sm:text-xs
//                             text-gray-400
//                             mb-1
//                             whitespace-nowrap
//                         "
//                     >
//                         {flight.duration || "Direct"}
//                     </span>

//                     <div
//                         className="
//                             flex
//                             items-center
//                             w-full
//                         "
//                     >

//                         <div
//                             className="
//                                 hidden
//                                 sm:block
//                                 flex-1
//                                 border-t
//                                 border-dashed
//                                 border-gray-300
//                             "
//                         />

//                         <span
//                             className="
//                                 mx-1
//                                 sm:mx-2
//                                 text-lg
//                                 sm:text-2xl
//                                 text-blue-500
//                             "
//                         >
//                             →
//                         </span>

//                         <div
//                             className="
//                                 hidden
//                                 sm:block
//                                 flex-1
//                                 border-t
//                                 border-dashed
//                                 border-gray-300
//                             "
//                         />

//                     </div>

//                 </div>


//                 {/* Arrival */}

//                 <div
//                     className="
//                         min-w-0
//                         text-right
//                     "
//                 >

//                     <strong
//                         className="
//                             block
//                             text-xl
//                             sm:text-2xl
//                             lg:text-3xl
//                             font-bold
//                             text-gray-800
//                         "
//                     >
//                         {flight.arrivalTime}
//                     </strong>

//                     <span
//                         className="
//                             block
//                             mt-1
//                             text-sm
//                             sm:text-base
//                             font-medium
//                             text-gray-600
//                             truncate
//                         "
//                     >
//                         {flight.destination}
//                     </span>

//                     <span
//                         className="
//                             block
//                             text-xs
//                             text-gray-400
//                             mt-1
//                         "
//                     >
//                         Arrival
//                     </span>

//                 </div>

//             </div>


//             {/* ========================================== */}
//             {/* DIVIDER */}
//             {/* ========================================== */}

//             <div
//                 className="
//                     border-t
//                     border-gray-100
//                     my-5
//                 "
//             />


//             {/* ========================================== */}
//             {/* FLIGHT INFO + PRICE */}
//             {/* ========================================== */}

//             <div
//                 className="
//                     flex
//                     flex-col
//                     gap-4
//                 "
//             >

//                 <div
//                     className="
//                         flex
//                         flex-col
//                         xs:flex-row
//                         sm:flex-row
//                         items-start
//                         sm:items-center
//                         justify-between
//                         gap-4
//                     "
//                 >

//                     {/* Confirmed Seat */}

//                     <div
//                         className="
//                             flex
//                             items-center
//                             gap-2
//                         "
//                     >

//                         <span
//                             className="
//                                 text-sm
//                                 text-gray-500
//                             "
//                         >
//                             Seat
//                         </span>

//                         {confirmedSeat ? (

//                             <span
//                                 className="
//                                     px-2.5
//                                     py-1
//                                     bg-blue-50
//                                     text-blue-600
//                                     rounded-md
//                                     text-sm
//                                     font-semibold
//                                 "
//                             >
//                                 {confirmedSeat}
//                             </span>

//                         ) : (

//                             <span
//                                 className="
//                                     px-2.5
//                                     py-1
//                                     bg-gray-50
//                                     text-gray-500
//                                     rounded-md
//                                     text-sm
//                                 "
//                             >
//                                 Not Selected
//                             </span>
//                         )}

//                     </div>


//                     {/* Price */}

//                     <div className="sm:text-right">

//                         <span
//                             className="
//                                 block
//                                 text-xs
//                                 text-gray-400
//                             "
//                         >
//                             Price
//                         </span>

//                         <strong
//                             className="
//                                 text-xl
//                                 sm:text-2xl
//                                 text-gray-800
//                             "
//                         >
//                             ₹{flight.price}
//                         </strong>

//                     </div>

//                 </div>


//                 {/* ========================================== */}
//                 {/* ACTION BUTTONS */}
//                 {/* ========================================== */}

//                 <div
//                     className="
//                         grid
//                         grid-cols-1
//                         sm:grid-cols-3
//                         gap-2.5
//                         sm:gap-3
//                     "
//                 >

//                     {/* Details */}

//                     <button
//                         type="button"
//                         onClick={toggleDetails}
//                         className="
//                             w-full
//                             h-10
//                             sm:h-11
//                             rounded-lg
//                             border
//                             border-gray-300
//                             hover:bg-gray-50
//                             text-gray-700
//                             font-medium
//                             text-sm
//                             transition
//                         "
//                     >
//                         {showDetails
//                             ? "Hide Details"
//                             : "View Details"}
//                     </button>


//                     {/* Seats */}

//                     <button
//                         type="button"
//                         onClick={toggleSeats}
//                         className="
//                             w-full
//                             h-10
//                             sm:h-11
//                             rounded-lg
//                             border
//                             border-blue-300
//                             bg-blue-50
//                             hover:bg-blue-100
//                             text-blue-600
//                             font-medium
//                             text-sm
//                             transition
//                         "
//                     >
//                         💺{" "}
//                         {showSeats
//                             ? "Hide Seats"
//                             : "View Seats"}
//                     </button>


//                     {/* Select */}

//                     <button
//                         type="button"
//                         onClick={() =>
//                             onSelect(flight)
//                         }
//                         className={`
//                             w-full
//                             h-10
//                             sm:h-11
//                             rounded-lg
//                             font-semibold
//                             text-sm
//                             sm:text-base
//                             transition-all
//                             duration-200

//                             ${
//                                 selected
//                                     ? `
//                                         bg-red-600
//                                         hover:bg-red-700
//                                         text-white
//                                     `
//                                     : `
//                                         bg-blue-600
//                                         hover:bg-blue-700
//                                         text-white
//                                     `
//                             }
//                         `}
//                     >
//                         {selected
//                             ? "Deselect Flight"
//                             : "Select Flight"}
//                     </button>

//                 </div>

//             </div>


//             {/* ========================================== */}
//             {/* FLIGHT DETAILS */}
//             {/* ========================================== */}

//             {showDetails && (

//                 <div
//                     className="
//                         mt-6
//                         pt-5
//                         border-t
//                         border-gray-200
//                     "
//                 >

//                     <div
//                         className="
//                             rounded-xl
//                             bg-gray-50
//                             border
//                             border-gray-200
//                             p-4
//                             sm:p-5
//                         "
//                     >

//                         <div
//                             className="
//                                 flex
//                                 items-center
//                                 justify-between
//                                 gap-3
//                                 mb-5
//                             "
//                         >

//                             <div>

//                                 <h4
//                                     className="
//                                         font-bold
//                                         text-gray-800
//                                         text-base
//                                         sm:text-lg
//                                     "
//                                 >
//                                     ✈️ Flight Details
//                                 </h4>

//                                 <p
//                                     className="
//                                         text-xs
//                                         text-gray-500
//                                         mt-1
//                                     "
//                                 >
//                                     Complete flight information
//                                 </p>

//                             </div>


//                             <span
//                                 className="
//                                     hidden
//                                     sm:block
//                                     px-2.5
//                                     py-1
//                                     rounded-md
//                                     bg-white
//                                     border
//                                     border-gray-200
//                                     text-xs
//                                     text-gray-500
//                                 "
//                             >
//                                 {flight.flightNumber}
//                             </span>

//                         </div>


//                         <div
//                             className="
//                                 grid
//                                 grid-cols-1
//                                 xs:grid-cols-2
//                                 sm:grid-cols-2
//                                 lg:grid-cols-3
//                                 gap-4
//                             "
//                         >

//                             <DetailItem
//                                 label="Airline"
//                                 value={flight.airline}
//                             />

//                             <DetailItem
//                                 label="Flight Number"
//                                 value={flight.flightNumber}
//                             />

//                             <DetailItem
//                                 label="Duration"
//                                 value={
//                                     flight.duration ||
//                                     "N/A"
//                                 }
//                             />

//                             <DetailItem
//                                 label="From"
//                                 value={flight.source}
//                             />

//                             <DetailItem
//                                 label="To"
//                                 value={flight.destination}
//                             />

//                             <DetailItem
//                                 label="Confirmed Seat"
//                                 value={
//                                     confirmedSeat ||
//                                     "Not Selected"
//                                 }
//                                 green={
//                                     !!confirmedSeat
//                                 }
//                             />

//                             <DetailItem
//                                 label="Departure"
//                                 value={
//                                     flight.departureTime
//                                 }
//                             />

//                             <DetailItem
//                                 label="Arrival"
//                                 value={
//                                     flight.arrivalTime
//                                 }
//                             />

//                             <DetailItem
//                                 label="Price"
//                                 value={`₹${flight.price}`}
//                             />

//                         </div>

//                     </div>

//                 </div>
//             )}


//             {/* ========================================== */}
//             {/* SEAT MAP */}
//             {/* ========================================== */}

//             {showSeats && (

//                 <div
//                     className="
//                         mt-6
//                         pt-5
//                         border-t
//                         border-gray-200
//                     "
//                 >

//                     <div
//                         className="
//                             rounded-xl
//                             bg-gray-50
//                             border
//                             border-gray-200
//                             p-4
//                             sm:p-5
//                         "
//                     >

//                         {/* Seat Header */}

//                         <div
//                             className="
//                                 flex
//                                 flex-col
//                                 sm:flex-row
//                                 sm:items-center
//                                 sm:justify-between
//                                 gap-3
//                                 mb-5
//                             "
//                         >

//                             <div>

//                                 <h4
//                                     className="
//                                         font-bold
//                                         text-gray-800
//                                         text-base
//                                         sm:text-lg
//                                     "
//                                 >
//                                     💺 Select Seat
//                                 </h4>

//                                 <p
//                                     className="
//                                         text-xs
//                                         text-gray-500
//                                         mt-1
//                                     "
//                                 >
//                                     Choose an available seat
//                                 </p>

//                             </div>


//                             <div
//                                 className="
//                                     flex
//                                     gap-2
//                                     flex-wrap
//                                 "
//                             >

//                                 <span
//                                     className="
//                                         px-3
//                                         py-1.5
//                                         rounded-lg
//                                         bg-green-100
//                                         text-green-600
//                                         text-xs
//                                         font-semibold
//                                     "
//                                 >
//                                     🟢 Live
//                                 </span>


//                                 {confirmedSeat && (

//                                     <span
//                                         className="
//                                             px-3
//                                             py-1.5
//                                             rounded-lg
//                                             bg-green-100
//                                             text-green-700
//                                             text-sm
//                                             font-semibold
//                                         "
//                                     >
//                                         Confirmed:{" "}
//                                         {confirmedSeat}
//                                     </span>

//                                 )}


//                                 {selectedSeat && (

//                                     <span
//                                         className="
//                                             self-start
//                                             sm:self-auto
//                                             px-3
//                                             py-1.5
//                                             rounded-lg
//                                             bg-blue-100
//                                             text-blue-600
//                                             text-sm
//                                             font-semibold
//                                         "
//                                     >
//                                         Seat{" "}
//                                         {selectedSeat}
//                                     </span>

//                                 )}

//                             </div>

//                         </div>


//                         {/* Legend */}

//                         <div
//                             className="
//                                 flex
//                                 flex-wrap
//                                 gap-x-5
//                                 gap-y-2
//                                 mb-5
//                                 text-xs
//                                 text-gray-600
//                             "
//                         >

//                             <div
//                                 className="
//                                     flex
//                                     items-center
//                                     gap-1.5
//                                 "
//                             >

//                                 <span
//                                     className="
//                                         w-4
//                                         h-4
//                                         rounded
//                                         bg-white
//                                         border
//                                         border-gray-300
//                                     "
//                                 />

//                                 Available

//                             </div>


//                             <div
//                                 className="
//                                     flex
//                                     items-center
//                                     gap-1.5
//                                 "
//                             >

//                                 <span
//                                     className="
//                                         w-4
//                                         h-4
//                                         rounded
//                                         bg-gray-300
//                                     "
//                                 />

//                                 Occupied

//                             </div>


//                             <div
//                                 className="
//                                     flex
//                                     items-center
//                                     gap-1.5
//                                 "
//                             >

//                                 <span
//                                     className="
//                                         w-4
//                                         h-4
//                                         rounded
//                                         bg-blue-600
//                                     "
//                                 />

//                                 Selected

//                             </div>


//                             <div
//                                 className="
//                                     flex
//                                     items-center
//                                     gap-1.5
//                                 "
//                             >

//                                 <span
//                                     className="
//                                         w-4
//                                         h-4
//                                         rounded
//                                         bg-orange-400
//                                     "
//                                 />

//                                 Live Locked

//                             </div>


//                             <div
//                                 className="
//                                     flex
//                                     items-center
//                                     gap-1.5
//                                 "
//                             >

//                                 <span
//                                     className="
//                                         w-4
//                                         h-4
//                                         rounded
//                                         bg-green-600
//                                     "
//                                 />

//                                 Confirmed

//                             </div>

//                         </div>


//                         {/* ========================================== */}
//                         {/* AIRCRAFT */}
//                         {/* ========================================== */}

//                         <div
//                             className="
//                                 w-full
//                                 overflow-x-auto
//                                 pb-2
//                             "
//                         >

//                             <div
//                                 className="
//                                     min-w-[320px]
//                                     max-w-md
//                                     mx-auto
//                                 "
//                             >

//                                 {/* Cockpit */}

//                                 <div
//                                     className="
//                                         text-center
//                                         mb-4
//                                         text-xs
//                                         text-gray-400
//                                     "
//                                 >
//                                     ✈️ FRONT / COCKPIT
//                                 </div>


//                                 {/* Seat Header */}

//                                 <div
//                                     className="
//                                         grid
//                                         grid-cols-8
//                                         gap-2
//                                         mb-2
//                                     "
//                                 >

//                                     <div />

//                                     {seatColumns.map(
//                                         (column) => (

//                                             <div
//                                                 key={column}
//                                                 className="
//                                                     text-center
//                                                     text-xs
//                                                     font-semibold
//                                                     text-gray-400
//                                                 "
//                                             >
//                                                 {column}
//                                             </div>

//                                         )
//                                     )}

//                                 </div>


//                                 {/* Seat Rows */}

//                                 <div
//                                     className="
//                                         space-y-2
//                                     "
//                                 >

//                                     {Array.from(
//                                         {
//                                             length: seatRows,
//                                         },
//                                         (_, index) => {

//                                             const row =
//                                                 index + 1;

//                                             return (

//                                                 <div
//                                                     key={row}
//                                                     className="
//                                                         grid
//                                                         grid-cols-8
//                                                         gap-2
//                                                         items-center
//                                                     "
//                                                 >

//                                                     {/* Row Number */}

//                                                     <span
//                                                         className="
//                                                             text-xs
//                                                             text-gray-400
//                                                             text-center
//                                                         "
//                                                     >
//                                                         {row}
//                                                     </span>


//                                                     {seatColumns.map(
//                                                         (column) => {

//                                                             const seat =
//                                                                 `${column}${row}`;

//                                                             const status =
//                                                                 getSeatStatus(
//                                                                     seat
//                                                                 );


//                                                             const occupied =
//                                                                 status ===
//                                                                     "BOOKED" ||
//                                                                 status ===
//                                                                     "OCCUPIED";


//                                                             const selectedSeatNow =
//                                                                 selectedSeat ===
//                                                                 seat;


//                                                             const confirmedSeatNow =
//                                                                 confirmedSeat ===
//                                                                 seat;


//                                                             const liveLocked =
//                                                                 status ===
//                                                                     "SELECTED" &&
//                                                                 !selectedSeatNow &&
//                                                                 !confirmedSeatNow;


//                                                             return (

//                                                                 <button
//                                                                     key={seat}
//                                                                     type="button"

//                                                                     disabled={
//                                                                         occupied ||
//                                                                         liveLocked ||
//                                                                         confirmedSeatNow
//                                                                     }

//                                                                     onClick={() =>
//                                                                         handleSeatClick(
//                                                                             seat
//                                                                         )
//                                                                     }

//                                                                     title={
//                                                                         confirmedSeatNow
//                                                                             ? `Seat ${seat} is confirmed`
//                                                                             : occupied
//                                                                             ? `Seat ${seat} is occupied`
//                                                                             : liveLocked
//                                                                             ? `Seat ${seat} is temporarily locked`
//                                                                             : `Select seat ${seat}`
//                                                                     }

//                                                                     className={`
//                                                                         h-8
//                                                                         sm:h-9
//                                                                         rounded-md
//                                                                         text-[10px]
//                                                                         sm:text-xs
//                                                                         font-semibold
//                                                                         transition-all
//                                                                         duration-150

//                                                                         ${
//                                                                             confirmedSeatNow
//                                                                                 ? `
//                                                                                     bg-green-600
//                                                                                     text-white
//                                                                                     cursor-not-allowed
//                                                                                 `
//                                                                                 : selectedSeatNow
//                                                                                 ? `
//                                                                                     bg-blue-600
//                                                                                     text-white
//                                                                                     ring-2
//                                                                                     ring-blue-200
//                                                                                 `
//                                                                                 : liveLocked
//                                                                                 ? `
//                                                                                     bg-orange-400
//                                                                                     text-white
//                                                                                     cursor-not-allowed
//                                                                                 `
//                                                                                 : occupied
//                                                                                 ? `
//                                                                                     bg-gray-300
//                                                                                     text-gray-500
//                                                                                     cursor-not-allowed
//                                                                                 `
//                                                                                 : `
//                                                                                     bg-white
//                                                                                     border
//                                                                                     border-gray-300
//                                                                                     text-gray-600
//                                                                                     hover:border-blue-500
//                                                                                     hover:text-blue-600
//                                                                                     hover:bg-blue-50
//                                                                                 `
//                                                                         }
//                                                                     `}
//                                                                 >
//                                                                     {seat}
//                                                                 </button>

//                                                             );
//                                                         }
//                                                     )}

//                                                 </div>
//                                             );
//                                         }
//                                     )}

//                                 </div>

//                             </div>

//                         </div>


//                         {/* ========================================== */}
//                         {/* CONFIRMED SEAT */}
//                         {/* ========================================== */}

//                         {confirmedSeat && (

//                             <div
//                                 className="
//                                     mt-5
//                                     flex
//                                     flex-col
//                                     sm:flex-row
//                                     items-start
//                                     sm:items-center
//                                     justify-between
//                                     gap-3
//                                     p-4
//                                     rounded-lg
//                                     bg-green-50
//                                     border
//                                     border-green-200
//                                 "
//                             >

//                                 <div>

//                                     <p
//                                         className="
//                                             text-xs
//                                             text-green-600
//                                         "
//                                     >
//                                         Confirmed seat
//                                     </p>

//                                     <p
//                                         className="
//                                             text-base
//                                             font-bold
//                                             text-green-700
//                                             mt-0.5
//                                         "
//                                     >
//                                         {confirmedSeat}
//                                     </p>

//                                 </div>


//                                 <button
//                                     type="button"
//                                     onClick={
//                                         handleRemoveConfirmedSeat
//                                     }
//                                     className="
//                                         w-full
//                                         sm:w-auto
//                                         px-5
//                                         h-10
//                                         bg-red-600
//                                         hover:bg-red-700
//                                         text-white
//                                         rounded-lg
//                                         text-sm
//                                         font-semibold
//                                         transition
//                                     "
//                                 >
//                                     Remove Seat
//                                 </button>

//                             </div>

//                         )}


//                         {/* ========================================== */}
//                         {/* SELECTED SEAT */}
//                         {/* ========================================== */}

//                         {selectedSeat && (

//                             <div
//                                 className="
//                                     mt-5
//                                     flex
//                                     flex-col
//                                     sm:flex-row
//                                     items-start
//                                     sm:items-center
//                                     justify-between
//                                     gap-3
//                                     p-4
//                                     rounded-lg
//                                     bg-blue-50
//                                     border
//                                     border-blue-100
//                                 "
//                             >

//                                 <div>

//                                     <p
//                                         className="
//                                             text-xs
//                                             text-blue-500
//                                         "
//                                     >
//                                         Selected seat
//                                     </p>

//                                     <p
//                                         className="
//                                             text-base
//                                             font-bold
//                                             text-blue-700
//                                             mt-0.5
//                                         "
//                                     >
//                                         {selectedSeat}
//                                     </p>

//                                 </div>


//                                 <button
//                                     type="button"
//                                     onClick={
//                                         handleConfirmSeat
//                                     }
//                                     className="
//                                         w-full
//                                         sm:w-auto
//                                         px-5
//                                         h-10
//                                         bg-blue-600
//                                         hover:bg-blue-700
//                                         text-white
//                                         rounded-lg
//                                         text-sm
//                                         font-semibold
//                                         transition
//                                     "
//                                 >
//                                     Confirm Seat
//                                 </button>

//                             </div>

//                         )}

//                     </div>

//                 </div>
//             )}

//         </div>
//     );
// };


// // ==========================================
// // DETAIL ITEM COMPONENT
// // ==========================================

// const DetailItem = ({
//     label,
//     value,
//     green = false,
// }) => {

//     return (

//         <div
//             className="
//                 p-3
//                 rounded-lg
//                 bg-white
//                 border
//                 border-gray-100
//             "
//         >

//             <p
//                 className="
//                     text-[11px]
//                     sm:text-xs
//                     text-gray-400
//                     mb-1
//                 "
//             >
//                 {label}
//             </p>

//             <p
//                 className={`
//                     text-sm
//                     sm:text-base
//                     font-semibold
//                     wrap-break-word

//                     ${
//                         green
//                             ? "text-green-600"
//                             : "text-gray-700"
//                     }
//                 `}
//             >
//                 {value}
//             </p>

//         </div>
//     );
// };


// export default FlightCard;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    FiClock,
    FiMapPin,
    FiChevronDown,
    FiChevronUp,
    FiCheck,
    FiX,
} from "react-icons/fi";

import { sendSeatUpdate } from "../services/websocket";

import {
    updateSeat,
    confirmFlightSeat,
    removeConfirmedSeat,
} from "../slice/flightSlice";


const FlightCard = ({
    flight,
    onSelect,
    selected = false,
}) => {

    const dispatch = useDispatch();

    const [showDetails, setShowDetails] = useState(false);
    const [showSeats, setShowSeats] = useState(false);
    const [selectedSeat, setSelectedSeat] = useState(null);


    // ==========================================
    // REDUX
    // ==========================================

    const seatUpdates = useSelector(
        (state) =>
            state.flight?.seatUpdates?.[flight.id] || {}
    );

    const confirmedSeat = useSelector(
        (state) =>
            state.flight?.confirmSeat?.[flight.id] || null
    );


    // ==========================================
    // CABIN / SEAT CONFIGURATION
    // ==========================================

    const cabinType = flight.cabin || "Economy";

    const cabinConfig = {

        First: {
            rows: 5,
            columns: ["A", "B", "C"],
            layout: "1-2",
            label: "First Class",
        },

        Business: {
            rows: 7,
            columns: ["A", "B", "C", "D"],
            layout: "2-2",
            label: "Business Class",
        },

        Premium_Economy: {
            rows: 8,
            columns: [
                "A",
                "B",
                "C",
                "D",
                "E",
                "F",
                "G",
            ],
            layout: "2-3-2",
            label: "Premium Economy",
        },

        Economy: {
            rows: 10,
            columns: [
                "A",
                "B",
                "C",
                "D",
                "E",
                "F",
            ],
            layout: "3-3",
            label: "Economy Class",
        },
    };


    const currentCabin =
        cabinConfig[cabinType] ||
        cabinConfig.Premium_Economy;

    const seatRows = currentCabin.rows;
    const seatColumns = currentCabin.columns;


    // ==========================================
    // WEBSOCKET
    // ==========================================

    const getWebSocketSeatStatus = (seat) => {
        return seatUpdates?.[seat] || null;
    };


    // ==========================================
    // CHECK OCCUPIED
    // ==========================================

    const isSeatOccupied = (seat) => {

        const status =
            getWebSocketSeatStatus(seat);

        return (
            status === "BOOKED" ||
            status === "OCCUPIED"
        );
    };


    // ==========================================
    // GET SEAT STATUS
    // ==========================================

    const getSeatStatus = (seat) => {

        const status =
            getWebSocketSeatStatus(seat);

        if (confirmedSeat === seat) {
            return "BOOKED";
        }

        return status || "AVAILABLE";
    };


    // ==========================================
    // HANDLE SEAT CLICK
    // ==========================================

    const handleSeatClick = (seat) => {

        if (isSeatOccupied(seat)) {
            return;
        }

        const status =
            getWebSocketSeatStatus(seat);

        if (status === "SELECTED") {
            return;
        }


        if (
            selectedSeat &&
            selectedSeat !== seat
        ) {

            sendSeatUpdate(
                flight.id,
                selectedSeat,
                "AVAILABLE"
            );

            dispatch(
                updateSeat({
                    flightId: flight.id,
                    seatNumber: selectedSeat,
                    status: "AVAILABLE",
                })
            );
        }


        setSelectedSeat(seat);

        dispatch(
            updateSeat({
                flightId: flight.id,
                seatNumber: seat,
                status: "SELECTED",
            })
        );


        sendSeatUpdate(
            flight.id,
            seat,
            "SELECTED"
        );
    };


    // ==========================================
    // TOGGLE SEATS
    // ==========================================

    const toggleSeats = () => {

        const newState = !showSeats;

        setShowSeats(newState);

        if (!newState) {

            if (selectedSeat) {

                sendSeatUpdate(
                    flight.id,
                    selectedSeat,
                    "AVAILABLE"
                );

                dispatch(
                    updateSeat({
                        flightId: flight.id,
                        seatNumber: selectedSeat,
                        status: "AVAILABLE",
                    })
                );
            }

            setSelectedSeat(null);
        }
    };


    // ==========================================
    // TOGGLE DETAILS
    // ==========================================

    const toggleDetails = () => {
        setShowDetails(!showDetails);
    };


    // ==========================================
    // CONFIRM SEAT
    // ==========================================

    const handleConfirmSeat = () => {

        if (!selectedSeat) {
            return;
        }

        dispatch(
            confirmFlightSeat({
                flightId: flight.id,
                seatNumber: selectedSeat,
            })
        );


        dispatch(
            updateSeat({
                flightId: flight.id,
                seatNumber: selectedSeat,
                status: "BOOKED",
            })
        );


        sendSeatUpdate(
            flight.id,
            selectedSeat,
            "BOOKED"
        );


        console.log(
            "Seat confirmed:",
            flight.id,
            selectedSeat
        );


        setSelectedSeat(null);
        setShowSeats(false);
    };


    // ==========================================
    // REMOVE CONFIRMED SEAT
    // ==========================================

    const handleRemoveConfirmedSeat = () => {

        if (!confirmedSeat) {
            return;
        }


        dispatch(
            removeConfirmedSeat(flight.id)
        );


        sendSeatUpdate(
            flight.id,
            confirmedSeat,
            "AVAILABLE"
        );


        dispatch(
            updateSeat({
                flightId: flight.id,
                seatNumber: confirmedSeat,
                status: "AVAILABLE",
            })
        );


        console.log(
            "Confirmed seat removed:",
            flight.id,
            confirmedSeat
        );
    };


    // ==========================================
    // RENDER
    // ==========================================

    return (

        <div
            className={`
                group
                relative
                w-full
                min-w-0
                max-w-full
                overflow-hidden
                bg-white
                rounded-2xl
                sm:rounded-3xl
                border
                transition-all
                duration-300

                ${
                    selected
                        ? `
                            border-blue-500
                            shadow-xl
                            shadow-blue-100
                            ring-2
                            ring-blue-100
                        `
                        : `
                            border-gray-200
                            shadow-sm
                            hover:border-blue-200
                            hover:shadow-xl
                        `
                }
            `}
        >

            {/* TOP ACCENT */}

            <div
                className={`
                    h-1
                    sm:h-1.5
                    w-full
                    bg-gradient-to-r
                    ${
                        selected
                            ? "from-blue-600 via-indigo-600 to-purple-600"
                            : "from-blue-500 via-cyan-500 to-indigo-500"
                    }
                `}
            />


            <div
                className="
                    w-full
                    min-w-0
                    p-3
                    sm:p-5
                    md:p-6
                    lg:p-7
                "
            >


                {/* ========================================== */}
                {/* HEADER */}
                {/* ========================================== */}

                <div
                    className="
                        flex
                        flex-col
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                        gap-3
                        sm:gap-4
                        mb-6
                        sm:mb-7
                    "
                >

                    <div
                        className="
                            flex
                            items-center
                            gap-2.5
                            sm:gap-3
                            min-w-0
                        "
                    >

                        <div
                            className="
                                shrink-0
                                w-10
                                h-10
                                sm:w-11
                                sm:h-11
                                rounded-xl
                                bg-gradient-to-br
                                from-blue-600
                                to-indigo-600
                                flex
                                items-center
                                justify-center
                                text-white
                                text-lg
                                sm:text-xl
                                shadow-md
                            "
                        >
                            ✈
                        </div>


                        <div className="min-w-0">

                            <h3
                                className="
                                    text-sm
                                    sm:text-lg
                                    font-bold
                                    text-gray-900
                                    truncate
                                "
                            >
                                {flight.airline}
                            </h3>

                            <p
                                className="
                                    text-[11px]
                                    sm:text-sm
                                    text-gray-500
                                    mt-0.5
                                "
                            >
                                {flight.flightNumber}
                            </p>

                        </div>

                    </div>


                    <span
                        className="
                            self-start
                            sm:self-auto
                            shrink-0
                            px-2.5
                            sm:px-3
                            py-1
                            sm:py-1.5
                            rounded-full
                            bg-green-50
                            border
                            border-green-100
                            text-green-600
                            text-[10px]
                            sm:text-xs
                            font-semibold
                        "
                    >
                        ● Available
                    </span>

                </div>


                {/* ========================================== */}
                {/* FLIGHT ROUTE */}
                {/* ========================================== */}

                <div
                    className="
                        w-full
                        min-w-0
                        grid
                        grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
                        items-center
                        gap-2
                        sm:gap-4
                        md:gap-6
                    "
                >

                    {/* DEPARTURE */}

                    <div className="min-w-0">

                        <p
                            className="
                                text-xl
                                sm:text-3xl
                                lg:text-4xl
                                font-extrabold
                                text-gray-900
                                tracking-tight
                                truncate
                            "
                        >
                            {flight.departureTime}
                        </p>

                        <div
                            className="
                                flex
                                items-center
                                gap-1
                                sm:gap-1.5
                                mt-1.5
                                sm:mt-2
                                min-w-0
                            "
                        >

                            <FiMapPin
                                size={12}
                                className="text-blue-500 shrink-0"
                            />

                            <span
                                className="
                                    text-xs
                                    sm:text-base
                                    font-semibold
                                    text-gray-700
                                    truncate
                                "
                            >
                                {flight.source}
                            </span>

                        </div>

                        <p
                            className="
                                text-[10px]
                                sm:text-[11px]
                                text-gray-400
                                mt-1
                            "
                        >
                            Departure
                        </p>

                    </div>


                    {/* MIDDLE */}

                    <div
                        className="
                            flex
                            flex-col
                            items-center
                            justify-center
                            w-14
                            sm:w-20
                            md:w-28
                            shrink-0
                        "
                    >

                        <div
                            className="
                                flex
                                items-center
                                gap-1
                                text-gray-400
                                mb-1.5
                                sm:mb-2
                            "
                        >

                            <FiClock
                                size={11}
                                className="shrink-0"
                            />

                            <span
                                className="
                                    text-[9px]
                                    sm:text-xs
                                    font-medium
                                    whitespace-nowrap
                                "
                            >
                                {flight.duration || "Direct"}
                            </span>

                        </div>


                        <div
                            className="
                                flex
                                items-center
                                w-full
                            "
                        >

                            <div
                                className="
                                    hidden
                                    sm:block
                                    flex-1
                                    border-t-2
                                    border-dashed
                                    border-gray-200
                                "
                            />

                            <div
                                className="
                                    shrink-0
                                    w-7
                                    h-7
                                    sm:w-9
                                    sm:h-9
                                    rounded-full
                                    bg-blue-50
                                    border
                                    border-blue-100
                                    flex
                                    items-center
                                    justify-center
                                    text-blue-600
                                    text-sm
                                    sm:text-base
                                    mx-1
                                "
                            >
                                →
                            </div>

                            <div
                                className="
                                    hidden
                                    sm:block
                                    flex-1
                                    border-t-2
                                    border-dashed
                                    border-gray-200
                                "
                            />

                        </div>


                        <span
                            className="
                                mt-1.5
                                sm:mt-2
                                text-[9px]
                                sm:text-[10px]
                                text-gray-400
                                whitespace-nowrap
                            "
                        >
                            {flight.stops === 0
                                ? "Non-stop"
                                : `${flight.stops} Stop`}
                        </span>

                    </div>


                    {/* ARRIVAL */}

                    <div
                        className="
                            min-w-0
                            text-right
                        "
                    >

                        <p
                            className="
                                text-xl
                                sm:text-3xl
                                lg:text-4xl
                                font-extrabold
                                text-gray-900
                                tracking-tight
                                truncate
                            "
                        >
                            {flight.arrivalTime}
                        </p>

                        <div
                            className="
                                flex
                                items-center
                                justify-end
                                gap-1
                                sm:gap-1.5
                                mt-1.5
                                sm:mt-2
                                min-w-0
                            "
                        >

                            <span
                                className="
                                    text-xs
                                    sm:text-base
                                    font-semibold
                                    text-gray-700
                                    truncate
                                "
                            >
                                {flight.destination}
                            </span>

                            <FiMapPin
                                size={12}
                                className="text-blue-500 shrink-0"
                            />

                        </div>

                        <p
                            className="
                                text-[10px]
                                sm:text-[11px]
                                text-gray-400
                                mt-1
                            "
                        >
                            Arrival
                        </p>

                    </div>

                </div>


                {/* ========================================== */}
                {/* FLIGHT META */}
                {/* ========================================== */}

                <div
                    className="
                        grid
                        grid-cols-2
                        gap-2
                        sm:gap-3
                        mt-6
                        sm:mt-7
                    "
                >

                    <MetaItem
                        label="Cabin"
                        value={currentCabin.label}
                    />

                    <MetaItem
                        label="Seat"
                        value={
                            confirmedSeat ||
                            "Not selected"
                        }
                        active={!!confirmedSeat}
                    />

                </div>


                {/* ========================================== */}
                {/* PRICE + ACTIONS */}
                {/* ========================================== */}

                <div
                    className="
                        w-full
                        min-w-0
                        mt-5
                        sm:mt-6
                        pt-4
                        sm:pt-5
                        border-t
                        border-gray-100
                    "
                >

                    <div
                        className="
                            flex
                            flex-col
                            lg:flex-row
                            lg:items-center
                            lg:justify-between
                            gap-4
                            sm:gap-5
                            w-full
                            min-w-0
                        "
                    >

                        {/* PRICE */}

                        <div className="shrink-0">

                            <p
                                className="
                                    text-[10px]
                                    sm:text-xs
                                    text-gray-400
                                    uppercase
                                    tracking-wide
                                "
                            >
                                Starting from
                            </p>

                            <div
                                className="
                                    flex
                                    items-end
                                    gap-1.5
                                    sm:gap-2
                                    mt-1
                                "
                            >

                                <span
                                    className="
                                        text-xl
                                        sm:text-3xl
                                        font-extrabold
                                        text-gray-900
                                        whitespace-nowrap
                                    "
                                >
                                    ₹{flight.price}
                                </span>

                                <span
                                    className="
                                        text-[10px]
                                        sm:text-xs
                                        text-gray-400
                                        mb-0.5
                                        sm:mb-1
                                        whitespace-nowrap
                                    "
                                >
                                    / passenger
                                </span>

                            </div>

                        </div>


                        {/* BUTTONS */}

                        <div
                            className="
                                grid
                                grid-cols-1
                                sm:grid-cols-3
                                gap-2
                                w-full
                                min-w-0
                                lg:flex-1
                                lg:max-w-[520px]
                            "
                        >

                            {/* DETAILS */}

                            <button
                                type="button"
                                onClick={toggleDetails}
                                className="
                                    min-w-0
                                    w-full
                                    h-10
                                    sm:h-11
                                    px-2
                                    sm:px-4
                                    rounded-xl
                                    border
                                    border-gray-200
                                    bg-white
                                    text-gray-700
                                    font-semibold
                                    text-xs
                                    sm:text-sm
                                    hover:bg-gray-50
                                    hover:border-gray-300
                                    transition
                                    flex
                                    items-center
                                    justify-center
                                    gap-1.5
                                    sm:gap-2
                                    whitespace-nowrap
                                "
                            >

                                {showDetails
                                    ? <FiChevronUp />
                                    : <FiChevronDown />
                                }

                                {showDetails
                                    ? "Hide"
                                    : "Details"}

                            </button>


                            {/* SEATS */}

                            <button
                                type="button"
                                onClick={toggleSeats}
                                className="
                                    min-w-0
                                    w-full
                                    h-10
                                    sm:h-11
                                    px-2
                                    sm:px-4
                                    rounded-xl
                                    bg-blue-50
                                    border
                                    border-blue-100
                                    text-blue-600
                                    font-semibold
                                    text-xs
                                    sm:text-sm
                                    hover:bg-blue-100
                                    transition
                                    flex
                                    items-center
                                    justify-center
                                    gap-1.5
                                    sm:gap-2
                                    whitespace-nowrap
                                "
                            >

                                💺

                                {showSeats
                                    ? "Hide Seats"
                                    : "Seats"}

                            </button>


                            {/* SELECT FLIGHT */}

                            <button
                                type="button"
                                onClick={() =>
                                    onSelect(flight)
                                }
                                className={`
                                    min-w-0
                                    w-full
                                    h-10
                                    sm:h-11
                                    px-2
                                    sm:px-4
                                    rounded-xl
                                    font-bold
                                    text-xs
                                    sm:text-sm
                                    text-white
                                    transition-all
                                    shadow-md
                                    whitespace-nowrap

                                    ${
                                        selected
                                            ? `
                                                bg-red-500
                                                hover:bg-red-600
                                                shadow-red-100
                                            `
                                            : `
                                                bg-gradient-to-r
                                                from-blue-600
                                                to-indigo-600
                                                hover:from-blue-700
                                                hover:to-indigo-700
                                                shadow-blue-100
                                            `
                                    }
                                `}
                            >

                                {selected ? (

                                    <span
                                        className="
                                            flex
                                            items-center
                                            justify-center
                                            gap-1.5
                                        "
                                    >
                                        <FiX />
                                        Deselect
                                    </span>

                                ) : (

                                    "Select Flight"

                                )}

                            </button>

                        </div>

                    </div>

                </div>


                {/* ========================================== */}
                {/* DETAILS */}
                {/* ========================================== */}

                {showDetails && (

                    <div
                        className="
                            w-full
                            min-w-0
                            mt-5
                            sm:mt-6
                            pt-5
                            sm:pt-6
                            border-t
                            border-gray-100
                        "
                    >

                        <div
                            className="
                                w-full
                                min-w-0
                                rounded-xl
                                sm:rounded-2xl
                                bg-gradient-to-br
                                from-gray-50
                                to-white
                                border
                                border-gray-200
                                p-3
                                sm:p-5
                                md:p-6
                            "
                        >

                            <div
                                className="
                                    flex
                                    flex-col
                                    sm:flex-row
                                    sm:items-center
                                    sm:justify-between
                                    gap-3
                                    mb-4
                                    sm:mb-5
                                "
                            >

                                <div className="min-w-0">

                                    <h4
                                        className="
                                            text-base
                                            sm:text-lg
                                            font-bold
                                            text-gray-900
                                        "
                                    >
                                        Flight Details
                                    </h4>

                                    <p
                                        className="
                                            text-[10px]
                                            sm:text-xs
                                            text-gray-400
                                            mt-1
                                        "
                                    >
                                        Complete flight information
                                    </p>

                                </div>

                                <span
                                    className="
                                        self-start
                                        hidden
                                        sm:block
                                        shrink-0
                                        px-3
                                        py-1.5
                                        rounded-lg
                                        bg-blue-50
                                        text-blue-600
                                        text-xs
                                        font-bold
                                    "
                                >
                                    {flight.flightNumber}
                                </span>

                            </div>


                            <div
                                className="
                                    grid
                                    grid-cols-1
                                    sm:grid-cols-2
                                    lg:grid-cols-3
                                    gap-2
                                    sm:gap-3
                                "
                            >

                                <DetailItem
                                    label="Airline"
                                    value={flight.airline}
                                />

                                <DetailItem
                                    label="Flight Number"
                                    value={flight.flightNumber}
                                />

                                <DetailItem
                                    label="Duration"
                                    value={
                                        flight.duration ||
                                        "N/A"
                                    }
                                />

                                <DetailItem
                                    label="From"
                                    value={flight.source}
                                />

                                <DetailItem
                                    label="To"
                                    value={flight.destination}
                                />

                                <DetailItem
                                    label="Departure"
                                    value={flight.departureTime}
                                />

                                <DetailItem
                                    label="Arrival"
                                    value={flight.arrivalTime}
                                />

                                <DetailItem
                                    label="Cabin"
                                    value={currentCabin.label}
                                />

                                <DetailItem
                                    label="Confirmed Seat"
                                    value={
                                        confirmedSeat ||
                                        "Not Selected"
                                    }
                                    green={
                                        !!confirmedSeat
                                    }
                                />

                                <DetailItem
                                    label="Price"
                                    value={`₹${flight.price}`}
                                />

                            </div>

                        </div>

                    </div>

                )}


                {/* ========================================== */}
                {/* SEAT MAP */}
                {/* ========================================== */}

                {showSeats && (

                    <div
                        className="
                            w-full
                            min-w-0
                            mt-5
                            sm:mt-6
                            pt-5
                            sm:pt-6
                            border-t
                            border-gray-100
                        "
                    >

                        <div
                            className="
                                w-full
                                min-w-0
                                rounded-xl
                                sm:rounded-2xl
                                bg-gradient-to-br
                                from-slate-50
                                to-white
                                border
                                border-gray-200
                                p-3
                                sm:p-5
                                md:p-6
                            "
                        >

                            {/* SEAT HEADER */}

                            <div
                                className="
                                    flex
                                    flex-col
                                    lg:flex-row
                                    lg:items-center
                                    lg:justify-between
                                    gap-4
                                    mb-5
                                    sm:mb-6
                                "
                            >

                                <div className="min-w-0">

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-2
                                        "
                                    >

                                        <div
                                            className="
                                                shrink-0
                                                w-8
                                                h-8
                                                sm:w-9
                                                sm:h-9
                                                rounded-lg
                                                bg-blue-600
                                                text-white
                                                flex
                                                items-center
                                                justify-center
                                            "
                                        >
                                            💺
                                        </div>

                                        <h4
                                            className="
                                                text-base
                                                sm:text-lg
                                                font-bold
                                                text-gray-900
                                            "
                                        >
                                            Select Your Seat
                                        </h4>

                                    </div>

                                    <p
                                        className="
                                            text-[10px]
                                            sm:text-xs
                                            text-gray-400
                                            mt-2
                                        "
                                    >
                                        Choose an available seat
                                    </p>

                                </div>


                                <div
                                    className="
                                        flex
                                        flex-wrap
                                        gap-2
                                    "
                                >

                                    <span
                                        className="
                                            px-2.5
                                            sm:px-3
                                            py-1
                                            sm:py-1.5
                                            rounded-full
                                            bg-green-50
                                            border
                                            border-green-100
                                            text-green-600
                                            text-[10px]
                                            sm:text-xs
                                            font-semibold
                                        "
                                    >
                                        ● Live
                                    </span>


                                    {confirmedSeat && (

                                        <span
                                            className="
                                                px-2.5
                                                sm:px-3
                                                py-1
                                                sm:py-1.5
                                                rounded-full
                                                bg-green-100
                                                text-green-700
                                                text-[10px]
                                                sm:text-xs
                                                font-semibold
                                            "
                                        >
                                            Confirmed: {confirmedSeat}
                                        </span>

                                    )}


                                    {selectedSeat && (

                                        <span
                                            className="
                                                px-2.5
                                                sm:px-3
                                                py-1
                                                sm:py-1.5
                                                rounded-full
                                                bg-blue-100
                                                text-blue-700
                                                text-[10px]
                                                sm:text-xs
                                                font-semibold
                                            "
                                        >
                                            Selected: {selectedSeat}
                                        </span>

                                    )}

                                </div>

                            </div>


                            {/* LEGEND */}

                            <div
                                className="
                                    flex
                                    flex-wrap
                                    gap-x-4
                                    sm:gap-x-5
                                    gap-y-2
                                    sm:gap-y-3
                                    mb-5
                                    sm:mb-6
                                    p-2.5
                                    sm:p-3
                                    rounded-xl
                                    bg-white
                                    border
                                    border-gray-100
                                "
                            >

                                <Legend
                                    className="bg-white border border-gray-300"
                                    label="Available"
                                />

                                <Legend
                                    className="bg-gray-300"
                                    label="Occupied"
                                />

                                <Legend
                                    className="bg-blue-600"
                                    label="Selected"
                                />

                                <Legend
                                    className="bg-orange-400"
                                    label="Live Locked"
                                />

                                <Legend
                                    className="bg-green-600"
                                    label="Confirmed"
                                />

                            </div>


                            {/* ========================================== */}
                            {/* AIRCRAFT */}
                            {/* ========================================== */}

                            <div
                                className="
                                    w-full
                                    overflow-x-auto
                                    pb-3
                                "
                            >

                                <div
                                    className="
                                        min-w-[320px]
                                        w-full
                                        max-w-md
                                        mx-auto
                                    "
                                >

                                    {/* COCKPIT */}

                                    <div
                                        className="
                                            relative
                                            mb-5
                                            sm:mb-6
                                            text-center
                                        "
                                    >

                                        <div
                                            className="
                                                mx-auto
                                                w-24
                                                sm:w-28
                                                h-9
                                                sm:h-10
                                                rounded-t-[50%]
                                                bg-gradient-to-b
                                                from-gray-200
                                                to-gray-100
                                                border
                                                border-gray-200
                                                flex
                                                items-center
                                                justify-center
                                            "
                                        >

                                            <span
                                                className="
                                                    text-[9px]
                                                    sm:text-[10px]
                                                    text-gray-400
                                                    font-semibold
                                                "
                                            >
                                                ✈ FRONT
                                            </span>

                                        </div>

                                    </div>


                                    {/* SEAT HEADER */}

                                    <div
                                        className="
                                            grid
                                            grid-cols-8
                                            gap-1.5
                                            sm:gap-2
                                            mb-2
                                        "
                                    >

                                        <div />

                                        {seatColumns.map(
                                            (column) => (

                                                <div
                                                    key={column}
                                                    className="
                                                        text-center
                                                        text-[10px]
                                                        sm:text-xs
                                                        font-bold
                                                        text-gray-400
                                                    "
                                                >
                                                    {column}
                                                </div>

                                            )
                                        )}

                                    </div>


                                    {/* SEAT ROWS */}

                                    <div
                                        className="
                                            space-y-1.5
                                            sm:space-y-2
                                        "
                                    >

                                        {Array.from(
                                            {
                                                length: seatRows,
                                            },
                                            (_, index) => {

                                                const row =
                                                    index + 1;

                                                return (

                                                    <div
                                                        key={row}
                                                        className="
                                                            grid
                                                            grid-cols-8
                                                            gap-1.5
                                                            sm:gap-2
                                                            items-center
                                                        "
                                                    >

                                                        <span
                                                            className="
                                                                text-[9px]
                                                                sm:text-[10px]
                                                                text-gray-400
                                                                text-center
                                                                font-semibold
                                                            "
                                                        >
                                                            {row}
                                                        </span>


                                                        {seatColumns.map(
                                                            (column) => {

                                                                const seat =
                                                                    `${column}${row}`;

                                                                const status =
                                                                    getSeatStatus(
                                                                        seat
                                                                    );


                                                                const occupied =
                                                                    status ===
                                                                        "BOOKED" ||
                                                                    status ===
                                                                        "OCCUPIED";


                                                                const selectedSeatNow =
                                                                    selectedSeat ===
                                                                    seat;


                                                                const confirmedSeatNow =
                                                                    confirmedSeat ===
                                                                    seat;


                                                                const liveLocked =
                                                                    status ===
                                                                        "SELECTED" &&
                                                                    !selectedSeatNow &&
                                                                    !confirmedSeatNow;


                                                                return (

                                                                    <button
                                                                        key={seat}
                                                                        type="button"

                                                                        disabled={
                                                                            occupied ||
                                                                            liveLocked ||
                                                                            confirmedSeatNow
                                                                        }

                                                                        onClick={() =>
                                                                            handleSeatClick(
                                                                                seat
                                                                            )
                                                                        }

                                                                        title={
                                                                            confirmedSeatNow
                                                                                ? `Seat ${seat} is confirmed`
                                                                                : occupied
                                                                                ? `Seat ${seat} is occupied`
                                                                                : liveLocked
                                                                                ? `Seat ${seat} is temporarily locked`
                                                                                : `Select seat ${seat}`
                                                                        }

                                                                        className={`
                                                                            w-full
                                                                            min-w-0
                                                                            h-8
                                                                            sm:h-10
                                                                            rounded-md
                                                                            sm:rounded-lg
                                                                            text-[9px]
                                                                            sm:text-xs
                                                                            font-bold
                                                                            transition-all
                                                                            duration-200

                                                                            ${
                                                                                confirmedSeatNow
                                                                                    ? `
                                                                                        bg-green-600
                                                                                        text-white
                                                                                        cursor-not-allowed
                                                                                        shadow-sm
                                                                                    `
                                                                                    : selectedSeatNow
                                                                                    ? `
                                                                                        bg-blue-600
                                                                                        text-white
                                                                                        ring-2
                                                                                        ring-blue-200
                                                                                        shadow-md
                                                                                        scale-105
                                                                                    `
                                                                                    : liveLocked
                                                                                    ? `
                                                                                        bg-orange-400
                                                                                        text-white
                                                                                        cursor-not-allowed
                                                                                    `
                                                                                    : occupied
                                                                                    ? `
                                                                                        bg-gray-300
                                                                                        text-gray-500
                                                                                        cursor-not-allowed
                                                                                    `
                                                                                    : `
                                                                                        bg-white
                                                                                        border
                                                                                        border-gray-200
                                                                                        text-gray-600
                                                                                        hover:border-blue-500
                                                                                        hover:text-blue-600
                                                                                        hover:bg-blue-50
                                                                                        hover:scale-105
                                                                                    `
                                                                            }
                                                                        `}
                                                                    >
                                                                        {seat}
                                                                    </button>

                                                                );
                                                            }
                                                        )}

                                                    </div>
                                                );
                                            }
                                        )}

                                    </div>

                                </div>

                            </div>


                            {/* ========================================== */}
                            {/* CONFIRMED SEAT */}
                            {/* ========================================== */}

                            {confirmedSeat && (

                                <div
                                    className="
                                        mt-5
                                        sm:mt-6
                                        flex
                                        flex-col
                                        sm:flex-row
                                        sm:items-center
                                        sm:justify-between
                                        gap-3
                                        sm:gap-4
                                        p-3
                                        sm:p-4
                                        rounded-xl
                                        bg-green-50
                                        border
                                        border-green-200
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-3
                                        "
                                    >

                                        <div
                                            className="
                                                shrink-0
                                                w-9
                                                h-9
                                                sm:w-10
                                                sm:h-10
                                                rounded-full
                                                bg-green-600
                                                text-white
                                                flex
                                                items-center
                                                justify-center
                                            "
                                        >
                                            <FiCheck />
                                        </div>

                                        <div>

                                            <p
                                                className="
                                                    text-[10px]
                                                    sm:text-xs
                                                    text-green-600
                                                "
                                            >
                                                Confirmed Seat
                                            </p>

                                            <p
                                                className="
                                                    text-sm
                                                    sm:text-base
                                                    font-bold
                                                    text-green-700
                                                "
                                            >
                                                {confirmedSeat}
                                            </p>

                                        </div>

                                    </div>


                                    <button
                                        type="button"
                                        onClick={
                                            handleRemoveConfirmedSeat
                                        }
                                        className="
                                            w-full
                                            sm:w-auto
                                            px-5
                                            h-10
                                            bg-red-500
                                            hover:bg-red-600
                                            text-white
                                            rounded-xl
                                            text-sm
                                            font-semibold
                                            transition
                                        "
                                    >
                                        Remove Seat
                                    </button>

                                </div>

                            )}


                            {/* ========================================== */}
                            {/* SELECTED SEAT */}
                            {/* ========================================== */}

                            {selectedSeat && (

                                <div
                                    className="
                                        mt-3
                                        sm:mt-4
                                        flex
                                        flex-col
                                        sm:flex-row
                                        sm:items-center
                                        sm:justify-between
                                        gap-3
                                        sm:gap-4
                                        p-3
                                        sm:p-4
                                        rounded-xl
                                        bg-blue-50
                                        border
                                        border-blue-100
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-3
                                        "
                                    >

                                        <div
                                            className="
                                                shrink-0
                                                w-9
                                                h-9
                                                sm:w-10
                                                sm:h-10
                                                rounded-full
                                                bg-blue-600
                                                text-white
                                                flex
                                                items-center
                                                justify-center
                                            "
                                        >
                                            💺
                                        </div>

                                        <div>

                                            <p
                                                className="
                                                    text-[10px]
                                                    sm:text-xs
                                                    text-blue-500
                                                "
                                            >
                                                Selected Seat
                                            </p>

                                            <p
                                                className="
                                                    text-sm
                                                    sm:text-base
                                                    font-bold
                                                    text-blue-700
                                                "
                                            >
                                                {selectedSeat}
                                            </p>

                                        </div>

                                    </div>


                                    <button
                                        type="button"
                                        onClick={
                                            handleConfirmSeat
                                        }
                                        className="
                                            w-full
                                            sm:w-auto
                                            px-6
                                            h-10
                                            bg-blue-600
                                            hover:bg-blue-700
                                            text-white
                                            rounded-xl
                                            text-sm
                                            font-bold
                                            transition
                                            shadow-md
                                        "
                                    >

                                        <span
                                            className="
                                                flex
                                                items-center
                                                justify-center
                                                gap-2
                                            "
                                        >
                                            <FiCheck />
                                            Confirm Seat
                                        </span>

                                    </button>

                                </div>

                            )}

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
};


// ==========================================
// META ITEM
// ==========================================

const MetaItem = ({
    label,
    value,
    active = false,
}) => {

    return (

        <div
            className={`
                min-w-0
                rounded-xl
                px-2.5
                sm:px-3
                py-2
                sm:py-2.5
                border

                ${
                    active
                        ? `
                            bg-green-50
                            border-green-100
                        `
                        : `
                            bg-gray-50
                            border-gray-100
                        `
                }
            `}
        >

            <p
                className="
                    text-[9px]
                    sm:text-xs
                    text-gray-400
                    uppercase
                    tracking-wide
                    truncate
                "
            >
                {label}
            </p>

            <p
                className={`
                    mt-1
                    text-[11px]
                    sm:text-sm
                    font-bold
                    truncate

                    ${
                        active
                            ? "text-green-600"
                            : "text-gray-700"
                    }
                `}
            >
                {value}
            </p>

        </div>
    );
};


// ==========================================
// DETAIL ITEM
// ==========================================

const DetailItem = ({
    label,
    value,
    green = false,
}) => {

    return (

        <div
            className="
                min-w-0
                p-3
                sm:p-4
                rounded-xl
                bg-white
                border
                border-gray-100
                hover:border-blue-100
                transition
            "
        >

            <p
                className="
                    text-[9px]
                    sm:text-xs
                    text-gray-400
                    uppercase
                    tracking-wide
                    mb-1
                    sm:mb-1.5
                "
            >
                {label}
            </p>

            <p
                className={`
                    text-xs
                    sm:text-base
                    font-semibold
                    break-words

                    ${
                        green
                            ? "text-green-600"
                            : "text-gray-700"
                    }
                `}
            >
                {value}
            </p>

        </div>
    );
};


// ==========================================
// LEGEND
// ==========================================

const Legend = ({
    className,
    label,
}) => {

    return (

        <div
            className="
                flex
                items-center
                gap-1.5
                sm:gap-2
                text-[10px]
                sm:text-xs
                text-gray-600
                whitespace-nowrap
            "
        >

            <span
                className={`
                    shrink-0
                    w-3
                    h-3
                    sm:w-4
                    sm:h-4
                    rounded
                    ${className}
                `}
            />

            {label}

        </div>
    );
};


export default FlightCard;