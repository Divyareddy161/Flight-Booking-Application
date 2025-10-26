// Dummy  Flights Data 
const flights = [
  // Domestic Flights
  { flight: "AI101", airline: "Air India", source: "Delhi", destination: "Mumbai", date: "2025-10-30", price: "$120", departure:"08:00", arrival:"10:00", type:"domestic" },
  { flight: "6E202", airline: "IndiGo", source: "Delhi", destination: "Hyderabad", date: "2025-10-12", price: "$95", departure:"09:30", arrival:"12:00", type:"domestic" },
  { flight: "SG303", airline: "SpiceJet", source: "Goa", destination: "Mumbai", date: "2025-10-25", price: "$110", departure:"07:00", arrival:"08:30", type:"domestic" },
  { flight: "UK404", airline: "Vistara", source: "Mumbai", destination: "Delhi", date: "2025-10-28", price: "$130", departure:"11:00", arrival:"13:30", type:"domestic" },
  { flight: "AI105", airline: "Air India", source: "Chennai", destination: "Kolkata", date: "2025-10-30", price: "$120", departure:"06:00", arrival:"08:30", type:"domestic" },
  { flight: "6E210", airline: "IndiGo", source: "Bangalore", destination: "Hyderabad", date: "2025-10-12", price: "$95", departure:"14:00", arrival:"15:30", type:"domestic" },
  // International Flights
  { flight: "AI501", airline: "Air India", source: "Delhi", destination: "Singapore", date: "2025-11-05", price: "$450", departure:"02:00", arrival:"10:00", type:"international" },
  { flight: "6E701", airline: "IndiGo", source: "Mumbai", destination: "Dubai", date: "2025-11-15", price: "$400", departure:"03:00", arrival:"06:00", type:"international" },
  { flight: "SG801", airline: "SpiceJet", source: "Chennai", destination: "Bangkok", date: "2025-12-01", price: "$380", departure:"04:30", arrival:"08:00", type:"international" },
  { flight: "UK901", airline: "Vistara", source: "Delhi", destination: "London", date: "2025-12-20", price: "$900", departure:"23:00", arrival:"07:00", type:"international" }
];

// This is logic for Search Form in index page
const searchForm = document.getElementById("searchForm");
if(searchForm){
  searchForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    const source = document.getElementById("source").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const date = document.getElementById("date").value;
    window.location.href = `flights.html?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(destination)}&date=${date}`;
  });
}

// It is Flights Page Logic 
const flightsList = document.getElementById("flightsList");
if(flightsList){
  const params = new URLSearchParams(window.location.search);
  const searchSource = params.get("source")?.toLowerCase() || "";
  const searchDestination = params.get("destination")?.toLowerCase() || "";
  const searchDate = params.get("date") || "";

  const today = new Date().toISOString().split("T")[0];

  let filteredFlights = flights.filter(f=>{
    return f.date >= today &&
      (!searchSource || f.source.toLowerCase()===searchSource) &&
      (!searchDestination || f.destination.toLowerCase()===searchDestination) &&
      (!searchDate || f.date===searchDate);
  });

  // Clear flights list
  flightsList.innerHTML = "";

  // Create Back button when searched for flights
  if(searchSource || searchDestination || searchDate){
    const backBtn = document.createElement("button");
    backBtn.textContent = "Back to All Flights";
    backBtn.classList.add("backBtn");
    backBtn.addEventListener("click", ()=>{
      window.location.href="flights.html";
    });
    flightsList.parentNode.insertBefore(backBtn, flightsList.nextSibling);
  }

  // This will Display flights filtered after the search is done
  if(filteredFlights.length){
    filteredFlights.forEach(f=>{
      const div = document.createElement("div");
      div.classList.add("flight-card");
      div.innerHTML = `
        <h3>${f.flight} - ${f.airline}</h3>
        <p>From: ${f.source} → To: ${f.destination}</p>
        <p>Date: ${f.date}</p>
        <p>Departure: ${f.departure} | Arrival: ${f.arrival}</p>
        <p>Price: ${f.price}</p>
        <button class="bookBtn">Book</button>
      `;
      div.querySelector(".bookBtn").addEventListener("click", ()=>{
        localStorage.setItem("selectedFlight", JSON.stringify(f));
        window.location.href="booking.html";
      });
      flightsList.appendChild(div);
    });
  } else if(searchSource || searchDestination || searchDate){
    flightsList.innerHTML += "<p>No flights found for your search.</p>";
  } else {
    // Display all flights
    flights.forEach(f=>{
      const div = document.createElement("div");
      div.classList.add("flight-card");
      div.innerHTML = `
        <h3>${f.flight} - ${f.airline}</h3>
        <p>From: ${f.source} → To: ${f.destination}</p>
        <p>Date: ${f.date}</p>
        <p>Departure: ${f.departure} | Arrival: ${f.arrival}</p>
        <p>Price: ${f.price}</p>
        <button class="bookBtn">Book</button>
      `;
      div.querySelector(".bookBtn").addEventListener("click", ()=>{
        localStorage.setItem("selectedFlight", JSON.stringify(f));
        window.location.href="booking.html";
      });
      flightsList.appendChild(div);
    });
  }
}

// This is Booking Page Logic 
const bookingForm = document.getElementById("bookingForm");
if(bookingForm){
  // Payment fields
  const paymentSelect = document.getElementById("payment");
  const cardDetails = document.getElementById("cardDetails");
  const upiDetails = document.getElementById("upiDetails");

  if(paymentSelect){
    paymentSelect.addEventListener("change", ()=>{
      const value = paymentSelect.value;
      cardDetails.style.display = (value === "card") ? "block" : "none";
      upiDetails.style.display = (value === "upi") ? "block" : "none";

      // Unnecessary details are not visible when cash option is selected
      if(value !== "card"){
        document.getElementById("cardNumber").value = "";
        document.getElementById("expiry").value = "";
        document.getElementById("cvv").value = "";
      }
      if(value !== "upi"){
        document.getElementById("upiId").value = "";
      }
    });
  }

  bookingForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const tripTypeBooking = document.getElementById("tripTypeBooking")?.value || "";
    const returnDate = document.getElementById("returnDateBooking")?.value || "";
    const payment = document.getElementById("payment").value;

    const selectedFlight = JSON.parse(localStorage.getItem("selectedFlight"));
    if(!selectedFlight){
      alert("No flight selected!");
      return;
    }
    if(!name || !phone || !payment){
      alert("Please fill all required fields and select a payment method!");
      return;
    }

    // Payment validation
    if(payment === "card"){
      const cardNumber = document.getElementById("cardNumber").value.trim();
      const expiry = document.getElementById("expiry").value.trim();
      const cvv = document.getElementById("cvv").value.trim();
      if(!cardNumber || !expiry || !cvv){
        alert("Please fill all card details!");
        return;
      }
    } else if(payment === "upi"){
      const upiId = document.getElementById("upiId").value.trim();
      if(!upiId){
        alert("Please enter UPI ID!");
        return;
      }
    }

    const booking = {name, phone, tripType: tripTypeBooking, returnDate, payment, flight: selectedFlight};
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    window.location.href="confirmation.html";
  });
}

// This is the Confirmation Page Logic 
const confirmationDetails = document.getElementById("confirmationDetails");
if(confirmationDetails){
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  if(bookings.length){
    const lastBooking = bookings[bookings.length-1];
    confirmationDetails.innerHTML = `
      <p>Name: ${lastBooking.name}</p>
      <p>Phone: ${lastBooking.phone}</p>
      <p>Trip Type: ${lastBooking.tripType}</p>
      ${lastBooking.tripType==='two-way'?`<p>Return Date: ${lastBooking.returnDate}</p>`:""}
      <p>Flight: ${lastBooking.flight.flight} (${lastBooking.flight.airline})</p>
      <p>From: ${lastBooking.flight.source} → To: ${lastBooking.flight.destination}</p>
      <p>Date: ${lastBooking.flight.date}</p>
      <p>Departure: ${lastBooking.flight.departure} | Arrival: ${lastBooking.flight.arrival}</p>
      <p>Price: ${lastBooking.flight.price}</p>
      <p>Payment: ${lastBooking.payment}</p>
    `;
  } else confirmationDetails.innerHTML="<p>No booking found.</p>";
}

// This is My Bookings Page Logic 
const bookingsList = document.getElementById("bookingsList");
const clearBookings = document.getElementById("clearBookings");

if(bookingsList){
  const displayBookings = ()=>{
    bookingsList.innerHTML = "";
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    if(!bookings.length){
      bookingsList.innerHTML="<p>No bookings found.</p>";
      return;
    }
    bookings.forEach((b,i)=>{
      const div = document.createElement("div");
      div.classList.add("flight-card");
      div.innerHTML = `
        <h3>${b.flight.flight} - ${b.flight.airline}</h3>
        <p>From: ${b.flight.source} → To: ${b.flight.destination}</p>
        <p>Date: ${b.flight.date}</p>
        <p>Departure: ${b.flight.departure} | Arrival: ${b.flight.arrival}</p>
        <p>Trip Type: ${b.tripType}</p>
        ${b.tripType==='two-way'?`<p>Return Date: ${b.returnDate}</p>`:""}
        <p>Name: ${b.name}</p>
        <p>Phone: ${b.phone}</p>
        <p>Payment: ${b.payment}</p>
        <button class="deleteBtn">Delete</button>
      `;
      div.querySelector(".deleteBtn").addEventListener("click", ()=>{
        bookings.splice(i,1);
        localStorage.setItem("bookings", JSON.stringify(bookings));
        displayBookings();
      });
      bookingsList.appendChild(div);
    });
  };
  displayBookings();
}

if(clearBookings){
  clearBookings.addEventListener("click", ()=>{
    localStorage.removeItem("bookings");
    bookingsList.innerHTML="<p>No bookings found.</p>";
  });
}
