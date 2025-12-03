function formatEventDate(start, end) {
  const startDate = new Date(start);

  const startFormatted = startDate.toLocaleString("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });
  const dayYear = startDate.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return `${dayYear}, ${startFormatted}`;
}

let cardCount = 0;

function createCard(event) {
  let title = event.event.title;
  let eventInstance = event.event.event_instances[0].event_instance;
  let description = event.event.description_text;
  let experience = event.event.experience;
  let location_name = event.event.location_name;
  let location_room = event.event.room_number;
  let location;
  if (location_room) {
    location = location_name + ", " + location_room;
  } else {
    location = location_name;
  }
  let eventPhoto = event.event.photo_url;
  let eventUrl = event.event.localist_url;
  let venueUrl = event.event.venue_url;
  let eventType = "";
  let hasRegister = event.event.ticket_url;

  if (
    event.event.filters &&
    event.event.filters.event_types &&
    event.event.filters.event_types.length > 0
  ) {
    eventType = event.event.filters.event_types[0].name;
  }

  const column = document.createElement("div");
  column.classList.add("col-md-6", "col-lg-3", "col-sm-12", "col-12", "mb-4");

  const card = document.createElement("div");
  card.classList.add("card", "mb-3", "h-100");

  const eventUrlElement = document.createElement("a");
  eventUrlElement.href = eventUrl;
  eventUrlElement.target = "_blank";
  eventUrlElement.setAttribute("aria-label", title);

  const cardBody = document.createElement("div");
  cardBody.classList.add("card-body", "d-flex", "flex-column", "p-0");

  const cardImgWrapper = document.createElement("div");
  cardImgWrapper.classList.add("card-img-wrapper");

  const cardImg = document.createElement("img");
  cardImg.classList.add("img-responsive", "card-img-top");
  cardImg.src = eventPhoto;
  cardImg.alt = title;

  const eventTitleUrl = document.createElement("a");
  eventTitleUrl.href = eventUrl;
  eventTitleUrl.target = "_blank";

  const cardTitle = document.createElement("h3");
  cardTitle.classList.add(
    "card-title",
    "pt-3",
    "px-4",
    "fs-5",
    "newsroom-article-title"
  );
  cardTitle.textContent = title;

  const formattedDate = formatEventDate(eventInstance.start, eventInstance.end);
  const cardDate = document.createElement("p");
  cardDate.classList.add("px-4", "localist-event-date", "pb-2");
  cardDate.textContent = formattedDate;

  const eventTypeElements = document.createElement("div");
  eventTypeElements.classList.add("event-types");

  const eventTypeElement = document.createElement("span");
  eventTypeElement.classList.add("event-type");
  eventTypeElement.textContent = eventType;

  const cardOverlay = document.createElement("div");
  cardOverlay.classList.add("event-card-overlay");

  const shareWrapper = document.createElement("div");
  shareWrapper.classList.add("share-wrapper");
  const registerBtnContainer = document.createElement("div");
  registerBtnContainer.classList.add("d-flex");
  const registerBtn = document.createElement("a");
  registerBtn.classList.add("register-btn");
  registerBtn.textContent = "Register";
  registerBtn.href = hasRegister;
  const arrowIcon = document.createElement("i");
  arrowIcon.classList.add("fa-solid", "fa-arrow-right", "ps-2");
  const shareBtnContainer = document.createElement("div");
  shareBtnContainer.classList.add("share-btn-container");
  const shareIcon = document.createElement("i");
  shareIcon.classList.add("fa-solid", "fa-share-nodes", "pe-2");
  shareIcon.setAttribute("id", "social-share-btn", "aria-hidden", "true");

  let venueUrlElement = "";
  const iconElement = document.createElement("i");
  if (experience == "inperson") {
    venueUrlElement = document.createElement("a");
    venueUrlElement.classList.add(
      "px-4",
      "localist-event-address",
      "mt-auto",
      "pb-3"
    );
    if (venueUrl || venueUrl != null) {
      venueUrlElement.href = venueUrl;
    } else {
      venueUrlElement.href = eventUrl;
    }
    venueUrlElement.textContent = location;
    venueUrlElement.target = "_blank";

    if (location) {
      iconElement.classList.add("fas", "fa-map-marker-alt", "pe-2");
      iconElement.setAttribute("aria-hidden", "true");
      venueUrlElement.insertBefore(iconElement, venueUrlElement.firstChild);
    }
  } else {
    venueUrlElement = document.createElement("span");
    venueUrlElement.classList.add(
      "px-4",
      "localist-event-address",
      "mt-auto",
      "pb-3"
    );
    venueUrlElement.textContent = "Virtual Event";
    iconElement.classList.add("fas", "fa-tv", "pe-2");
    iconElement.setAttribute("aria-hidden", "true");
    venueUrlElement.insertBefore(iconElement, venueUrlElement.firstChild);
  }

  const fbIcon = document.createElement("i");
  fbIcon.classList.add("fa-brands", "fa-facebook-f");
  const twIcon = document.createElement("i");
  twIcon.classList.add("fa-brands", "fa-twitter");
  const inIcon = document.createElement("i");
  inIcon.classList.add("fa-brands", "fa-linkedin");

  fbIcon.addEventListener("click", shareOnFacebook);
  twIcon.addEventListener("click", shareOnTwitter);
  inIcon.addEventListener("click", shareOnLinkedIn);

  // function shareOnFacebook() {
  //     const url = encodeURIComponent(window.location.href);
  //     const facebookUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + eventUrl;
  //     window.open(facebookUrl, '_blank', 'width=600,height=400');
  // }

  // function shareOnTwitter() {
  //     const url = encodeURIComponent(window.location.href);
  //     const twitterUrl = `https://twitter.com/intent/tweet?url=` + eventUrl;
  //     window.open(twitterUrl, '_blank', 'width=600,height=400');
  // }

  // function shareOnLinkedIn() {
  //     const url = encodeURIComponent(window.location.href);
  //     const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=` + eventUrl;
  //     window.open(linkedinUrl, '_blank', 'width=600,height=400');
  // }

  const socialShareBtns = document.createElement("div");
  socialShareBtns.classList.add("social-share-btns");
  socialShareBtns.appendChild(fbIcon);
  socialShareBtns.appendChild(twIcon);
  socialShareBtns.appendChild(inIcon);

  card.appendChild(cardImgWrapper);
  cardImgWrapper.appendChild(eventUrlElement);
  eventUrlElement.appendChild(cardOverlay);
  eventUrlElement.appendChild(shareWrapper);

  if (hasRegister) {
    shareWrapper.appendChild(registerBtnContainer);
    registerBtnContainer.appendChild(registerBtn);
    registerBtnContainer.appendChild(arrowIcon);
  }
  shareWrapper.appendChild(shareBtnContainer);

  cardImgWrapper.appendChild(cardImg);
  cardImgWrapper.appendChild(eventTypeElements);
  eventTypeElements.appendChild(eventTypeElement);

  cardBody.appendChild(eventTitleUrl);
  eventTitleUrl.appendChild(cardTitle);

  cardBody.appendChild(cardDate);
  cardBody.appendChild(venueUrlElement);
  cardBody.appendChild(eventTypeElements);
  card.appendChild(cardBody);

  function shareOnFacebook() {
    const facebookUrl =
      "https://www.facebook.com/sharer/sharer.php?u=" +
      encodeURIComponent(eventUrl);
    window.open(facebookUrl, "_blank", "width=600,height=400");
  }
  function shareOnTwitter() {
    const twitterUrl =
      "https://twitter.com/intent/tweet?url=" + encodeURIComponent(eventUrl);
    window.open(twitterUrl, "_blank", "width=600,height=400");
  }
  function shareOnLinkedIn() {
    const linkedinUrl =
      "https://www.linkedin.com/sharing/share-offsite/?url=" +
      encodeURIComponent(eventUrl);
    window.open(linkedinUrl, "_blank", "width=600,height=400");
  }

  shareIcon.addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default behavior of the anchor element
    socialShareBtns.classList.toggle("show"); // Toggle visibility of social media icons
  });

  card.appendChild(socialShareBtns);
  shareBtnContainer.appendChild(shareIcon);
  column.appendChild(card);

  return column;
}

function loadMoreCards(data, eventsRowId, eventsContainerId) {
  const eventsRow = document.getElementById(eventsRowId);
  const eventsContainer = document.getElementById(eventsContainerId);
  const remainingEvents = data.events.slice(cardCount);

  const cardsToAdd = Math.min(remainingEvents.length, 12);

  for (let i = 0; i < cardsToAdd; i++) {
    const event = remainingEvents[i];
    const newCard = createCard(event);
    eventsRow.appendChild(newCard);
    cardCount++;
  }

  const loadMoreBtn = document.getElementById("load_more_btn");
  if (cardCount >= data.events.length) {
    loadMoreBtn.textContent = "Show less events";
  } else {
    loadMoreBtn.textContent = "Show all events";
  }
}

function toggleLoadMore(data, eventsRowId, eventsContainerId) {
  const loadMoreBtn = document.getElementById("load_more_btn");
  const eventsRow = document.getElementById(eventsRowId);
  const eventsContainer = document.getElementById(eventsContainerId);
  eventsContainer.classList.add("row");

  if (loadMoreBtn.textContent === "Show all events") {
    loadMoreCards(data, eventsRowId, eventsContainerId);
    loadMoreBtn.textContent = "Show less events"; // Change button text to "Show less"
  } else {
    // Hide extra cards
    const extraCards = eventsRow.querySelectorAll(
      ".col-md-6.col-lg-3.col-sm-12.col-12.mb-4:nth-child(n + 13)"
    );
    extraCards.forEach((card) => {
      card.remove(); // Remove the card directly
    });
    cardCount = eventsRow.children.length;
    loadMoreBtn.textContent = "Show all events";
  }
}

function getLocalistEvents(apiUrl, eventsRowId, eventsContainerId) {
  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Network response was not ok, status: ${response.status}`
        );
      }
      return response.json();
    })
    .then((data) => {
      const eventsRow = document.getElementById(eventsRowId);
      const eventsContainer = document.getElementById(eventsContainerId);
      eventsContainer.classList.add("row");

      for (let i = 0; i < Math.min(12, data.events.length); i++) {
        const event = data.events[i];
        const newCard = createCard(event);
        eventsRow.appendChild(newCard);
        cardCount++;
      }

      if (data.events.length === 0) {
        const noEventsMessage = document.createElement("p");
        noEventsMessage.textContent = "Check back for upcoming event listings.";
        noEventsMessage.classList.add(
          "no-events-message",
          "text-center",
          "mt-4"
        );
        eventsContainer.appendChild(noEventsMessage);
        return;
      }

      if (data.events.length > 12) {
        const loadMoreBtn = document.createElement("button");
        loadMoreBtn.id = "load_more_btn";
        loadMoreBtn.textContent = "Show all events";
        loadMoreBtn.classList.add("btn-solid-blue", "mt-3", "mx-auto");
        loadMoreBtn.addEventListener("click", () =>
          toggleLoadMore(data, eventsRowId, eventsContainerId)
        );
        eventsContainer.appendChild(loadMoreBtn);
      }
    })
    .catch((error) => {
      console.error("Error fetching or processing events:", error);
      ("Sorry, we couldn't process your request.");
    });
}

function getLocalistEventsMain(apiUrl, eventsRowId, eventsContainerId) {
  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Network response was not ok, status: ${response.status}`
        );
      }
      return response.json();
    })
    .then((data) => {
      const eventsRow = document.getElementById(eventsRowId);
      const eventsContainer = document.getElementById(eventsContainerId);
      eventsContainer.classList.add("row");

      if (data.events.length === 0) {
        const noEventsMessage = document.createElement("p");
        noEventsMessage.textContent = "Check back for upcoming event listings.";
        noEventsMessage.classList.add(
          "no-events-message",
          "text-center",
          "mt-4"
        );
        eventsContainer.appendChild(noEventsMessage);
        return;
      }

      for (let i = 0; i < Math.min(4, data.events.length); i++) {
        const event = data.events[i];
        const newCard = createCard(event);
        eventsRow.appendChild(newCard);
        cardCount++;
      }
    })
    .catch((error) => {
      console.error("Error fetching or processing events:", error);
      ("Sorry, we couldn't process your request.");
    });
}

function getLocalistEventsStudents(apiUrl, eventsRowId, eventsContainerId) {
  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Network response was not ok, status: ${response.status}`
        );
      }
      return response.json();
    })
    .then((data) => {
      const eventsRow = document.getElementById(eventsRowId);
      const eventsContainer = document.getElementById(eventsContainerId);
      eventsContainer.classList.add("row");

      const studentEvents = data.events.filter((event) => {
        return (
          event.event.filters && // Check if filters exist
          event.event.filters.event_audience && // Check if event_audience exists
          event.event.filters.event_audience.some((filter) => {
            return filter.name === "Students"; // Filter for "Students" audience
          })
        );
      });

      if (studentEvents.length === 0) {
        const noEventsMessage = document.createElement("p");
        noEventsMessage.textContent = "Check back for upcoming event listings.";
        noEventsMessage.classList.add(
          "no-events-message",
          "text-center",
          "mt-4"
        );
        eventsContainer.appendChild(noEventsMessage);
        return;
      }

      for (let i = 0; i < Math.min(4, studentEvents.length); i++) {
        const event = studentEvents[i];
        const newCard = createCard(event);
        eventsRow.appendChild(newCard);
        cardCount++;
      }
    })
    .catch((error) => {
      console.error("Error fetching or processing events:", error);
      ("Sorry, we couldn't process your request.");
    });
}

const today = new Date();
const sixMonthsLater = new Date(today);
sixMonthsLater.setMonth(sixMonthsLater.getMonth() + 6);

const formattedToday = today.toISOString().split("T")[0];
const formattedSixMonthsLater = sixMonthsLater.toISOString().split("T")[0];

const eventsRowIdPage1 = "localist_events";
const eventsContainerIdPage1 = "localist_events_container";
const eventsRowIdPage2 = "localist_events_main";
const eventsContainerIdPage2 = "localist_events_container_main";

const eventsRowIdPage3 = "localist_events_cs";
const eventsContainerIdPage3 = "localist_events_container_cs";

const eventsRowIdPageNewsroom = "localist_events_newsroom";
const eventsContainerIdPageNewsroom = "localist_events_container_newsroom";

// Localist API link
let apiUrl = "https://events.rochester.edu/api/2.2/events/?keyword[]=son";

apiUrl += `&start=${formattedToday}&end=${formattedSixMonthsLater}&pp=100`;
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("localist_events_container_main")) {
    getLocalistEvents(apiUrl, eventsRowIdPage2, eventsContainerIdPage2);
  }
  if (document.getElementById("localist_events_container")) {
    getLocalistEventsMain(apiUrl, eventsRowIdPage1, eventsContainerIdPage1);
  }
  if (document.getElementById("localist_events_container_cs")) {
    getLocalistEventsStudents(apiUrl, eventsRowIdPage3, eventsContainerIdPage3);
  }
  if (document.getElementById("localist_events_container_newsroom")) {
    getLocalistEventsMain(
      apiUrl,
      eventsRowIdPageNewsroom,
      eventsContainerIdPageNewsroom
    );
  }
});
