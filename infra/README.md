# Student App on AWS

```
Browser ──> S3 (React build)  ──>  API Gateway (HTTP API)  ──>  Lambda  ──>  DynamoDB
                                                                          (Students, Counters)
```

| Piece | AWS service | Defined in |
|---|---|---|
| React UI | S3 static website | `template.yaml` (`WebsiteBucket`) |
| REST API | API Gateway HTTP API | `template.yaml` (`StudentsApi`) |
| Business logic | Lambda (Node.js 24.x) | `lambda/students.mjs` |
| Storage | DynamoDB | `template.yaml` (`StudentsTable`, `CountersTable`) |

Everything except the React build is created by one CloudFormation stack via AWS SAM.

## Prerequisites

1. An AWS account and an IAM user/role with rights to create the resources above.
2. [AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html): `aws configure`
3. [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html): `sam --version`

## 1. Deploy the backend (API, Lambda, DynamoDB, S3 bucket)

```powershell
cd infra
sam build
sam deploy --guided
```

Answer the prompts once (stack name e.g. `student-app`, region e.g. `us-east-1`, accept the defaults, allow IAM role creation). The command prints the outputs:

- `ApiUrl`, the base URL for the React app
- `WebsiteBucketName`, where the UI files go
- `WebsiteUrl`, the address of the site

Quick API test (replace the URL):

```powershell
curl.exe -X POST https://YOUR-API/students -H "Content-Type: application/json" -d "{\"name\":\"xyz\",\"className\":\"B\",\"age\":21}"
curl.exe https://YOUR-API/students
```

## 2. Build the React app with the API URL

From the project root:

```powershell
copy .env.example .env.production
# edit .env.production and set REACT_APP_API_URL to the ApiUrl output
npm run build
```

## 3. Upload the UI to S3

```powershell
aws s3 sync build s3://YOUR-WEBSITE-BUCKET-NAME --delete
```

Open the `WebsiteUrl` output in a browser.

## Updating

- **UI change:** `npm run build`, then `aws s3 sync build s3://BUCKET --delete`.
- **Lambda or template change:** `cd infra && sam build && sam deploy`.

## Clean up (avoid charges)

```powershell
aws s3 rm s3://YOUR-WEBSITE-BUCKET-NAME --recursive
aws cloudformation delete-stack --stack-name student-app
```

DynamoDB on-demand and Lambda cost almost nothing at learning volumes, but delete the stack when you finish.

## Local development

`npm start` runs the UI on http://localhost:3000. It calls the deployed API when `.env.local` sets `REACT_APP_API_URL`. Tests mock the API, so they run offline: `npm test`.
