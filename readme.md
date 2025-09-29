# User authentication backend server

This is the 2nd task of level 3 as an intern at Codveda Technologies

## Tech stack

### Language

- JavaScript

### Libraries and frameworks

- Node.js
- Express.js
- Sequelize: for database connection
- jsonwebtoken: for JWT generation
- dotenvx: for using environment variables
- cors: for Cross-Origin Resource Sharing

### DBMS

- postgres

### Platforms

- Render: for deployment
- cron-job: for preventing API from spinning down

## How to make requests

| Purpose             | Endpoint         | Request type | Request body                                                                                                                                                          | Success Response                                                                                                                                                                       | Failed Response               | Remarks                                                                                      |
| ------------------- | ---------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------- |
| Login               | `/auth/login`    | POST         | { </br> "email" : string, </br>"password" : string </br>}                                                                                                             | {</br>"token" : string</br>}                                                                                                                                                           | {</br> "error" : string</br>} | The "token" here is a JWT                                                                    |
| Signup              | `/auth/signup`   | POST         | {</br> "firstName" : string, </br>"lastName" : string </br> "email" : string, </br>"password" : string </br>}                                                         | {</br>"message": "Registered successfully"}                                                                                                                                            | {</br> "error" : string</br>} | -                                                                                            |
| Update user info    | `/user/:id`      | PUT          | {</br> "firstName" : string, </br>"lastName" : string </br> "email" : string, </br>}                                                                                  | {</br>"token" : string</br>}                                                                                                                                                           | {</br> "error" : string</br>} | The token here is a new JWT containing the updated user details, and the "id" is the user ID |
| Create a new todo   | `/todos/:userId` | POST         | {</br>"title":string,</br>"description":string,</br>"priority":"Important"/"Usual"/"Optional",</br>"status":"To-do"/"Ongoing"/"Done",</br>"remarks":string/null</br>} | {</br>"message":"Todo created successfully."</br>}                                                                                                                                     | {</br>"error":string</br>}    | The "userId" here is the id of the user trying to create a todo                              |
| Get all todos       | `/todos/:userId` | GET          | -                                                                                                                                                                     | {</br>"todos":array of todos</br>}                                                                                                                                                     | {</br>"error":string</br>}    | The "userId" here is the id of the user whose todos are being fetched                        |
| Edit a todo         | `/todos`         | PUT          | {</br>"title":string,</br>"description":string,</br>"priority":"Important"/"Usual"/"Optional",</br>"status":"To-do"/"Ongoing"/"Done",</br>"remarks":string/null</br>} | {</br> "message": "Todo updated successfully." </br>}                                                                                                                                  | {</br>"error":string</br>}    | -                                                                                            |
| Delete a todo       | `/todos/:id`     | DELETE       | -                                                                                                                                                                     | {</br> "message": "Todo deleted successfully." </br>}                                                                                                                                  | {</br>"error":string</br>}    | The "id" here is the ID of the todo to be deleted                                            |
| Get a specific todo | `todos/todo/:id` | GET          | -                                                                                                                                                                     | {</br>"id":number,</br>"title":string,</br>"description":string,</br>"priority":"Important"/"Usual"/"Optional",</br>"status":"To-do"/"Ongoing"/"Done",</br>"remarks":string/null</br>} | {</br>"error":string</br>}    | The "id" here is the ID of the desired todo                                                  |
