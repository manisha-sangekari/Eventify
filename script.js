console.log("JavaScript is connected!");

const events = [
    {
        id: 1,
        name: 'Sunburn Music Festival',
        category: 'Music',
        date: 'January 15, 2027',
        location: 'Hyderabad',
        price: 999,
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063"
    },

    {
        id: 2,
        name: "Tech Innovation Summit",
        category: "Technology",
        date: "January 20, 2027",
        location: "Bangalore",
        price: 499,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87"
    },

    {
        id: 3,
        name: "Champions Sports Meet",
        category: "Sports",
        date: "February 5, 2027",
        location: "Mumbai",
        price: 299,
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211"
    },

    {
        id: 4,
        name: "Creative Design Workshop",
        category: "Workshops",
        date: "February 12, 2027",
        location: "Hyderabad",
        price: 199,
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
    },

    {
        id: 5,
        name: "Live Rock Concert",
        category: "Music",
        date: "February 18, 2027",
        location: "Chennai",
        price: 799,
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea"
    },

    {
        id: 6,
        name: "Developer Conference",
        category: "Technology",
        date: "March 2, 2027",
        location: "Hyderabad",
        price: 599,
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
    },

    {
        id: 7,
        name: "Football Championship",
        category: "Sports",
        date: "March 10, 2027",
        location: "Delhi",
        price: 399,
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20"
    },

    {
        id: 8,
        name: "Photography Workshop",
        category: "Workshops",
        date: "March 15, 2027",
        location: "Hyderabad",
        price: 249,
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d"
    },

    {
        id: 9,
        name: 'Coldplay Live Concert',
        category: 'Music',
        date: 'March 22, 2027',
        location: 'Mumbai',
        price: 1499,
        image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3"
    }
]

const eventsContainer=document.getElementById('events-container');

const searchInput=document.getElementById('search-input');
const searchButton=document.getElementById('search-btn');

const categoryButtons=document.querySelectorAll('.category-btn');

function renderEvents(eventList) {
    eventsContainer.innerHTML=eventList.map(event=>{
        return `<div class="event-card">
            <img src="${event.image}" alt="${event.name}" class="event-image">

            <div class="event-info">
                <span class="event-category">
                    ${event.category}
                </span>

                <h3>${event.name}</h3>

                <p class="event-date">
                    ${event.date}
                </p>

                <p class="event-location">
                    ${event.location}
                </p>

                <div class="event-bottom">
                    <span class="event-price">
                        ₹${event.price}
                    </span>

                    <button class="view-details" data-id="${event.id}">
                        View Details
                    </button>
                </div>
            </div>
        </div>`;
    }).join("");
}

renderEvents(events);

// Search Functionality

// function searchEvents() {
//     const searchValue=searchInput.value.toLowerCase().trim();

//     const filteredEvents=events.filter(event => {
//         return (
//             event.name.toLowerCase().includes(searchValue) ||
//             event.location.toLowerCase().includes(searchValue)
//         );
//     });

//     renderEvents(filteredEvents);
// }

// searchButton.addEventListener('click', searchEvents);

// searchInput.addEventListener('keydown', function(event) {
//     if(event.key==='Enter') {
//         searchEvents();
//     }
// });

// // Category filtering

// categoryButtons.forEach(button => {
//     button.addEventListener('click', function() {
//         const selectedCategory=button.dataset.category;

//         const categoryfilteredEvents=selectedCategory==='All'
//               ?  events : 
//                 events.filter(event=>event.category==selectedCategory);

//         renderEvents(categoryfilteredEvents);

//         categoryButtons.forEach(btn => {
//             btn.classList.remove('active');
//         });

//         button.classList.add('active');

//     });
// });


let currentCategory='All';

function applyFilters() {
    const searchValue=searchInput.value.toLowerCase().trim();

    const filteredEvents=events.filter(event=> {
        const matchesSearch=
                event.name.toLowerCase().includes(searchValue) ||
                event.location.toLowerCase().includes(searchValue);

        const matchesCategory=
                currentCategory==='All' ||
                event.category===currentCategory;

        return matchesSearch && matchesCategory;
    });

    renderEvents(filteredEvents);
}

// SEARCH BUTTON

searchButton.addEventListener('click', applyFilters);

searchInput.addEventListener('keydown', function(event) {
    if(event.key==='Enter') {
        applyFilters();
    }
});

// CATEORY BUTTON

categoryButtons.forEach(button=> {
    button.addEventListener('click', function() {
        currentCategory=button.dataset.category;

        categoryButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        applyFilters();
    });
});


/* MODAL ELEMENTS */

const eventModal=document.getElementById('event-modal');

const closeModal=document.getElementById('close-modal');

const modalImage=document.getElementById('modal-image');
const modalCategory=document.getElementById('modal-category');
const modalName=document.getElementById('modal-name');
const modalData=document.getElementById('modal-data');
const modalLocation=document.getElementById('modal-location');
const modalPrice=document.getElementById('modal-price');

/* OPEN MODAL FUNCTIONALITY */

function openModal(eventId) {
    const selectedEvents=events.find(event=>event.id===Number(eventId));

    if(!selectedEvents) return;

    modalImage.src=selectedEvents.image;
    modalImage.alt=selectedEvents.name;

    modalCategory.textContent=selectedEvents.category;
    modalName.textContent=selectedEvents.name;
    modalData.textContent=selectedEvents.data;
    modalLocation.textContent=selectedEvents.location;
    modalPrice.textContent='₹' + selectedEvents.price;

    eventModal.classList.add('active');
}

eventsContainer.addEventListener('click', function(event) {
    if(event.target.classList.contains('view-details')) {
        const eventId=event.target.dataset.id;

        openModal(eventId);
    }
});

/* CLOSE THE MODAL */

closeModal.addEventListener('click', function() {
    eventModal.classList.remove('active');
});

/* CLICK OUTSIDE MODAL */

eventModal.addEventListener('click', function(event) {
    if(event.target==eventModal) {
        eventModal.classList.remove('active');
    }
});

/* ESCAPE KEY */

document.addEventListener('keydown', function(event) {
    if(event.key==='Escape') {
        eventModal.classList.remove('active');
    }
});





