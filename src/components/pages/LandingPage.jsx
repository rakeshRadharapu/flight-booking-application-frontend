import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiCalendar,
  FiUsers,
  FiArrowRight,
  FiCheckCircle,
  FiShield,
  FiClock,
} from "react-icons/fi";
import { FaPlaneDeparture, FaPlaneArrival } from "react-icons/fa";

import { FiChevronDown } from "react-icons/fi";
import { Airports } from "../data/Airport";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { flightSearch } from "../slice/FlightSlice";

const LandingPage = () => {

  const dispatch=useDispatch();
  const navigate=useNavigate();

    const [travelerOpen, setTravelerOpen] = useState(false);
    const [cabinOpen, setCabinOpen] = useState(false);
  
    const MAX_TRAVELERS = 9
    const [travelerError, setTravelerError] = useState("");

    const [traveller, setTraveller] = useState({
    ADULT: 1,
    CHILD: 0,
    INFANT: 0,
    });

    const [cabin, setCabin] = useState("Economy");
    

    const updateTraveler = (type, value) => {
    setTraveller((prev) => ({
        ...prev,
        [type]: Math.max(0, prev[type] + value),
    }));
    };

    const totalTravelers =
    traveller.ADULT + traveller.CHILD + traveller.INFANT;

    const today = new Date().toISOString().split("T")[0];

    const [tripType, setTripType] = useState("ROUND_TRIP");

    const [departureDate, setDepartureDate] = useState("");
    const [returnDate, setReturnDate] = useState("");

    const [sources, setSources] = useState(null);
    const [destinations, setDestinations] = useState(null);

    const [fromSearch, setFromSearch] = useState("");
    const [toSearch, setToSearch] = useState("");

    const [showFromDropdown, setShowFromDropdown] = useState(false);
    const [showToDropdown, setShowToDropdown] = useState(false);

    const filteredFromAirports = Airports.list.filter((airport) =>
    `${airport.city} ${airport.country} ${airport.code} ${airport.name}`
        .toLowerCase()
        .includes(fromSearch.toLowerCase())
    );

    const filteredToAirports = Airports.list.filter((airport) =>
    `${airport.city} ${airport.country} ${airport.code} ${airport.name}`
        .toLowerCase()
        .includes(toSearch.toLowerCase())
    );

    const handleSwapAirports = () => {

      if (!sources && !destinations) {
        toast.error("Please select source and destination first");
        return;
      }

      setSources(destinations);
      setDestinations(sources);

      setFromSearch("");
      setToSearch("");

      setShowFromDropdown(false);
      setShowToDropdown(false);
    };

      const handleSubmit = async (e) => { 
      e.preventDefault();

      if (!sources) {
        toast.error("Please select a source airport");
        return;
      }

      if (!destinations) {
        toast.error("Please select a destination airport");
        return;
      }

      if (!departureDate) {
        toast.error("Please select departure date");
        return;
      }

      if (tripType === "ROUND_TRIP" && !returnDate) {
        toast.error("Please select return date");
        return;
      }

      const source = sources.code;
      const destination = destinations.code;

      if (source === destination) {
        toast.error("Source and destination should be different");
        return;
      }

      const payload = {
        tripType,
        source,
        destination,
        departureDate,
        returnDate: tripType === "ONE_WAY" ? null : returnDate,
        cabin,
        travelers: traveller,
        totalTravelers
      };

      try {
        const result = await dispatch(
          flightSearch(payload)
        ).unwrap();

        navigate("/flights")

      } catch (error) {
        console.error("Flight Search Error:", error);
        toast.error("Unable to search flights");
      }
    };


  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-sky-100 selection:text-sky-900">

      {/* ================= NAVBAR ================= */}
      <nav className="absolute top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-20 flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg">
                <FaPlaneDeparture className="text-white text-xl" />
              </div>

              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Travel Times
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 text-white/90 font-medium">
              <a href="#home" className="hover:text-sky-200 transition-colors duration-200">
                Home
              </a>

              <a
                href="#destinations"
                className="hover:text-sky-200 transition-colors duration-200"
              >
                Destinations
              </a>

              <a href="#offers" className="hover:text-sky-200 transition-colors duration-200">
                Offers
              </a>

              <a href="#about" className="hover:text-sky-200 transition-colors duration-200">
                About
              </a>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/login"
                className="px-3 sm:px-5 py-2 text-sm sm:text-base text-white font-semibold border border-white/25 hover:bg-white/10 hover:border-white/50 rounded-xl transition-all"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-3 sm:px-5 py-2 text-sm sm:text-base bg-white text-slate-900 font-bold rounded-xl hover:bg-sky-50 transition-all shadow-lg"
              >
                Sign Up
              </Link>
            </div>

          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="
          relative
          min-h-170
          sm:min-h-180
          flex
          items-center
          justify-center
          overflow-visible
          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk-8F6Xl9Jo-VM2dc48EBUmM6LInS2Cix8UYrbkAbcMBjTeCuqJK2I9O6n&s=10')",
        
        }}
      >

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-950/45" />

        {/* Blue Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/85 via-slate-900/45 to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">

          {/* Hero Text */}
          <div className="text-center text-white max-w-3xl mx-auto">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm mb-6 shadow-lg">
              <FaPlaneDeparture />
              <span>Plan effortless. Journey endless.</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] drop-shadow-lg">
              Fly Beyond
              <span className="block bg-linear-to-r from-sky-200 via-cyan-200 to-white bg-clip-text text-transparent">
                Boundaries
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/85 max-w-2xl mx-auto leading-8">
                Experience a smarter way to travel with instant confirmation and stress-free booking management.
            </p>

          </div>

          {/* ================= SEARCH CARD ================= */}
           <div className="mt-10 w-full max-w-350 mx-auto px-2 sm:px-4">

            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-[0_25px_70px_-20px_rgba(15,23,42,0.45)] ring-1 ring-white/60 p-4 sm:p-6">

                {/* Trip Type */}
                <div className="flex flex-wrap gap-2 mb-6 p-1 bg-slate-100 rounded-2xl w-fit">

                <label className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-xl hover:bg-white transition-all">
                    <input
                    type="radio"
                    name="trip"
                    value="ONE_WAY"
                    checked={tripType === "ONE_WAY"}
                    onChange={(e) => {
                        setTripType(e.target.value);
                        setReturnDate("");
                    }}
                    className="accent-sky-600"
                    />

                    <span className="text-sm font-medium">
                    One Way
                    </span>
                </label>

                 <label className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-xl hover:bg-white transition-all">
                    <input
                    type="radio"
                    name="trip"
                    value="ROUND_TRIP"
                    checked={tripType === "ROUND_TRIP"}
                    onChange={(e) => setTripType(e.target.value)}
                    className="accent-sky-600"
                    />

                    <span className="text-sm font-medium">
                    Round Trip
                    </span>
                </label>


                <label className="flex items-center gap-2 cursor-pointer px-4 py-2 rounded-xl hover:bg-white transition-all">
                    <input
                    type="radio"
                    name="trip"
                    value="MULTI_CITY"
                    checked={tripType === "MULTI_CITY"}
                    onChange={(e) => setTripType(e.target.value)}
                    className="accent-sky-600"
                    />

                    <span className="text-sm font-medium">
                    Multi City
                    </span>
                </label>

                </div>


                {/* Search Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">

               {/* FROM */}
                <div className="relative border border-slate-200 bg-slate-50/70 rounded-2xl p-3 hover:border-sky-400 hover:bg-white hover:shadow-md transition-all">

                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold tracking-widest mb-1">
                    <FaPlaneDeparture />
                    <span>SOURCE</span>
                  </div>

                  <input
                    type="text"
                    value={sources ? `${sources.city} (${sources.code})` : fromSearch}
                    placeholder="City or airport"
                    onChange={(e) => {
                      setSources(null);
                      setFromSearch(e.target.value);
                      setShowFromDropdown(true);
                    }}
                    onFocus={() => setShowFromDropdown(true)}
                    className="
                      w-full
                      font-semibold
                      text-gray-800
                      outline-none
                      bg-transparent
                      text-sm
                      placeholder:text-gray-400
                      cursor-pointer
                    "
                  />

                  {sources && (
                    <div className="text-xs text-slate-400 mt-1 truncate">
                      {sources.name}
                    </div>
                  )}

                  {/* FROM DROPDOWN */}
                  {showFromDropdown && fromSearch && (
                    <div className="
                      absolute
                      z-50
                      left-0
                      right-0
                      top-full
                      mt-2
                      bg-white
                      border
                      border-gray-200
                      rounded-xl
                      shadow-xl
                      max-h-64
                      overflow-y-auto
                    ">
                      {filteredFromAirports.length > 0 ? (
                        filteredFromAirports.map((airport) => (
                          <button
                            type="button"
                            key={airport.code}
                            onClick={() => {
                              setSources(airport);
                              setFromSearch("");
                              setShowFromDropdown(false);
                            }}
                            className="
                              w-full
                              text-left
                              px-4
                              py-3
                              hover:bg-blue-50
                              transition
                              border-b
                              border-gray-100
                              last:border-b-0
                            "
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-gray-800">
                                  {airport.city}
                                </p>

                                <p className="text-xs text-gray-500">
                                  {airport.name}
                                </p>

                                <p className="text-xs text-gray-400">
                                  {airport.country}
                                </p>
                              </div>

                              <span className="
                                font-bold
                                text-blue-600
                                text-sm
                                bg-blue-50
                                px-2
                                py-1
                                rounded
                              ">
                                {airport.code}
                              </span>
                            </div>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-4 text-sm text-gray-500">
                          No airports found
                        </div>
                      )}
                    </div>
                  )}

                </div>


                {/* SWAP BUTTON */}
                <div className="relative hidden lg:flex items-center justify-center -mx-2 z-10">

                  <button
                    type="button"
                    onClick={handleSwapAirports}
                    disabled={!sources && !destinations}
                    title="Swap source and destination"
                    className="
                      absolute
                      w-10
                      h-10
                      rounded-full
                      bg-white
                      border
                      border-gray-200
                      shadow-md
                      flex
                      items-center
                      justify-center
                      text-blue-600
                      hover:bg-blue-50
                      hover:border-blue-400
                      hover:shadow-lg
                      transition
                      disabled:opacity-40
                      disabled:cursor-not-allowed
                      cursor-pointer
                    "
                  >
                    ⇄
                  </button>

                </div>


                {/* TO */}
                <div className="relative border border-slate-200 bg-slate-50/70 rounded-2xl p-3 hover:border-sky-400 hover:bg-white hover:shadow-md transition-all">

                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold tracking-widest mb-1">
                    <FaPlaneArrival />
                    <span>DESTINATION</span>
                  </div>

                  <input
                    type="text"
                    value={
                      destinations
                        ? `${destinations.city} (${destinations.code})`
                        : toSearch
                    }
                    placeholder="City or airport"
                    onChange={(e) => {
                      setDestinations(null);
                      setToSearch(e.target.value);
                      setShowToDropdown(true);
                    }}
                    onFocus={() => setShowToDropdown(true)}
                    className="
                      w-full
                      font-semibold
                      text-gray-800
                      outline-none
                      bg-transparent
                      text-sm
                      placeholder:text-gray-400
                      cursor-pointer
                    "
                  />

                  {destinations && (
                    <div className="text-xs text-slate-400 mt-1 truncate">
                      {destinations.name}
                    </div>
                  )}

                  {/* TO DROPDOWN */}
                  {showToDropdown && toSearch && (
                    <div className="
                      absolute
                      z-50
                      left-0
                      right-0
                      top-full
                      mt-2
                      bg-white
                      border
                      border-gray-200
                      rounded-xl
                      shadow-xl
                      max-h-64
                      overflow-y-auto
                    ">
                      {filteredToAirports.length > 0 ? (
                        filteredToAirports.map((airport) => (
                          <button
                            type="button"
                            key={airport.code}
                            onClick={() => {
                              setDestinations(airport);
                              setToSearch("");
                              setShowToDropdown(false);
                            }}
                            className="
                              w-full
                              text-left
                              px-4
                              py-3
                              hover:bg-blue-50
                              transition
                              border-b
                              border-gray-100
                              last:border-b-0
                            "
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-gray-800">
                                  {airport.city}
                                </p>

                                <p className="text-xs text-gray-500">
                                  {airport.name}
                                </p>

                                <p className="text-xs text-gray-400">
                                  {airport.country}
                                </p>
                              </div>

                              <span className="
                                font-bold
                                text-blue-600
                                text-sm
                                bg-blue-50
                                px-2
                                py-1
                                rounded
                              ">
                                {airport.code}
                              </span>
                            </div>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-4 text-sm text-gray-500">
                          No airports found
                        </div>
                      )}
                    </div>
                  )}

                </div>

                {/* Departure */}
                <div className="border border-slate-200 bg-slate-50/70 rounded-2xl p-3 hover:border-sky-400 hover:bg-white hover:shadow-md transition-all">

                <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold tracking-widest mb-1">
                    <FiCalendar />
                    <span>DEPARTURE</span>
                </div>

                <input
                    type="date"
                    value={departureDate}
                    min={today}
                    onChange={(e) => {
                    const selectedDate = e.target.value;

                    setDepartureDate(selectedDate);

                    // Clear return date if it becomes invalid
                    if (returnDate && returnDate < selectedDate) {
                        setReturnDate("");
                    }
                    }}
                    className="
                    w-full
                    font-semibold
                    text-gray-800
                    outline-none
                    bg-transparent
                    cursor-pointer
                    "
                />

                </div>

                {/* Return */}
               
                <div
                  className={`
                    border
                    rounded-xl
                    p-3
                    transition
                    ${
                      tripType === "ONE_WAY"
                        ? "bg-gray-100 border-gray-200 opacity-60 cursor-not-allowed"
                        : "border-gray-200 hover:border-blue-400"
                    }
                  `}
                >
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold tracking-widest mb-1">
                    <FiCalendar />
                    <span>RETURN</span>
                  </div>

                  {tripType === "ONE_WAY" ? (
                    <div className="font-semibold text-gray-400">
                      Not available for one way
                    </div>
                  ) : (
                    <input
                      type="date"
                      value={returnDate}
                      min={departureDate || today}
                      disabled={!departureDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="
                        w-full
                        font-semibold
                        text-gray-800
                        outline-none
                        bg-transparent
                        cursor-pointer
                        disabled:cursor-not-allowed
                      "
                    />
                  )}
                </div>

            </div>


                {/* Travelers + Cabin Class */}
                <div className="mt-4 flex flex-col sm:flex-row gap-3">

                {/* ================= TRAVELERS ================= */}
                <div className="relative w-full sm:w-55 ">

                    <button
                    type="button"
                    onClick={() => {
                        setTravelerOpen(!travelerOpen);
                        setCabinOpen(false);
                    }}
                    className="w-full h-13 border border-gray-200 rounded-xl px-3 
                                flex items-center justify-between bg-white
                                hover:border-blue-400 transition
                                cursor-pointer"
                                
                    >
                    <div className="flex items-center gap-2">

                        <FiUsers className="text-blue-600" size={19} />

                        <div className="text-left">
                        <p className="text-[10px] text-gray-400 uppercase ">
                            Travelers
                        </p>

                        <p className="text-sm font-semibold text-gray-800">
                            {totalTravelers} Traveler{totalTravelers !== 1 ? "s" : ""}
                        </p>
                        </div>

                    </div>

                    <FiChevronDown
                        className={`text-gray-500 transition-transform ${
                        travelerOpen ? "rotate-180" : ""
                        }`}
                    />
                    </button>


                    {/* Travelers Dropdown */}
                    {travelerOpen && (
                    <div className="absolute z-50 mt-2 w-full sm:w-70 
                                    bg-white rounded-xl shadow-2xl border border-gray-200 p-4">

                        {/* Adults */}
                        <div className="flex items-center justify-between py-3">

                        <div>
                            <p className="font-semibold text-gray-800 text-sm">
                            Adults
                            </p>

                            <p className="text-xs text-gray-400">
                            Age 12+
                            </p>
                        </div>

                        <div className="flex items-center gap-3">

                            <button
                            type="button"
                            onClick={() =>{
                              if (traveller.ADULT > 1) {
                                setTravelerError("");
                                updateTraveler("ADULT", -1);
                              }
                            }}
                            className="w-8 h-8 rounded-full border border-gray-300
                                        text-lg hover:bg-gray-100 disabled:opacity-40
                                        cursor-pointer"
                                        
                            disabled={traveller.ADULT <= 1}
                            >
                            −
                            </button>

                            <span className="w-5 text-center font-semibold">
                            {traveller.ADULT}
                            </span>

                            <button
                            type="button"
                            onClick={() =>{
                              if(totalTravelers >= MAX_TRAVELERS){
                                setTravelerError("You can select a maximum of 9 travelers");
                                return;
                              }
                              setTravelerError("");
                                updateTraveler("ADULT", 1)
                            }}
                            className="w-8 h-8 rounded-full border border-gray-300
                                        text-lg hover:bg-gray-100
                                        cursor-pointer"
                            >
                            +
                            </button>

                        </div>
                        </div>


                        {/* Children */}
                        <div className="flex items-center justify-between py-3 ">

                        <div>
                            <p className="font-semibold text-gray-800 text-sm">
                            Children
                            </p>

                            <p className="text-xs text-gray-400">
                            Age 2–11
                            </p>
                        </div>

                        <div className="flex items-center gap-3">

                            <button
                            type="button"
                            onClick={() =>{
                              if (traveller.CHILD > 0) {
                                setTravelerError("");
                                updateTraveler("CHILD", -1);
                              }
                            }}
                            className="w-8 h-8 rounded-full border border-gray-300
                                        text-lg hover:bg-gray-100 disabled:opacity-40
                                        cursor-pointer"
                            disabled={traveller.CHILD <= 0}
                            >
                            −
                            </button>

                            <span className="w-5 text-center font-semibold">
                            {traveller.CHILD}
                            </span>

                            <button
                            type="button"
                            onClick={() =>{
                                if(totalTravelers >= MAX_TRAVELERS){
                                setTravelerError("You can select a maximum of 9 travelers");
                                return;
                              }
                              setTravelerError("");
                            
                                updateTraveler("CHILD", 1)
                            }}
                            className="w-8 h-8 rounded-full border border-gray-300
                                        text-lg hover:bg-gray-100
                                        cursor-pointer"
                            >
                            +
                            </button>
                            

                        </div>
                        </div>


                        {/* Infants */}
                        <div className="flex items-center justify-between py-3 ">

                        <div>
                            <p className="font-semibold text-gray-800 text-sm">
                            Infants
                            </p>

                            <p className="text-xs text-gray-400">
                            Under 2
                            </p>
                        </div>

                        <div className="flex items-center gap-3">

                            <button
                            type="button"
                            onClick={() => {
                              if (traveller.INFANT > 0) {
                                setTravelerError("");
                                updateTraveler("INFANT", -1);
                              }
                            }}
                            className="w-8 h-8 rounded-full border border-gray-300
                                        text-lg hover:bg-gray-100 disabled:opacity-40
                                        cursor-pointer"
                            disabled={traveller.INFANT <= 0}
                            >
                            −
                            </button>

                            <span className="w-5 text-center font-semibold">
                            {traveller.INFANT}
                            </span>

                            <button
                            type="button"
                            onClick={() =>{
                                if(totalTravelers >= MAX_TRAVELERS){
                                setTravelerError("You can select a maximum of 9 travelers");
                                return;
                              }
                              setTravelerError("");

                                updateTraveler("INFANT", 1)
                            }}
                            className="w-8 h-8 rounded-full border border-gray-300
                                        text-lg hover:bg-gray-100
                                        cursor-pointer"
                            >
                            +
                            </button>

                        </div>
                        </div>
                        {travelerError && (
                          <p className="mt-2 text-xs text-red-500 text-center">
                          {travelerError}
                          </p>
                        )}


                        {/* Done */}
                        <button
                        type="button"
                        onClick={() => setTravelerOpen(false)}
                        className="w-full mt-3 h-9 rounded-lg bg-blue-600
                                    text-white text-sm font-semibold hover:bg-blue-700
                                    cursor-pointer"
                        >
                        Done
                        </button>

                    </div>
                    )}

                </div>


                {/* ================= CABIN CLASS ================= */}
                <div className="relative w-full sm:w-55">

                    <button
                    type="button"
                    onClick={() => {
                        setCabinOpen(!cabinOpen);
                        setTravelerOpen(false);
                    }}
                    className="w-full h-13 border border-gray-200 rounded-xl px-3
                                flex items-center justify-between bg-white
                                hover:border-blue-400 transition
                                cursor-pointer"
                    >

                    <div className="text-left">

                        <p className="text-[10px] text-gray-400 uppercase">
                        Cabin Class
                        </p>

                        <p className="text-sm font-semibold text-gray-800">
                        {cabin}
                        </p>

                    </div>

                    <FiChevronDown
                        className={`text-gray-500 transition-transform ${
                        cabinOpen ? "rotate-180" : ""
                        }`}
                    />

                    </button>


                    {/* Cabin Dropdown */}
                    {cabinOpen && (
                    <div className="absolute z-50 mt-2 w-full bg-white
                                    rounded-xl shadow-2xl border border-gray-200
                                    overflow-hidden">

                        {[
                        "Economy",
                        "Premium Economy",
                        "Business",
                        "First",
                        ].map((cabin) => (
                        <button
                            key={cabin}
                            type="button"
                            onClick={() => {
                            setCabin(cabin);
                            setCabinOpen(false);
                            }}
                            className={`w-full text-left px-4 py-3 text-sm
                                        hover:bg-amber-50/30 transition-colors duration-200
                                        cursor-pointer
                                        ${
                                        cabin === cabin
                                            ? "bg-blue-50 text-blue-600 font-semibold"
                                            : "text-gray-700"
                                        }`}
                        >
                            {cabin}
                        </button>
                        ))}

                    </div>
                    )}

                </div>

                <button
                      className="relative w-full
                      sm:w-75
                      h-13
                      bg-linear-to-r
                      from-blue-600
                      to-purple-600
                      hover:from-blue-700
                      hover:to-purple-700
                      text-white
                      rounded-xl
                      font-semibold
                      flex
                      items-center
                      justify-center
                      gap-2
                      transition
                      shadow-lg
                      cursor-pointer
                      ml-0
                      sm:ml-20
                      md:ml-40
                      lg:ml-95
                      
                      
                      " 
                      onClick={handleSubmit}
                  >
                      <FiSearch size={20} />
                      Search Flights
                  </button>

                </div>

            </div>

            </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sky-600 font-bold text-sm uppercase tracking-[0.18em]">
              Why choose Sky Flights?
            </p>

            <h2 className="mt-2 text-3xl sm:text-4xl font-bold">
              Everything you need for a better journey
            </h2>

            <p className="mt-4 text-gray-500">
              Simple, reliable and convenient flight booking designed
              for modern travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">

            <div className="p-7 rounded-3xl bg-linear-to-br from-sky-50 to-white border border-sky-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-100/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-lg shadow-sky-600/20">
                <FiSearch size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Easy Flight Search
              </h3>

              <p className="mt-2 text-gray-500">
                Search and compare flights from multiple airlines
                in one convenient place.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-linear-to-br from-indigo-50 to-white border border-indigo-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/20">
                <FiCheckCircle size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Best Prices
              </h3>

              <p className="mt-2 text-gray-500">
                Find competitive fares and choose the option
                that works best for your budget.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-linear-to-br from-emerald-50 to-white border border-emerald-100 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-100/50 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/20">
                <FiShield size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold">
                Secure Booking
              </h3>

              <p className="mt-2 text-gray-500">
                Your booking information is protected with
                secure and reliable technology.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= DESTINATIONS ================= */}
      <section
        id="destinations"
        className="py-20 sm:py-24 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

            <div>
              <p className="text-blue-600 font-semibold">
                Explore
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold mt-1">
                Popular Destinations
              </h2>

              <p className="text-gray-500 mt-2">
                Find your next unforgettable destination.
              </p>
            </div>

            <button className="flex items-center gap-2 text-blue-600 font-semibold">
              View all
              <FiArrowRight />
            </button>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

            {[
              {
                city: "Dubai",
                country: "United Arab Emirates",
                price: "From ₹12,999",
                image:
                  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
              },
              {
                city: "Singapore",
                country: "Singapore",
                price: "From ₹15,499",
                image:
                  "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
              },
              {
                city: "Bangkok",
                country: "Thailand",
                price: "From ₹13,999",
                image:
                  "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80",
              },
              {
                city: "London",
                country: "United Kingdom",
                price: "From ₹42,999",
                image:
                  "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
              },
            ].map((destination) => (
              <div
                key={destination.city}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-300/40 transition-all duration-300"
              >

                <div className="relative h-52 overflow-hidden">

                  <img
                    src={destination.image}
                    alt={destination.city}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />

                </div>

                <div className="p-5">

                  <h3 className="text-xl font-bold">
                    {destination.city}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {destination.country}
                  </p>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="font-bold text-sky-600">
                      {destination.price}
                    </span>

                    <FiArrowRight className="text-blue-600 group-hover:translate-x-1 transition" />

                  </div>

                </div>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        id="offers"
        className="
          relative
          py-16
          sm:py-20
          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')",
        }}
      >

        <div className="absolute inset-0 bg-blue-950/70" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6">

          <FiClock className="mx-auto text-white text-4xl mb-5" />

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Ready for your next adventure?
          </h2>

          <p className="mt-4 text-blue-100 text-base sm:text-lg">
            Search thousands of flights and start planning your
            next journey today.
          </p>

          <Link
            to="/home"
            className="
              inline-flex
              items-center
              gap-2
              mt-8
              px-7
              py-3
              bg-white
              text-blue-600
              rounded-xl
              font-bold
              hover:bg-blue-50
              transition
            "
          >
            Book a Flight
            <FiArrowRight />
          </Link>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer
        id="about"
        className="bg-slate-950 text-slate-400 py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            <div>
              <div className="flex items-center gap-2">

                <FaPlaneDeparture className="text-sky-400" />

                <span className="text-2xl font-bold text-white">
                  Travel Times
                </span>

              </div>

              <p className="mt-4 text-sm leading-6">
                Making flight booking simple, secure and
                convenient for travelers everywhere.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">
                Company
              </h3>

              <div className="space-y-2 text-sm">
                <p>About Us</p>
                <p>Careers</p>
                <p>Contact</p>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">
                Support
              </h3>

              <div className="space-y-2 text-sm">
                <p>Help Center</p>
                <p>Booking Guide</p>
                <p>Cancellation</p>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">
                Legal
              </h3>

              <div className="space-y-2 text-sm">
                <p>Privacy Policy</p>
                <p>Terms & Conditions</p>
                <p>Refund Policy</p>
              </div>
            </div>

          </div>

          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
            © 2026 Travel Times. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  );
};

export default LandingPage;