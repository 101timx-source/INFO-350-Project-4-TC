// starts off the javascript code when the DOM is fully loaded and identifies the form element in the HTML document.
// It adds an event listener to the form submission, preventing the default behavior and validating that all fields are filled out.
// If any field is empty, it alerts the user to fill out all fields.
// If all fields are filled, it displays the user's information on the dashboard and resets the form.
    document.addEventListener("DOMContentLoaded", function () {

// Activity list array to store user actions.
    let activityList = [
    {

// Example activity list items.
    date: "October 6, 2026",

    action: "Updated profile"
    },

    {
    date: "October 7, 2026",

    action: "Logged into dashboard"
    },

    {
        date: "October 8, 2026",
        action: "Changed password"
    },

    {
        date: "October 9, 2026",
        action: "Logged out"
    }

    ];

// Displays the activity list on the page.
    function displayActivities() {

// Sorts the activity list by date before displaying.
    const ActivityList = document.getElementById("activityList");

// Checks if the activityList element exists before proceeding.
    if (!ActivityList) return;

// Clears the existing list items before adding new ones.
    ActivityList.innerHTML = "";

// Iterates through the activity list and creates list items for each activity.
    activityList.forEach(function(activity) {

// Creates a new list item element for each activity.
    const listItem = document.createElement("li");

// Sets the text content of the list item to include the date and action of the activity.
    listItem.textContent = activity.date + " - " + activity.action;

// Appends the list item to the activity list in the HTML document.
    ActivityList.appendChild(listItem);
    });
    }

// Variable to track the sorting order of activities.
let newestFirst = true;

// Sorts the activity list based on the current sorting order and updates the display.
function sortActivities() {

// Sorts the activity list based on the current sorting order (newest first or oldest first).
    if (newestFirst) {

// Sort from newest activity to oldest activity
        activityList.sort(function(a, b) {

// Compares the dates of two activities and sorts them in descending order (newest first).
            return new Date(b.date) - new Date(a.date);
        });

    } else {

// Sort from oldest activity to newest activity

    activityList.sort(function(a, b) {

// Compares the dates of two activities and sorts them in ascending order (oldest first).
    return new Date(a.date) - new Date(b.date);

        });
    }

    displayActivities();

// Switch the sorting order for the next button click
    newestFirst = !newestFirst;
}

// Converts the activity list into a JSON string.

    function saveActivitiesAsJSON() {
        
// Converts the activity list array into a JSON string.
    const activityJSON = JSON.stringify(activityList);

// Logs the JSON string to the console for debugging purposes.
    console.log("Activity List JSON:", activityJSON);

// Returns the JSON string representation of the activity list.
    return activityJSON;
    }


// Converts the JSON string back into an array of objects.
    function loadActivitiesFromJSON(activityJSON) {

// Parses the JSON string and assigns it back to the activityList variable.
    activityList = JSON.parse(activityJSON);

// Displays the loaded activities on the page.
    displayActivities();
    }

// Saves the activity list as JSON and then loads it back to demonstrate the functionality.
   const savedJSON = saveActivitiesAsJSON();
   loadActivitiesFromJSON(savedJSON);

// Creates a closure to store the user's profile information.
    function userProfile() {

    let userName = "";

    let userEmail = "";

    let userColor = "";

// The returned function allows updating the user profile information.
    return function(newName, newEmail, newColor) {

    if (newName) {
    userName = newName;
    }

    if (newEmail) {
    userEmail = newEmail;
    }

    if (newColor) {
    userColor = newColor;
    }

// Returns the current user profile information.
    return {
    name: userName,
    email: userEmail,
    color: userColor
    };
    };
    }


// Creates the profile manager using the closure.
const updateUserProfile = userProfile();


// Displays the activity log when the page loads.
displayActivities();

// Adds an event listener to the sort button to toggle the sorting order of the activity log.
const sortButton = document.getElementById("sortActivitiesButton");

// Checks if the sort button exists before adding the event listener.
if (sortButton) {

// Adds an event listener to the sort button to toggle the sorting order of the activity log.
sortButton.addEventListener("click", function () {

// Calls the sortActivities function to sort and display the activities based on the current sorting order.
sortActivities();

// Updates the button text based on the current sorting order.
if (newestFirst) {

// Updates the button text to indicate that clicking it will sort by last activity.
sortButton.textContent = "Sort by Last Activity";

// Updates the button text to indicate that clicking it will sort by first activity.
} else {

// Updates the button text to indicate that clicking it will sort by first activity.
sortButton.textContent = "Sort by First Activity";

}

});

}

// Finds the form.
    const form = document.getElementById("userForm");

    if (form) {

// Adds an event listener to the form submission.
    form.addEventListener("submit", async function (e) {

// Prevents the default form submission behavior.
    e.preventDefault();

// Retrieves the values from the form inputs.
    const textInputs = form.querySelectorAll("input[type='text']");

    const name = textInputs[0] ? textInputs[0].value.trim() : "";

    const emailInput = form.querySelector("input[type='email']");

    const email = emailInput ? emailInput.value.trim() : "";

    const colorInput = form.querySelector("input[type='color']") || textInputs[1];

    const favcolor = colorInput ? colorInput.value.trim() : "";


// Validates that all fields are filled out.
    if (name === "" || email === "" || favcolor === "") {

    alert("Please fill out all fields before submitting.");

    return;
    }


// Uses the closure to update the user's profile.
    const profile = updateUserProfile(name, email, favcolor);


// Displays the user's information on the dashboard.
    document.getElementById("displayName").textContent = profile.name;

    document.getElementById("displayEmail").textContent = profile.email;

    document.getElementById("displayColor").textContent = profile.color;

// Sends the user's information to the server using a POST request.
// The try-catch block handles any errors that may occur during the fetch operation
    try {

// Sends the user's information to the server using a POST request.
    const postResponse = await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, color: favcolor })
      });

// Checks if the POST request was successful. If not, it throws an error.
    if (!postResponse.ok) {

// If the POST request fails, it throws an error to be caught in the catch block.
    throw new Error("Failed to save item to server.");
      }

// Calls the getUsers function to refresh the displayed users from the server.
    if (document.getElementById("user-display").innerHTML !== "") {
    getUsers();
      }
// Alerts the user that their dashboard has been updated.
    } catch (err) {

// Logs the error to the console and alerts the user that the update failed.
      console.error("POST error:", err);
      alert("Updated locally, but failed to save to server.");
    }

// Alerts the user that their dashboard has been updated and resets the form.
    alert("Thank you! Your Personal Dashboard has been updated. And Merry Christmas!");

    form.reset();
    });
    }
});

// Fetches users from the server and displays them on the dashboard.
    async function getUsers() {

// Retrieves the message and display elements from the HTML document.
    const message = document.getElementById("apiMessage");

// Retrieves the user display element from the HTML document.
    const display = document.getElementById("user-display");

// Checks if the message and display elements exist before proceeding.
    if (!message || !display) return;
    display.innerHTML = "";
    message.textContent = "Loading users from server...";

    try {

// Fetches the list of users from the server using a GET request.
    const response = await fetch("/api/items");

// Checks if the GET request was successful. If not, it throws an error.
    if (!response.ok) {
      throw new Error("Unable to retrieve data from Express server.");
    }

// Parses the JSON response from the server and retrieves the list of users.
    const data = await response.json();
    const users = data.items;

// Checks if any users were retrieved from the server. If not, it displays a "No results found" message.
    if (users.length === 0) {
      message.textContent = "No results found.";
      return;
    }

// Updates the message element to display the greeting and the number of users loaded from the server.
    message.textContent = `${data.greeting} (${users.length} users loaded)`;


// Iterates through the list of users and creates user cards for each user.
    users.forEach(function(user) {
        
// Creates a new div element for the user card and sets its class name.
      const userCard = document.createElement("div");
      userCard.className = "user-card";

// Shows a simplified user card for users added via the form, displaying only the name, email, and favorite color.
// Since the user does not input address, phone, or company information, these fields are omitted from the card.
// it creates a more simplified user card.
      if (user.isFormUser) {
        userCard.innerHTML = `
          <h3>${user.name}</h3>
          <p>Email: ${user.email}</p>
          <p>Favorite Color: ${user.color}</p>
        `;
        display.appendChild(userCard);
        return;
      }

// Shows a detailed user card for users fetched from the API, displaying all available information.
      userCard.innerHTML = `
        <h3>${user.name}</h3>
        <p>Email: ${user.email}</p>
        <p>City: ${user.address.city}</p>
        <button class="detailsButton">See Details</button>
        <div class="user-details" style="display: none;">
          <p>ID: ${user.id}</p>
          <p>Username: ${user.username}</p>
          <p>Phone: ${user.phone}</p>
          <p>Address: ${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}</p>
          <p>Company: ${user.company.name}</p>
          <p>Website: ${user.website}</p>
          <p>Catch Phrase: ${user.company.catchPhrase}</p>
          <p>Business: ${user.company.bs}</p>
        </div>
      `;

// Adds an event listener to the "See Details" button to toggle the display of additional user details.
      const detailsButton = userCard.querySelector(".detailsButton");

// Retrieves the user details section within the user card.
      const details = userCard.querySelector(".user-details");

// Adds an event listener to the "See Details" button to toggle the display of additional user details.
      detailsButton.addEventListener("click", function() {

// Toggles the display of the user details section and updates the button text accordingly.
        if (details.style.display === "none") {
          details.style.display = "block";
          detailsButton.textContent = "Hide Details";
          userCard.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
          details.style.display = "none";
          detailsButton.textContent = "See Details";
        }
      });

      display.appendChild(userCard);
    });


    } catch (error) {

// Logs any errors that occur during the fetch operation to the console for debugging purposes.
    console.error("Error fetching users:", error);

// Updates the message element to inform the user that there was an issue fetching the user data.
    message.textContent = "Sorry there is an issue fetching the user data.";

    }
}

// Adds an event listener to the "View All Users" button to toggle the display of users fetched from the API.
    document.addEventListener("DOMContentLoaded", function () {

    const viewAllButton = document.getElementById("viewAllUsers");

    const userDisplay = document.getElementById("user-display");


// Variable to track whether users are currently visible on the dashboard.
    let usersVisible = false;


// Adds a click event listener to the "View All Users" button to toggle the display of users fetched from the API.
    viewAllButton.addEventListener("click", function () {

// Checks if users are currently visible on the dashboard.
    if (usersVisible) {

// Hides the users by clearing the user display and updating the button text.
    userDisplay.innerHTML = "";

    viewAllButton.textContent = "View All Users";

    usersVisible = false;

// Scrolls to the top of the page when users are hidden.
    window.scrollTo({ top: 0, behavior: "smooth" });

// If users are not currently visible, it fetches and displays the users from the API.
    } else {

// Fetches and displays the users from the API when the button is clicked.
    getUsers();

// Scrolls to the user display section after users are loaded.
    userDisplay.scrollIntoView({ behavior: "smooth" });

// the button text is updated to indicate that clicking it again will hide the users.
    viewAllButton.textContent = "Hide All Users";

// Updates the usersVisible variable to indicate that users are now visible on the dashboard.
    usersVisible = true;
        }
    });
});