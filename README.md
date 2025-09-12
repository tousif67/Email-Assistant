# Email Assistant

An intelligent email assistant that helps users manage emails efficiently by automating tasks such as drafting responses, organizing messages, and setting follow-up reminders.

---

## ✅ Features

- ✉ **Automated Email Drafting** – Generate email content quickly based on user inputs.
- 📂 **Inbox Organization** – Categorize emails and prioritize important messages.
- ⏰ **Follow-up Reminders** – Get notifications for pending tasks or unread emails.
- 🧠 **Smart Processing** – Uses natural language techniques to better understand email context.

---

## 📂 Project Structure

Email-Assistant/
├── email-writer/
│ ├── email-writer-ext/
│ └── email-writer-frontend/
├── WEB-INF/
│ └── lib/ # JSTL and other libraries
└── home.jsp # Main JSP for displaying emails


---

## 🛠 Technologies Used

- **Backend**: Java Servlets  
- **Frontend**: JSP, HTML, CSS  
- **Database**: MySQL  
- **Libraries**: JSTL, JDBC  
- **Server**: Apache Tomcat  

---

## 🚀 Setup Instructions

### ✅ Prerequisites

- Java JDK 11 or higher  
- Apache Tomcat 9 or higher  
- MySQL 8 or higher  
- JSTL library (`jstl-1.2.jar`)  

---

### ✅ Steps to Run the Project

1. **Clone the repository**

   ```bash
   git clone https://github.com/tousif67/Email-Assistant.git
   cd Email-Assistant



Set Up Database

Create a new database in MySQL:

CREATE DATABASE email_assistant;


Import the provided SQL schema to set up tables.

Configure Database Connection

Update the database connection details in the DBConfig.java file:

public class DBConfig {
    public static final String URL = "jdbc:mysql://localhost:3306/email_assistant";
    public static final String USER = "root";
    public static final String PASSWORD = "your_password";
}



---

This README gives your project a professional look and clear instructions for setup, use, and contribution.

Let me know if you want it customized further with screenshots, sample data, or deployment scripts!


This project is licensed under the MIT License.
