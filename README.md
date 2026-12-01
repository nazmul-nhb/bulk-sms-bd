# Bulk SMS BD

<!-- markdownlint-disable-file MD024 -->

> A JavaScript/TypeScript library for integrating with bulksmsbd.net SMS API.

<p>
  <!-- Package Info -->
  <a href="https://www.npmjs.com/package/bulk-sms-bd" aria-label="NPM Downloads">
    <img src="https://img.shields.io/npm/dm/bulk-sms-bd.svg?label=DOWNLOADS&style=flat&color=red&logo=npm" alt="Downloads" />
  </a>
  <a href="https://www.npmjs.com/package/bulk-sms-bd" aria-label="Latest Version">
    <img src="https://img.shields.io/npm/v/bulk-sms-bd.svg?label=NPM&style=flat&color=teal&logo=npm" alt="Latest Version" />
  </a>
  <a href="https://bundlejs.com/?q=bulk-sms-bd" aria-label="Bundle Size">
    <img src="https://img.shields.io/bundlejs/size/bulk-sms-bd?label=Bundle%20Size&style=flat&color=blue&logo=npm" alt="Bundle Size" />
  </a>

  <!-- Project Metadata -->
  <a href="https://github.com/nazmul-nhb/bulk-sms-bd" aria-label="TypeScript">
    <img src="https://img.shields.io/badge/BUILT%20with-TypeScript-3178C6?style=flat&logo=typescript&logoColor=blue" alt="Built with TypeScript" />
  </a>
  <a href="https://github.com/nazmul-nhb/bulk-sms-bd/actions" aria-label="Build Status">
    <img src="https://img.shields.io/github/actions/workflow/status/nazmul-nhb/bulk-sms-bd/publish.yml?label=BUILD%20%26%20PUBLISH&style=flat&logo=github" alt="Build Status" />
  </a>
  <a href="https://github.com/nazmul-nhb/bulk-sms-bd" aria-label="Project Status">
    <img src="https://img.shields.io/badge/STATUS-maintained-brightgreen?style=flat&logo=git" alt="Maintained" />
  </a>
  <a href="https://github.com/nazmul-nhb/bulk-sms-bd/commits/main" aria-label="Last Commit">
    <img src="https://img.shields.io/github/last-commit/nazmul-nhb/bulk-sms-bd?style=flat&label=LAST%20COMMIT&logo=git" alt="Last Commit" />
  </a>

  <!-- GitHub Meta -->
  <a href="https://github.com/nazmul-nhb/bulk-sms-bd/stargazers" aria-label="GitHub Stars">
    <img src="https://img.shields.io/github/stars/nazmul-nhb/bulk-sms-bd?style=flat&label=STARS&logo=github" alt="GitHub stars" />
  </a>
  <a href="https://github.com/nazmul-nhb/bulk-sms-bd/issues" aria-label="Open Issues">
    <img src="https://img.shields.io/github/issues/nazmul-nhb/bulk-sms-bd?style=flat&label=ISSUES&logo=github" alt="Open Issues" />
  </a>
  <a href="https://github.com/nazmul-nhb/bulk-sms-bd/pulls" aria-label="Open Pull Requests">
    <img src="https://img.shields.io/github/issues-pr/nazmul-nhb/bulk-sms-bd?style=flat&label=PRs&logo=github" alt="Pull Requests" />
  </a>

  <!-- License Info -->
  <a href="https://www.npmjs.com/package/bulk-sms-bd" aria-label="License">
    <img src="https://img.shields.io/npm/l/bulk-sms-bd.svg?label=LICENSE&style=flat&color=orange&logo=open-source-initiative" alt="License" />
  </a>
</p>

```ts
import { BulkSmsClient, type BulkSmsError } from 'bulk-sms-bd';

try {
  const smsClient = new BulkSmsClient({
    bulkSmsApiKey: 'YOUR_API_KEY',     // API key provided by bulksmsbd.net
    bulkSmsSenderId: 'YOUR_SENDER_ID'  // Your registered Sender ID / Mask
  });

  // Send SMS
  const res = await smsClient.sendSMS('8801XXXXXXXXX', 'Hello, this is a test message!');
  console.log('Success:', res.success_message); // "SMS Submitted Successfully"

  // Check Balance
  const balance = await smsClient.checkBalance();
  console.log('Balance:', balance);
} catch (error) {
  if (error instanceof BulkSmsError) {
    console.error(`Error Code ${error.code}: ${error.message}`);
  }
}
```

> [!CAUTION]
> This is an **unofficial** library for integrating with bulksmsbd.net API. Please use it at your own risk. The maintainer has **no affiliation** with bulksmsbd.net and does not take any responsibility for any issues or losses caused by bulksmsbd.net.

---

`bulk-sms-bd` is a lightweight, clean, and type-safe JavaScript/TypeScript library for integrating with the [bulksmsbd.net](https://bulksmsbd.net/) SMS gateway. It supports sending single, bulk, and personalized SMS messages using a promise-based API with comprehensive error handling and complete TypeScript definitions.

---

## Features

- **Zero Dependency**: No external dependencies required. Utilizes native [`fetch` API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API).
- **Multiple API Channels**:
  - **One-to-One**: Send a single SMS to a specific number.
  - **One-to-Many**: Send the same SMS to multiple numbers in a single API call.
  - **Many-to-Many**: Send different custom SMS messages to different numbers simultaneously.
  - **Check Balance**: Check the current balance of the bulk SMS account.
- **Robust Error Handling**: Distinct `BulkSmsError` instances (extended [`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)) mapping all API error codes (`1001`-`1032`) from the bulksmsbd.net gateway.
- **Flexible Package Formats**: Includes ESM and CommonJS formats out-of-the-box.
- **Strictly Typed**: Full TypeScript support with proper type declarations.
- **Type Guards**: Type guards for runtime type checking.

---

## Install

### NPM

```bash
npm i bulk-sms-bd
```

### PNPM

```bash
pnpm add bulk-sms-bd
```

### YARN

```bash
yarn add bulk-sms-bd
```

### BUN

```bash
bun add bulk-sms-bd
```

### DENO

```bash
deno add npm:bulk-sms-bd
```

---

## Export Paths & Entrypoints

The library is configured to export multiple paths via `package.json`. You can import the specific module(s) you need:

| Import Path             | Description                                        | Example Import                                        |
| ----------------------- | -------------------------------------------------- | ----------------------------------------------------- |
| `bulk-sms-bd`           | Main entrypoint for Client, Errors and Guards.     | `import { BulkSmsClient } from 'bulk-sms-bd'`         |
| `bulk-sms-bd/constants` | Direct access to SDK API constants and error maps. | `import { ERROR_CODES } from 'bulk-sms-bd/constants'` |
| `bulk-sms-bd/types`     | TypeScript interfaces and types.                   | `import type { Message } from 'bulk-sms-bd/types'`    |

---

## Table of Contents

- [Quick Examples](#quick-examples)
  - [Initialization](#initialization)
  - [1. Single SMS (One-to-One)](#1-single-sms-one-to-one)
  - [2. Same SMS to Multiple Numbers (One-to-Many)](#2-same-sms-to-multiple-numbers-one-to-many)
  - [3. Different SMS to Different Numbers (Many-to-Many)](#3-different-sms-to-different-numbers-many-to-many)
  - [4. Checking Balance](#4-checking-balance)
- [API Reference](#api-reference)
  - [BulkSmsClient](#bulksmsclient)
    - [Constructor](#constructor)
    - [sendSMS()](#sendsms)
    - [oneToOne()](#onetoone)
    - [oneToMany()](#onetomany)
    - [manyToMany()](#manytomany)
    - [checkBalance()](#checkbalance)
  - [BulkSmsError](#bulksmserror)
  - [isMessageObject()](#ismessageobject)
  - [isPhoneNumber()](#isphonenumber)
- [Input Validation](#input-validation)
  - [Configuration Object](#configuration-object)
  - [Phone Number](#phone-number)
  - [Other Strings](#other-strings)
  - [Message](#message)
- [Constants Reference](#constants-reference)
  - [API Endpoints](#api-endpoints)
  - [Success & Error Codes Map](#success--error-codes-map)
- [Type Definitions](#type-definitions)
- [License](#license)

---

## Quick Examples

### Initialization

```typescript
import { BulkSmsClient } from 'bulk-sms-bd';

const smsClient = new BulkSmsClient({
  bulkSmsApiKey: 'YOUR_API_KEY',     // API key provided by bulksmsbd.net
  bulkSmsSenderId: 'YOUR_SENDER_ID'  // Your registered Sender ID / Mask

  // Optional base url if needed, default to 'https://bulksmsbd.net/api'
  // bulkSmsBaseApi: 'https://custom.bulksmsbd.net/api'

  // Optional: Override the default API endpoints if needed
  // oneToOneEndpoint: '/custom/smsapi',
  // oneToManyEndpoint: '/custom/smsapi',
  // manyToManyEndpoint: '/custom/smsapimany',
});
```

### 1. Single SMS (One-to-One)

Send a single message to a phone number.

```typescript
try {
  const res = await smsClient.sendSMS('8801XXXXXXXXX', 'Hello, this is a test message!');
  console.log('Success:', res.success_message); // "SMS Submitted Successfully"
} catch (error) {
  if (error instanceof BulkSmsError) {
    console.error(`Error Code ${error.code}: ${error.message}`);
  }
}
```

*Alternative usage using `oneToOne` alias:*

```typescript
const res = await smsClient.oneToOne('8801XXXXXXXXX', 'Hello, this is a test message!');
```

### 2. Same SMS to Multiple Numbers (One-to-Many)

Send the exact same message to multiple phone numbers at once.

```typescript
try {
  const recipients = ['8801XXXXXXXXX', '88017XXXXXXXX', '88018XXXXXXXX'];
  const res = await smsClient.sendSMS(recipients, 'Hello everyone, this is a broadcast message!');
  console.log('Success:', res.success_message);
} catch (error) {
  console.error('Failed to send bulk SMS:', error);
}
```

*Alternative usage using `oneToMany` alias:*

```typescript
const res = await smsClient.oneToMany(recipients, 'Hello everyone!');
```

### 3. Different SMS to Different Numbers (Many-to-Many)

Send personalized messages to different recipients.

```typescript
import type { Message } from 'bulk-sms-bd/types';

try {
  const messages: Message[] = [
    { to: '8801XXXXXXXXX', message: 'Hello Alice, your otp is 1234.' },
    { to: '88017XXXXXXXX', message: 'Hello Bob, your otp is 5678.' }
  ];
  
  const res = await smsClient.sendSMS(messages);
  console.log('Success:', res.success_message);
} catch (error) {
  console.error('Failed to send personalized SMS:', error);
}
```

*Alternative usage using `manyToMany` alias:*

```typescript
const res = await smsClient.manyToMany(messages);
```

### 4. Checking Balance

Fetch the current balance of the bulk SMS account.

```typescript
const res = await smsClient.checkBalance();
console.log('Balance:', res.balance);
```

---

## API Reference

### `BulkSmsClient`

The primary class used to interact with the bulksmsbd.net API.

#### Constructor

```typescript
constructor(configs: BulkSmsBdConfig)
```

Creates a new `BulkSmsClient` instance.

**Parameters:**

- `configs`: `BulkSmsBdConfig` (Required)
  - `bulkSmsApiKey`: `string` (Required) - API Key from the bulksmsbd.net dashboard.
  - `bulkSmsSenderId`: `string` (Required) - Registered Sender ID / Mask.
  - `bulkSmsBaseApi`: `string` (Optional) - Override base API URL. Defaults to `'https://bulksmsbd.net/api'`.
  - `oneToOneEndpoint`: `/${string}` (Optional) - Override the one-to-one endpoint. Defaults to `'/smsapi'`.
  - `oneToManyEndpoint`: `/${string}` (Optional) - Override the one-to-many endpoint. Defaults to `'/smsapi'`.
  - `manyToManyEndpoint`: `/${string}` (Optional) - Override the many-to-many endpoint. Defaults to `'/smsapimany'`.
  - `balanceEndpoint`: `/${string}` (Optional) - Override the balance check endpoint. Defaults to `'/getBalanceApi'`.

*Throws a `BulkSmsError` with code `1003` if configs are empty or missing `bulkSmsApiKey` / `bulkSmsSenderId`.*

#### `sendSMS()`

Flexible method to dispatch SMS based on arguments provided.

```typescript
async sendSMS(to: string, message: string): Promise<SuccessResponse>;
async sendSMS(to: string[], message: string): Promise<SuccessResponse>;
async sendSMS(messages: Message[]): Promise<SuccessResponse>;
```

#### `oneToOne()`

Wrapper for `sendSMS()` for single messages.

```typescript
async oneToOne(to: string, message: string): Promise<SuccessResponse>
```

#### `oneToMany()`

Wrapper for `sendSMS()` for single messages to multiple recipients.

```typescript
async oneToMany(to: string[], message: string): Promise<SuccessResponse>
```

#### `manyToMany()`

Wrapper for `sendSMS()` for sending multiple distinct messages.

```typescript
async manyToMany(messages: Message[]): Promise<SuccessResponse>
```

#### `checkBalance()`

Fetch the current balance of the bulk SMS account.

> Uses the [`getBalanceApi`](http://bulksmsbd.net/api/getBalanceApi?api_key=BULK_SMS_BD_API_KEY) endpoint, which requires only the `api_key` .

```typescript
async checkBalance(): Promise<BalanceResponse>
```

---

### `BulkSmsError`

Extends the native `Error` class to wrap any failures thrown by the SDK or returned by the gateway.

```typescript
class BulkSmsError extends Error {
  code: ErrorCode;
  constructor(message: string, code: ErrorCode);
}
```

**Properties:**

- `message`: `string` - Error message details.
- `code`: `ErrorCode` (number) - Code mapping to the gateway issue (e.g. `1001` - `1032`) or SDK errors (e.g. `1003` - validation, `1005` - fetch failure).

---

### `isMessageObject()`

Type guard helper to validate if a value meets the `Message` structure.

> Rule: The `value` must be an object containing the keys `to` and `message`, where `message` must be a non-empty string and `to` must be a [valid phone number string](#isphonenumber).

```typescript
function isMessageObject(value: unknown): value is Message
```

---

### `isPhoneNumber()`

Type guard helper to validate if a value is a valid phone number.

```typescript
function isPhoneNumber(value: unknown): value is string
```

> Rule: The `value` must be a string consisting of 4 to 17 digits, optionally prefixed with a single `+` sign (e.g. with `'+'`: `'+8801XXXXXXXXX'` or without `'+'`: `'8801XXXXXXXXX'`).

---

## Input Validation

> **Note:** All inputs are validated strictly using type guards.

### Configuration Object

The configuration object passed to the constructor `new BulkSmsClient(configs)` is validated strictly to ensure all required API parameters are set:

- It cannot be an empty object (validated using [`isEmptyObject`](https://toolbox-x.vercel.app/docs/guards/misc/object#isemptyobject)).
- It must contain the keys `bulkSmsApiKey` and `bulkSmsSenderId` (validated using [`isObjectWithKeys`](https://toolbox-x.vercel.app/docs/guards/misc/object#isobjectwithkeys)), and both must be non-empty strings ([`isNonEmptyString`](https://toolbox-x.vercel.app/docs/guards/primitive/composite#isnonemptystring)).
- If the optional `bulkSmsBaseApi` property is provided, it must also be a non-empty string that is a valid URL ([`isURL`](https://toolbox-x.vercel.app/docs/guards/misc/string-format#isurl)) or default to `'https://bulksmsbd.net/api'`.

Any failure in configuration validation throws a `BulkSmsError` with code `1003`.

### Phone Number

Phone numbers must be passed as valid phone number strings. Non-numeric characters (except an optional leading `+` sign) and lengths outside 4-17 digits are disallowed to prevent malformed API calls:

- For single or bulk recipients (e.g. in `sendSMS`, `oneToOne`, `oneToMany`), they are validated using the [`isPhoneNumber`](#isphonenumber) helper.
- It allows 4 to 17 digits (excluding the optional `+` sign prefix when present, e.g. `'+8801XXXXXXXXX'` or `'8801XXXXXXXXX'`).

### Other Strings

Any text input—including configuration keys, message text, and endpoints—is strictly validated to ensure it is of type `string` and is not empty (checked via [`isNonEmptyString`](https://toolbox-x.vercel.app/docs/guards/primitive/composite#isnonemptystring)). Null, undefined, empty strings, or non-string values will trigger input validation failures and throw `BulkSmsError` with code `1003`.

### Message

Personalized message objects (representing custom targets) must conform to the `Message` interface:

- Verified using the [`isMessageObject`](#ismessageobject) (internally `isMessage`) guard.
- Every message object in the list must be an object containing the keys `to` and `message`, where `message` must be a non-empty string and `to` must be a [valid phone number string](#isphonenumber).
- Passing other objects or malformed data to any method will result in a validation error (throws `BulkSmsError` with code `1003`).

---

## Constants Reference

### API Endpoints

- Base API URL: `https://bulksmsbd.net/api`
- Single / Bulk Endpoint: `/smsapi` (uses HTTP POST)
- Personalized Endpoint: `/smsapimany` (uses HTTP POST)
- Balance Check Endpoint: `/getBalanceApi` (uses HTTP GET)

### Success & Error Codes Map

| Code   | Status/Error Description                                |
| ------ | ------------------------------------------------------- |
| `202`  | SMS Submitted Successfully                              |
| `1001` | Invalid Phone Number                                    |
| `1002` | Sender ID Not Correct/Sender ID is Disabled             |
| `1003` | All Fields are Required                                 |
| `1005` | Internal Error                                          |
| `1006` | Balance Validity Not Available                          |
| `1007` | Balance Insufficient                                    |
| `1011` | User ID Not Found                                       |
| `1012` | Masking SMS Must be Sent in Bengali                     |
| `1013` | Sender ID Has Not Found Gateway by API Key              |
| `1014` | Sender Type Name Not Found Using this Sender by API Key |
| `1015` | Sender ID Has Not Found Any Valid Gateway by API Key    |
| `1016` | Active Price Info Not Found by this Sender ID           |
| `1017` | Price Info Not Found by this Sender ID                  |
| `1018` | The Owner of this Account is Disabled                   |
| `1019` | The Price of this Account is Disabled                   |
| `1020` | The Parent of this Account is Not Found                 |
| `1021` | The Parent Active Price of this Account is Not Found    |
| `1031` | Your Account Not Verified, Please Contact Administrator |
| `1032` | IP Not Whitelisted                                      |

> [!NOTE]
> No code is invented, all the codes are taken from the [official documentation](https://bulksmsbd.net/developers) but the descriptions are slightly modified for better readability.

---

## Type Definitions

```typescript
interface Message {
  to: string;
  message: string;
}

interface BulkSmsBdConfig {
  bulkSmsBaseApi?: string;
  bulkSmsApiKey: string;
  bulkSmsSenderId: string;
}

interface SuccessResponse {
  response_code: 202;
  success_message: string;
}

interface ErrorResponse {
  response_code: ErrorCode;
  error_message: string;
}

type BulkSmsResponse = SuccessResponse | ErrorResponse;

interface BalanceResponse {
  response_code: SuccessCode;
  balance: number;
}

type SuccessCode = 202;

type ErrorCode = 1001 | 1002 | ... | 1032;
```

---

## Other Packages

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/toolbox-x">
    <img src="https://img.shields.io/badge/Utility_Library-toolbox--x-blue" alt="toolbox-x" />
  </a>
</div>

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/chronos-date">
    <img src="https://img.shields.io/badge/Date_Manipulation_Library-chronos--date-teal" alt="chronos-date" />
  </a>
</div>

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/bn-calendar">
    <img src="https://img.shields.io/badge/Bangla_Calendar_Library-bn--calendar-green" alt="bn-calendar" />
  </a>
</div>

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/nhb-hooks">
    <img src="https://img.shields.io/badge/React_Hooks-nhb--hooks-blue" alt="nhb-hooks" />
  </a>
</div>

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/locality-idb">
    <img src="https://img.shields.io/badge/IndexedDB_ORM-locality--idb-darkviolet" alt="locality-idb" />
  </a>
</div>

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/nhb-scripts">
    <img src="https://img.shields.io/badge/Development_Scripts-nhb--scripts-red" alt="nhb-scripts" />
  </a>
</div>

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/nhb-express">
    <img src="https://img.shields.io/badge/Express_Server_Scaffolder-nhb--express-orange" alt="nhb-express" />
  </a>
</div>

<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
  <a target="_blank" href="https://www.npmjs.com/package/nhb-anagram-generator">
    <img src="https://img.shields.io/badge/Anagram_Generator-nhb--anagram--generator-teal" alt="nhb-anagram-generator" />
  </a>
</div>

---

## License

This package is licensed under the [MIT License](LICENSE).

---

Built with ❤️ by [**Nazmul Hassan**](https://nazmul-nhb.vercel.app/)
