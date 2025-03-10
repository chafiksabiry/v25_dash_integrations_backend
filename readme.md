# Integration Backend

This project provides backend services for integrating Twilio and Gmail functionalities. It allows users to set up, reconnect, and disconnect integrations, as well as perform actions such as making calls with Twilio and managing emails with Gmail.

## Table of Contents

- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
  - [Twilio Integration](#twilio-integration)
  - [Gmail Integration](#gmail-integration)
- [License](#license)

## Installation

1. Clone the repository:
    ```sh
    git clone https://gitlab.com/h3763/v25_dash_integrations_backend.git
    cd v25_dash_integrations_backend
    ```

2. Install dependencies:
    ```sh
    npm install
    ```

3. Create a [.env](http://_vscodecontentref_/1) file in the root directory and add the following environment variables:
    ```env
    TWILIO_ACCOUNT_SID=your_account_sid
    TWILIO_AUTH_TOKEN=your_auth_token
    TWILIO_PHONE_NUMBER=your_twilio_number
    MONGO_URI=mongodb://localhost:27017/integration_backend
    PORT=5009
    ```

## Configuration

Ensure MongoDB is running locally or update the [MONGO_URI](http://_vscodecontentref_/2) in the [.env](http://_vscodecontentref_/3) file to point to your MongoDB instance.

## Usage

1. Start the server:
    ```sh
    npm start
    ```

2. The server will run on the port specified in the [.env](http://_vscodecontentref_/4) file (default is 5009).

## API Endpoints

### Twilio Integration

- **Setup Twilio Integration**
    ```http
    POST /api/twilio/setup
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id",
        "accountSid": "account_sid",
        "authToken": "auth_token",
        "phoneNumber": "phone_number"
    }
    ```

- **Disconnect Twilio Integration**
    ```http
    POST /api/twilio/disconnect
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id",
        "integrationId": "integration_id"
    }
    ```

- **Reconnect Twilio Integration**
    ```http
    POST /api/twilio/reconnect-twilio
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id",
        "accountSid": "account_sid",
        "authToken": "auth_token"
    }
    ```

- **Get Twilio Integration Status**
    ```http
    GET /api/twilio/twilio-status
    ```
    **Query Parameters:**
    ```json
    {
        "userId": "user_id"
    }
    ```

- **Make a Call**
    ```http
    POST /api/twilio/make-call
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id",
        "to": "recipient_number"
    }
    ```

### Gmail Integration

- **Setup Gmail Integration**
    ```http
    POST /api/gmail/setup-gmail
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id",
        "clientId": "client_id",
        "clientSecret": "client_secret",
        "refreshToken": "refresh_token"
    }
    ```

- **Reconnect Gmail Integration**
    ```http
    POST /api/gmail/reconnect-gmail
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id"
    }
    ```

- **Disconnect Gmail Integration**
    ```http
    POST /api/gmail/disconnect
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id"
    }
    ```

- **Get Gmail Integration Status**
    ```http
    GET /api/gmail/gmail-status
    ```
    **Query Parameters:**
    ```json
    {
        "userId": "user_id"
    }
    ```

- **Fetch Emails**
    ```http
    GET /api/gmail/fetch-emails
    ```
    **Query Parameters:**
    ```json
    {
        "userId": "user_id"
    }
    ```

- **Read Email**
    ```http
    GET /api/gmail/read-email/:messageId
    ```
    **Query Parameters:**
    ```json
    {
        "userId": "user_id"
    }
    ```

- **Reply to Email**
    ```http
    POST /api/gmail/reply-email
    ```
    **Request Body:**
    ```json
    {
        "userId": "user_id",
        "messageId": "message_id",
        "replyText": "reply_text"
    }
    ```

## License

This project is licensed under the MIT License.