# Technical Documentation – Assignment 4

## Overview

This project is the final version of a personal portfolio web application built across four assignments. It integrates advanced JavaScript features, API usage, and state management to create a complete and professional web application.

---

## API Integration

The application uses the GitHub API:

https://api.github.com/users/toka-eng/repos

This API fetches real-time data about public repositories and displays them dynamically in the website.

Each repository card includes:
- Repository name
- Description
- Link to GitHub

Error handling is implemented to show a message if the API request fails.

---

## Complex Logic

### Project Filtering
Projects are filtered based on selected categories (Java, Web, etc.) using `data-category` attributes.

### Project Sorting
Projects are sorted using JavaScript based on title:
- A-Z
- Z-A

This is done by comparing `data-title` attributes and updating the DOM.

### Form Validation
The contact form includes:
- Required field validation
- Email format validation
- Message length check

Only valid inputs allow submission and display a success message.

---

## State Management

The application uses localStorage to store user preferences.

### Theme Preference
- Dark/light mode is saved
- Automatically restored when the user revisits the site

### Visitor Name
- User can enter their name
- Name is saved and displayed later

---

## User Interaction Features

- Theme toggle button
- Show More / Show Less button
- Save visitor name feature
- Project filtering and sorting
- Contact form validation
- Back to Top button
- Dynamic GitHub repositories section

---

## Error Handling and Feedback

The application provides user feedback through:

- Loading message for API data
- Error message if API fails
- Message when no projects are found
- Form validation messages
- Success message after form submission

---

## Performance Optimization

- Clean and organized file structure
- Reusable CSS classes
- Minimal unused code
- Lightweight images
- Efficient DOM manipulation

---

## Responsive Design

The website uses:

- Flexbox for layout
- CSS Grid for sections
- Media queries for different screen sizes

It works across desktop, tablet, and mobile devices.

---

## Testing

The application was tested using:

- Browser DevTools (responsive mode)
- Manual interaction testing
- API loading and error testing
- Form validation testing

---

## Conclusion

This project demonstrates a complete, polished web application that integrates advanced web development concepts, user interaction, and external data to create a professional portfolio.