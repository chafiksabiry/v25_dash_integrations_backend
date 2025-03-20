# V25_Dash_Integrations_Backend



## Getting started

To make it easy for you to get started with GitLab, here's a list of recommended next steps.

Already a pro? Just edit this README.md and make it your own. Want to make it easy? [Use the template at the bottom](#editing-this-readme)!

## Add your files

- [ ] [Create](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#create-a-file) or [upload](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#upload-a-file) files
- [ ] [Add files using the command line](https://docs.gitlab.com/ee/gitlab-basics/add-file.html#add-a-file-using-the-command-line) or push an existing Git repository with the following command:

```
cd existing_repo
git remote add origin https://gitlab.com/h3763/v25_dash_integrations_backend.git
git branch -M main
git push -uf origin main
```

## Integrate with your tools

- [ ] [Set up project integrations](https://gitlab.com/h3763/v25_dash_integrations_backend/-/settings/integrations)

## Collaborate with your team

- [ ] [Invite team members and collaborators](https://docs.gitlab.com/ee/user/project/members/)
- [ ] [Create a new merge request](https://docs.gitlab.com/ee/user/project/merge_requests/creating_merge_requests.html)
- [ ] [Automatically close issues from merge requests](https://docs.gitlab.com/ee/user/project/issues/managing_issues.html#closing-issues-automatically)
- [ ] [Enable merge request approvals](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/)
- [ ] [Set auto-merge](https://docs.gitlab.com/ee/user/project/merge_requests/merge_when_pipeline_succeeds.html)

## Test and Deploy

Use the built-in continuous integration in GitLab.

- [ ] [Get started with GitLab CI/CD](https://docs.gitlab.com/ee/ci/quick_start/)
- [ ] [Analyze your code for known vulnerabilities with Static Application Security Testing (SAST)](https://docs.gitlab.com/ee/user/application_security/sast/)
- [ ] [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/ee/topics/autodevops/requirements.html)
- [ ] [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/ee/user/clusters/agent/)
- [ ] [Set up protected environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)

## Integrations

This backend supports multiple integrations with various services. Below is a list of supported integrations and a brief overview of how to set them up.

### Supported Integrations

- **Twilio** - Endpoint: `/api/twilio`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accountSid": "your_account_sid",
        "authToken": "your_auth_token",
        "phoneNumber": "your_phone_number"
      }
      ```

- **Gmail** - Endpoint: `/api/gmail`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "refreshToken": "your_refresh_token"
      }
      ```

- **WhatsApp** - Endpoint: `/api/whatsapp`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "phoneNumber": "your_phone_number",
        "accessToken": "your_access_token",
        "phoneNumberId": "your_phone_number_id",
        "businessId": "your_business_id"
      }
      ```

- **Telegram** - Endpoint: `/api/telegram`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "apiToken": "your_api_token",
        "chatId": "your_chat_id"
      }
      ```

- **Instagram** - Endpoint: `/api/instagram`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessToken": "your_access_token",
        "igUserId": "your_ig_user_id",
        "businessAccountId": "your_business_account_id"
      }
      ```

- **Facebook** - Endpoint: `/api/facebook`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessToken": "your_access_token",
        "pageId": "your_page_id",
        "pageAccessToken": "your_page_access_token"
      }
      ```

- **Twitter** - Endpoint: `/api/twitter`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "apiKey": "your_api_key",
        "apiSecretKey": "your_api_secret_key",
        "accessToken": "your_access_token",
        "accessTokenSecret": "your_access_token_secret"
      }
      ```

- **Zendesk** - Endpoint: `/api/zendesk`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "subdomain": "your_subdomain",
        "email": "your_email",
        "apiToken": "your_api_token"
      }
      ```

- **Slack** - Endpoint: `/api/slack`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessToken": "your_access_token"
      }
      ```

- **ServiceNow** - Endpoint: `/api/servicenow`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "instanceUrl": "your_instance_url",
        "username": "your_username",
        "password": "your_password"
      }
      ```

- **Salesforce** - Endpoint: `/api/salesforce`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "refreshToken": "your_refresh_token"
      }
      ```

- **Freshdesk** - Endpoint: `/api/freshdesk`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "domain": "your_domain",
        "apiKey": "your_api_key"
      }
      ```

- **Azure AD** - Endpoint: `/api/azuread`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "tenantId": "your_tenant_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "redirectUri": "your_redirect_uri"
      }
      ```

- **AWS SNS** - Endpoint: `/api/awssns`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessKeyId": "your_access_key_id",
        "secretAccessKey": "your_secret_access_key",
        "region": "your_region",
        "defaultTopicArn": "your_default_topic_arn"
      }
      ```

- **OVH** - Endpoint: `/api/ovh`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "applicationKey": "your_application_key",
        "applicationSecret": "your_application_secret",
        "consumerKey": "your_consumer_key",
        "endpoint": "your_endpoint"
      }
      ```

- **LiveChat** - Endpoint: `/api/livechat`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "accessToken": "your_access_token",
        "refreshToken": "your_refresh_token",
        "accountId": "your_account_id"
      }
      ```

- **Intercom** - Endpoint: `/api/intercom`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessToken": "your_access_token",
        "appId": "your_app_id",
        "workspaceId": "your_workspace_id"
      }
      ```

- **Jira** - Endpoint: `/api/jira`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "host": "your_host",
        "email": "your_email",
        "apiToken": "your_api_token",
        "projectKey": "your_project_key"
      }
      ```

- **Google Analytics** - Endpoint: `/api/googleanalytics`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "refreshToken": "your_refresh_token",
        "viewId": "your_view_id",
        "isGA4": "your_is_ga4",
        "measurementId": "your_measurement_id",
        "apiSecret": "your_api_secret"
      }
      ```

- **AWS Connect** - Endpoint: `/api/awsconnect`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessKeyId": "your_access_key_id",
        "secretAccessKey": "your_secret_access_key",
        "region": "your_region",
        "instanceId": "your_instance_id"
      }
      ```

- **Mailchimp** - Endpoint: `/api/mailchimp`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "apiKey": "your_api_key",
        "serverPrefix": "your_server_prefix"
      }
      ```

- **SendGrid** - Endpoint: `/api/sendgrid`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "apiKey": "your_api_key"
      }
      ```

- **AWS SES** - Endpoint: `/api/awsses`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessKeyId": "your_access_key_id",
        "secretAccessKey": "your_secret_access_key",
        "region": "your_region"
      }
      ```

- **Outlook** - Endpoint: `/api/outlook`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "refreshToken": "your_refresh_token"
      }
      ```

- **Zoom** - Endpoint: `/api/zoom`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "refreshToken": "your_refresh_token"
      }
      ```

- **Teams** - Endpoint: `/api/teams`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "accessToken": "your_access_token"
      }
      ```

- **RingCentral** - Endpoint: `/api/ringcentral`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "clientId": "your_client_id",
        "clientSecret": "your_client_secret",
        "serverUrl": "your_server_url"
      }
      ```

- **HubSpot** - Endpoint: `/api/hubspot`
  - **Setup**: 
    - **Request Body**:
      ```json
      {
        "userId": "your_user_id",
        "apiKey": "your_api_key"
      }
      ```

### Testing Integrations

To test an integration, send a POST request to the respective endpoint with the required request body. Ensure you have the necessary credentials and configuration values.

***

# Editing this README

When you're ready to make this README your own, just edit this file and use the handy template below (or feel free to structure it however you want - this is just a starting point!). Thanks to [makeareadme.com](https://www.makeareadme.com/) for this template.

## Suggestions for a good README

Every project is different, so consider which of these sections apply to yours. The sections used in the template are suggestions for most open source projects. Also keep in mind that while a README can be too long and detailed, too long is better than too short. If you think your README is too long, consider utilizing another form of documentation rather than cutting out information.

## Name
Choose a self-explaining name for your project.

## Description
Let people know what your project can do specifically. Provide context and add a link to any reference visitors might be unfamiliar with. A list of Features or a Background subsection can also be added here. If there are alternatives to your project, this is a good place to list differentiating factors.

## Badges
On some READMEs, you may see small images that convey metadata, such as whether or not all the tests are passing for the project. You can use Shields to add some to your README. Many services also have instructions for adding a badge.

## Visuals
Depending on what you are making, it can be a good idea to include screenshots or even a video (you'll frequently see GIFs rather than actual videos). Tools like ttygif can help, but check out Asciinema for a more sophisticated method.

## Installation
Within a particular ecosystem, there may be a common way of installing things, such as using Yarn, NuGet, or Homebrew. However, consider the possibility that whoever is reading your README is a novice and would like more guidance. Listing specific steps helps remove ambiguity and gets people to using your project as quickly as possible. If it only runs in a specific context like a particular programming language version or operating system or has dependencies that have to be installed manually, also add a Requirements subsection.

## Usage
Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

## Support
Tell people where they can go to for help. It can be any combination of an issue tracker, a chat room, an email address, etc.

## Roadmap
If you have ideas for releases in the future, it is a good idea to list them in the README.

## Contributing
State if you are open to contributions and what your requirements are for accepting them.

For people who want to make changes to your project, it's helpful to have some documentation on how to get started. Perhaps there is a script that they should run or some environment variables that they need to set. Make these steps explicit. These instructions could also be useful to your future self.

You can also document commands to lint the code or run tests. These steps help to ensure high code quality and reduce the likelihood that the changes inadvertently break something. Having instructions for running tests is especially helpful if it requires external setup, such as starting a Selenium server for testing in a browser.

## Authors and acknowledgment
Show your appreciation to those who have contributed to the project.

## License
For open source projects, say how it is licensed.

## Project status
If you have run out of energy or time for your project, put a note at the top of the README saying that development has slowed down or stopped completely. Someone may choose to fork your project or volunteer to step in as a maintainer or owner, allowing your project to keep going. You can also make an explicit request for maintainers.
