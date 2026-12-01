import type { GenericObject } from 'toolbox-x/types/object';
import type { ERROR_CODES, SUCCESS_CODES } from './constants';

/** Type for Message (number and message) object */
export interface Message {
	/** Number to send SMS to */
	to: string;
	/** Message to send */
	message: string;
}

/** Type for Success Response from Bulk SMS BD */
export interface SuccessResponse {
	/** Success response code from Bulk SMS BD */
	response_code: SuccessCode;
	/** Success message from Bulk SMS BD */
	success_message: string;
}

/** Type for Error Response from Bulk SMS BD */
export interface ErrorResponse {
	/** Error response code from Bulk SMS BD */
	response_code: ErrorCode;
	/** Error message from Bulk SMS BD */
	error_message: string;
}

/** Type for Bulk SMS BD API Response */
export type BulkSmsResponse = SuccessResponse | ErrorResponse;

/** Type for successful balance response from Bulk SMS BD */
export interface BalanceResponse {
	/** Success response code from Bulk SMS BD */
	response_code: SuccessCode;
	/** Balance in Bulk SMS BD Account */
	balance: number;
}

/** Type for balance response from Bulk SMS BD */
export type $BalanceResponse = BalanceResponse | ErrorResponse;

/** Generic response from Bulk SMS BD */
export interface GenericResponse extends GenericObject {
	/** Response code from Bulk SMS BD */
	response_code: SuccessCode | ErrorCode;
	/** Error message from Bulk SMS BD */
	error_message?: string;
}

/** Type Helper: Successful data from Bulk SMS BD */
export type SuccessData<D extends GenericResponse> = Exclude<D, { response_code: ErrorCode }>;

/** Type for SMS Body */
export interface SmsBody {
	/** API Key for bulk SMS */
	api_key: string;
	/** Sender ID for bulk SMS */
	senderid: string;
	/** Number to send SMS to */
	number?: string;
	/** Message to send */
	message?: string;
	/** Array of messages to send */
	messages?: Message[];
}

export interface BulkSmsBdConfig {
	/**
	 * * API key for bulk SMS.
	 * @example 'Bq8LOU3Bu0bOo9pe0rFq'
	 */
	bulkSmsApiKey: string;

	/**
	 * * Sender ID for bulk SMS.
	 * @example '8809648808144'
	 */
	bulkSmsSenderId: string;

	/**
	 * * Optional Base API URL for bulk SMS BD.
	 * @default 'https://bulksmsbd.net/api'
	 */
	bulkSmsBaseApi?: string;

	/**
	 * * Optional endpoint for sending one-to-one SMS.
	 * @default '/smsapi'
	 */
	oneToOneEndpoint?: `/${string}`;

	/**
	 * * Optional endpoint for sending one-to-many SMS.
	 * @default '/smsapi'
	 */
	oneToManyEndpoint?: `/${string}`;

	/**
	 * * Optional endpoint for sending many-to-many SMS.
	 * @default '/smsapimany'
	 */
	manyToManyEndpoint?: `/${string}`;

	/**
	 * * Optional endpoint for checking balance.
	 * @default '/getBalanceApi'
	 */
	balanceEndpoint?: `/${string}`;
}

/**
 * * Type for success response codes
 */
export type SuccessCode = keyof typeof SUCCESS_CODES;

/**
 * * Type for error response codes
 */
export type ErrorCode = keyof typeof ERROR_CODES;
