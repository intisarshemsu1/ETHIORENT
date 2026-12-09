# EthioRent – House Rental Management System

## 1. Introduction

EthioRent is a web-based House Rental Management System designed to make finding rental properties easier in Ethiopia. The website allows visitors to explore houses, apartments, and commercial properties, view property details, and submit rental requests.Property owners can add and display their available properties, while administrators can monitor property listings and rental request information through the Admin Dashboard.EthioRent uses an Ethiopian-inspired design with green, gold, and cream colors. It is developed as a front-end web development project using HTML5, CSS3, and JavaScript.

## 2. Project Objectives

The main objectives of EthioRent are:

- To make searching for rental properties easier.
- To provide clear information about properties and rental prices.
- To allow property owners to publish their available properties.
- To enable visitors to submit rental requests.
- To provide dashboards for property owners and administrators.
- To create a simple and responsive rental website.

## 3. Main Features

### 3.1 Home Page

The Home Page introduces the EthioRent website and provides access to its main sections.

It includes:
- Website introduction and welcome section.
- Property search section.
- Featured properties.
- Information about how the system works.
- Navigation menu.

### 3.2 Properties Page

The Properties Page displays available rental properties.

Users can:
- Browse houses, apartments, and commercial properties.
- Search properties by location.
- Filter properties by type.
- Filter properties by maximum monthly price.
- Open individual properties to view their details.

### 3.3 Property Details Page

The Property Details Page provides information about a selected property.

It includes:
- Property title and image.
- Property type.
- Location.
- Monthly rental price.
- Number of bedrooms and bathrooms.
- Property description.
- Send Rental Request button.

### 3.4 Rental Requests Page

The Rental Requests Page displays rental requests submitted by visitors.

It shows:
- Property name.
- Property location.
- Request status.

### 3.5 Owner Dashboard

The Owner Dashboard allows property owners to add new rental properties.

Property owners can enter:
- Property title.
- Property type.
- Location.
- Monthly rental price.
- Number of bedrooms.
- Number of bathrooms.
- Property description.

After submitting the form, the property information is saved in browser LocalStorage and displayed in the property listings.

### 3.6 Admin Dashboard

The Admin Dashboard provides an overview of property listings and rental requests.

It displays:
- Total number of properties.
- Total number of rental requests.
- Property names.
- Property types.
- Property locations.
- Monthly rental prices.
- Rental request information.

### 3.7 About Page

The About Page explains the purpose of EthioRent and introduces the three main actors of the system: tenants, property owners, and administrators.

### 3.8 Contact Page

The Contact Page provides a form where visitors can enter their name, email address, subject, and message.The form demonstrates how visitors can provide contact information. It does not send messages to a real email or server.

### 3.9 Account Page

The Account Page provides login and registration forms. Users can switch between the two forms.The current account page is a front-end demonstration and does not provide real user authentication.

## 4. Actors and Their Responsibilities

EthioRent has three main actors. Each actor has a different responsibility in the rental process.

### 4.1 Tenant (Property Seeker)

**Main responsibility:** Search for rental properties and submit rental requests.

Activities:
1. Opens the EthioRent website.
2. Visits the Properties Page.
3. Searches for properties by location, type, or price.
4. Views property details.
5. Submits a rental request.
6. Views submitted requests on the Rental Requests Page.

### 4.2 Property Owner

**Main responsibility:** Add and display available rental properties.

Activities:
1. Opens the Owner Dashboard.
2. Enters the property information.
3. Submits the property form.
4. The property information is saved in browser LocalStorage.
5. The new property appears in the property listings.

### 4.3 Administrator

**Main responsibility:** Monitor property listings and rental request information.

Activities:
1. Opens the Admin Dashboard.
2. Views the total number of properties.
3. Views the total number of rental requests.
4. Checks property names, types, locations, and prices.
5. Views the rental request information displayed on the dashboard.

### Other Participants

Sales staff may participate in the real-world rental process. However, they are not separate actors in the current website because the system does not provide a dedicated sales staff account or dashboard.

## 5. Technologies Used

### HTML5

HTML5 is used to create the structure and content of the website, including headings, forms, navigation menus, buttons, images, and tables.

### CSS3

CSS3 is used to design and style the website.

It controls:
- Colors and backgrounds.
- Font styles and spacing.
- Navigation menu design.
- Property cards.
- Forms and buttons.
- Responsive layouts.

### JavaScript

JavaScript is used to make the website interactive.

It handles:
- Property searching and filtering.
- Displaying property information.
- Submitting rental requests.
- Adding new properties.
- Updating dashboard information.
- Switching between login and registration forms.
- Mobile navigation menu.

### Browser LocalStorage

LocalStorage is used to save property listings and rental requests in the browser. The information is stored locally and is not shared between different users or devices.

### Git

Git is used for version control and tracking changes made during project development.

### GitHub

GitHub is used to store, manage, and share the EthioRent project repository online.

### Grammarly

Grammarly is used to check spelling, correct grammar, and improve the wording of the project documentation.

## 6. Project Folder Structure

The project is organized into the following folders and files:

```text
EthioRent/
│
├── CSS/
│   └── style.css
│
├── Documentation/
│   └── README.md
│
├── image/
│   └── Property images
│
├── js/
│   └── script.js
│
├── pages/
│   ├── properties.html
│   ├── property-details.html
│   ├── about.html
│   ├── contact.html
│   ├── account.html
│   ├── requests.html
│   ├── owner-dashboard.html
│   └── admin-dashboard.html
│
├── index.html
└── README.md
```

## 7. How the System Works

The EthioRent website follows a simple rental process:

1. A visitor opens the Home Page.
2. The visitor searches for a property by location or type.
3. The visitor browses the available properties.
4. The visitor selects a property and views its details.
5. The visitor submits a rental request.
6. The request is saved in browser LocalStorage.
7. The submitted request appears on the Rental Requests Page.
8. A property owner can add new properties through the Owner Dashboard.
9. The administrator can view property listings and rental request information through the Admin Dashboard.

## 8. Future Improvements

The following features could be added to make EthioRent a more complete rental management system:

- Database integration.
- Multi lingual based.
- Secure user registration and login.
- Role-based access for tenants, property owners, and administrators.
- Property image uploading.
- Rental request approval and rejection.
- Appointment scheduling between tenants and property owners.
- Property availability confirmation.
- Communication between tenants, owners, and administrators.
- Online rental payments.
- Online document processing.
- Google Maps integration.
- Email, Telegram, or SMS notifications.
- Secure administrator controls.

## 9. Conclusion

EthioRent is a front-end House Rental Management System developed to demonstrate how web technologies can improve the property rental process in Ethiopia.The website provides property browsing, searching and filtering, property details, rental request submission, an Owner Dashboard, and an Admin Dashboard.Through this project, HTML5, CSS3, JavaScript, LocalStorage, Git, and GitHub are used to develop and manage an interactive and responsive website.EthioRent provides a foundation for developing a more complete rental management system with database integration, secure user accounts, and advanced rental management features in the future.
