# CPSC481_T03-3_VerticalPrototype

## Names
- Charls Coronel, charls.coronel@ucalgary.ca  
- Linus Yang, linus.yang@ucalgary.ca 
- Keerthana Krishnan, keerthana.krishnan@ucalgary.ca 
- Yuinikoru Futamata, yuinikoru.futamata@ucalgary.ca 
- Alvish Prasla, alvish.prasla@ucalgary.ca

## Functions
For the purposes of this prototype, all pages are able to be viewed. However there are certain functions on these pages or items which are not implmented. These include:
- The foods page only has "Tunreef Foods" as a valid option to click
- See more photos on the foods page is not clickable.
- Any item that's added through the vendor pages can be seen and interacted with by a regular user.
- The settings page submenus are not interactable outside of "Employee Logout" which is seen when logged in as a staff or vendor.
- Certain employee actions such as searching or upcoming events are not interactable
- Some filters are missing examples across the website


## Run

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000.


## Walkthrough
An ideal walkthrough is as follows:
- Click a live event from the home page and go to the map
- Get the directions for the event you clicked or interact with an icon for those directions
  - Here the map can be zoomed in and out, with multiple events and stalls able to be seen here
- Go to the foods page and explore with the different food sections
- Go to the search bar and then click the filters to see a list of foods that match them
- Search or click "Fries" and go to "Tunreef Foods"
- Click "Checkout Menu"
- Scroll down and click get directions
- Go to the events page and search for an event you want to add
- Click on an event you want and "View in Schedule"
- It will take you to the schedule page where you can see the event and other events listed.
- You are free to click the + to add an event on the same timeframe to have simultaneous events at the time
- You can also click the days on the upper row to get the daily schedule
  - See schedule prototype below for more details on it's functionality
- Return to home and click Employee Login
- See below vendor management prototype and employee management prototype for instructions
- Anything you create should be interactable upon logout of the employee and returning to the regular user screen.

## Schedule prototype

- The ten prototype dates (July 10–19, not official festival dates) are split into July 10–14 and July 15–19. Use the title's arrows to switch between these two five-day pages.
- Select any displayed day to see its itinerary. Use the back arrow to return to that day's five-day page.
- Select a coloured event for its details, **Get Directions**, or **Delete event**.
- Select **+** in an hour to browse showings available then, or **Add Event** to browse the whole day. Events keep their advertised times; selecting a slot does not move a show.
- Preview an event, then choose **Add to Schedule**. If times overlap, choose **Replace**, **Keep both**, or close the dialog to cancel. Overlapping events have separate clickable columns.
- Search events or select **Kid-friendly only** in either catalogue. The Great FUNtier is open 9am–5pm and offers one-hour scheduling choices.
- Example itineraries replace the original decorative boxes. New visitors start with Magic Show, Motorcycle Performance, and Concert on July 15. Delete these to repeat John's walkthrough from scratch, add Dog Bowl to test the conflict, or add Dino Stomp Showdown at noon and The Great FUNtier at 2pm for Marsha's walkthrough.

Schedules persist in this browser's local storage, including an intentionally empty itinerary. Existing saved selections are preserved rather than overwritten with samples. Times and recurring showings are prototype data, not a live Stampede programme. Day labels follow the supplied prototype and no calendar year is assumed.


## Employee management prototype

- To access the employee management pages, click on the **employee login** button at the top right of the homepage.
- Enter the following credentials:
  - **Username:** `Bill.Doors`
  - **Password:** `123D00rs`
- Click **Login**.
- There are four navigation buttons for employees: **Home**, **Events**, **Vendors**, and **Tickets**.
  - **To add a new event:**
    - Click on the **Events** tab.
    - Click on the red **Add Event** button.
    - Fill in all the required fields, scroll down, and click **Confirm**.
  - **To edit an existing event:**
    - Click on the **Events** tab.
    - Click on one of the listed events.
    - Click on the red **Edit Event** button in the popup.
    - Change the desired information in the fields, scroll down, and click **Save Changes**.
  - **To edit a vendor's stall:**
    - Click on the **Vendors** tab.
    - Click on one of the listed vendors.
    - Change the desired information in the fields and click **Save Changes**.
- **To logout:**
  - Click on the **Home** tab.
  - Click on the settings icon.
  - Click the red **Logout** button.

## Vendor management prototype

- For a vendor to be able to edit their stall, they must login through the employee login.
- Click on the **employee login** button at the top right of the homepage.
- Enter the following credentials:
  - **Username:** `Carl.Gary`
  - **Password:** `Gary321`
- Click **Login**.
- There are two navigation buttons for vendors: **Home** and **Edit stall.**
  - **To edit a vendor's stall:**
    - Click on the **Edit stall** tab.
    - The large photo slot is the **Logo**; the three smaller slots are **Featured Food Highlights**.
    - Click **Edit** beside a menu item to change its photo, name, price, or tags. The item appears prefilled; click **Save Changes** and then **Save** on the stall page to keep the update.
    - Click **Add Item** to add another menu item, then click **Save** on the stall page to keep the change.
    - When clicking on save, the vendor is taken back to the vendor home, with the changes now visible.
    - Saved additional stall photos, description, and menu items appear when visitors select **Big T's Barbecue** from **Food → Barbecue**.
    - The first saved photo is used as the Food listing logo and appears in the map popup.
    - The Big T's Barbecue map pin uses the saved vendor description.
- **To logout:**
  - Click the **Home** tab.
  - Click on the settings icon.
  - Click the red **Logout** button.
