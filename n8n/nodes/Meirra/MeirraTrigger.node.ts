// Generated from the Meirra OpenAPI (https://api.meirra.com/developers). Do not edit by hand.
import {
	NodeConnectionTypes,
	type IDataObject,
	type INodeExecutionData,
	type INodeType,
	type INodeTypeDescription,
	type IPollFunctions,
} from 'n8n-workflow';

interface PollTrigger {
	key: string;
	label: string;
	description: string;
	path: string;
	qs: IDataObject;
	itemsPath: string[];
	idField: string;
}

const BASE_URL = "https://api.meirra.com";
const TRIGGERS: PollTrigger[] = [
	{
		"key": "new_usage",
		"label": "New API Call",
		"description": "Triggers when a new call is made with your Meirra API key, with what it cost and the balance after.",
		"path": "/v1/account/usage",
		"qs": {
			"pageSize": 50
		},
		"itemsPath": [
			"data",
			"usage"
		],
		"idField": "id"
	},
	{
		"key": "new_ai_hook",
		"label": "New Personalised Opener Ready",
		"description": "Triggers when a personalised opener finishes generating for one of your leads.",
		"path": "/v1/ai/hook",
		"qs": {
			"status": "complete",
			"limit": 50
		},
		"itemsPath": [
			"data",
			"hooks"
		],
		"idField": "id"
	}
];

function dig(value: unknown, path: string[]): unknown {
	let cur: unknown = value;
	for (const key of path) cur = cur == null ? undefined : (cur as IDataObject)[key];
	return cur;
}

export class MeirraTrigger implements INodeType {
	description: INodeTypeDescription = {
		"displayName": "Meirra Trigger",
		"name": "meirraTrigger",
		"icon": {
			"light": "file:meirra.svg",
			"dark": "file:meirra.svg"
		},
		"group": [
			"trigger"
		],
		"version": 1,
		"subtitle": "={{ $parameter[\"event\"] }}",
		"description": "Starts a workflow on new Meirra activity",
		"defaults": {
			"name": "Meirra Trigger"
		},
		"polling": true,
		"inputs": [],
		"outputs": [
			NodeConnectionTypes.Main
		],
		"credentials": [
			{
				"name": "meirraApi",
				"required": true
			}
		],
		"properties": [
			{
				"displayName": "Event",
				"name": "event",
				"type": "options",
				"default": "new_usage",
				"options": [
					{
						"name": "New API Call",
						"value": "new_usage",
						"description": "Triggers when a new call is made with your Meirra API key, with what it cost and the balance after."
					},
					{
						"name": "New Personalised Opener Ready",
						"value": "new_ai_hook",
						"description": "Triggers when a personalised opener finishes generating for one of your leads."
					}
				]
			}
		]
	};

	async poll(this: IPollFunctions): Promise<INodeExecutionData[][] | null> {
		const event = this.getNodeParameter('event') as string;
		const trigger = TRIGGERS.find((t) => t.key === event);
		if (!trigger) return null;
		const body = await this.helpers.httpRequestWithAuthentication.call(this, 'meirraApi', {
			method: 'GET',
			url: BASE_URL + trigger.path,
			qs: trigger.qs,
			json: true,
		});
		const found = dig(body, trigger.itemsPath);
		const items = (Array.isArray(found) ? found : []) as IDataObject[];
		const state = this.getWorkflowStaticData('node');
		const before = Array.isArray(state.seen) ? (state.seen as string[]) : undefined;
		const seen = new Set(before ?? []);
		const fresh = items.filter((item) => !seen.has(String(item[trigger.idField])));
		state.seen = items
			.map((item) => String(item[trigger.idField]))
			.concat(Array.from(seen))
			.slice(0, 500);
		if (this.getMode() === 'manual') return items.length ? [this.helpers.returnJsonArray(items.slice(0, 1))] : null;
		if (!before || !fresh.length) return null;
		return [this.helpers.returnJsonArray(fresh)];
	}
}
