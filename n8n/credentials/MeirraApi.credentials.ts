// Generated from the Meirra OpenAPI (https://api.meirra.com/developers). Do not edit by hand.
import type { IAuthenticateGeneric, Icon, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';

export class MeirraApi implements ICredentialType {
	name = 'meirraApi';

	displayName = 'Meirra API';

	icon: Icon = { light: 'file:../nodes/Meirra/meirra.svg', dark: 'file:../nodes/Meirra/meirra.svg' };

	documentationUrl = "https://api.meirra.com/developers";

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } },
	};

	test: ICredentialTestRequest = {
		request: { baseURL: "https://api.meirra.com", url: "/v1/account/balance" },
	};
}
