Email Assistant

An intelligent email assistant designed to streamline email management, automate responses, and enhance productivity.

Features

Automated Email Composition: Generate email drafts based on user inputs.

Inbox Organization: Categorize and prioritize emails for efficient management.

Follow-up Reminders: Set reminders for important emails requiring follow-up.

Natural Language Processing: Understand and process email content using advanced NLP techniques.

Technologies Used

Backend: Java (Servlets)

Frontend: HTML, CSS

Database: MySQL

Libraries: JSTL, JDBC

Server: Apache Tomcat

Project Structure
Email-Assistant/
├── email-writer/
│   ├── email-writer-ext/
│   └── email-writer-frontend/
└── email-writer/

Setup Instructions
Prerequisites

Java Development Kit (JDK): Version 11 or higher

Apache Tomcat: Version 9.0 or higher

MySQL: Version 8.0 or higher

JSTL Library: Version 1.2

Steps

Clone the Repository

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


Deploy on Tomcat

Copy the project folder to the webapps directory of your Tomcat installation.

Start the Tomcat server and access the application via http://localhost:8080/Email-Assistant.

Usage

Compose Email: Navigate to the compose section, enter the recipient's email, subject, and body. Click 'Generate Draft' to receive an AI-generated email draft.

Manage Inbox: View incoming emails categorized by priority and status. Use the 'Mark as Read' and 'Set Reminder' options as needed.

Follow-up Reminders: Set reminders for emails requiring follow-up actions.

Contributing

Contributions are welcome! Please fork the repository, create a new branch, and submit a pull request with your proposed changes.

License

This project is licensed under the MIT License.
