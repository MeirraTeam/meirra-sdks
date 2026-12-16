// Generated from the Meirra OpenAPI (https://api.meirra.com/developers). Do not edit by hand.
import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class Meirra implements INodeType {
	description: INodeTypeDescription = {
		"displayName": "Meirra",
		"name": "meirra",
		"icon": {
			"light": "file:meirra.svg",
			"dark": "file:meirra.svg"
		},
		"group": [
			"transform"
		],
		"version": 1,
		"subtitle": "={{ $parameter[\"operation\"] + \": \" + $parameter[\"resource\"] }}",
		"description": "Email verification, enrichment, lead search and SEO checks from your Meirra account",
		"defaults": {
			"name": "Meirra"
		},
		"usableAsTool": true,
		"inputs": [
			NodeConnectionTypes.Main
		],
		"outputs": [
			NodeConnectionTypes.Main
		],
		"credentials": [
			{
				"name": "meirraApi",
				"required": true
			}
		],
		"requestDefaults": {
			"baseURL": "https://api.meirra.com",
			"headers": {
				"Accept": "application/json",
				"Content-Type": "application/json"
			}
		},
		"properties": [
			{
				"displayName": "Resource",
				"name": "resource",
				"type": "options",
				"noDataExpression": true,
				"default": "email",
				"options": [
					{
						"name": "Email",
						"value": "email"
					},
					{
						"name": "Enrichment",
						"value": "enrichment"
					},
					{
						"name": "Leads",
						"value": "leads"
					},
					{
						"name": "SEO",
						"value": "seo"
					},
					{
						"name": "AI Personalization",
						"value": "aiPersonalization"
					},
					{
						"name": "Jobs",
						"value": "jobs"
					},
					{
						"name": "Account",
						"value": "account"
					}
				]
			},
			{
				"displayName": "Operation",
				"name": "operation",
				"type": "options",
				"noDataExpression": true,
				"displayOptions": {
					"show": {
						"resource": [
							"email"
						]
					}
				},
				"default": "verify_email",
				"options": [
					{
						"name": "Verify",
						"value": "verify_email",
						"action": "Verify Email",
						"description": "Verify one email address. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/email/verify"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Verify (Batch)",
						"value": "verify_email_batch",
						"action": "Verify Emails (Batch)",
						"description": "Verify up to 100 email addresses. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/email/verify/batch"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Find",
						"value": "find_email",
						"action": "Find Email",
						"description": "Find the email address of a named person at a domain. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/email/find"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Guess",
						"value": "guess_email",
						"action": "Guess Email",
						"description": "Guess likely email patterns for a named person at a domain. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/email/guess"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Score",
						"value": "score_email",
						"action": "Score Email",
						"description": "Score the deliverability of one email address. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/email/score"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					}
				]
			},
			{
				"displayName": "Operation",
				"name": "operation",
				"type": "options",
				"noDataExpression": true,
				"displayOptions": {
					"show": {
						"resource": [
							"enrichment"
						]
					}
				},
				"default": "enrich_company",
				"options": [
					{
						"name": "Enrich Company",
						"value": "enrich_company",
						"action": "Enrich Company",
						"description": "Company profile for a domain. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/enrich/company"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Enrich Contact",
						"value": "enrich_contact",
						"action": "Enrich Contact",
						"description": "Contact profile from an email or a domain and name. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/enrich/contact"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					}
				]
			},
			{
				"displayName": "Operation",
				"name": "operation",
				"type": "options",
				"noDataExpression": true,
				"displayOptions": {
					"show": {
						"resource": [
							"leads"
						]
					}
				},
				"default": "search_leads",
				"options": [
					{
						"name": "Start Search",
						"value": "search_leads",
						"action": "Start Lead Search",
						"description": "Start a lead search by country, industry and city (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/leads/search/jobs"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Start Local Business Search",
						"value": "search_leads_maps",
						"action": "Start Local Business Search",
						"description": "Start a search for business leads from maps listings (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/leads/search/maps/jobs"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					}
				]
			},
			{
				"displayName": "Operation",
				"name": "operation",
				"type": "options",
				"noDataExpression": true,
				"displayOptions": {
					"show": {
						"resource": [
							"seo"
						]
					}
				},
				"default": "create_seo_audit",
				"options": [
					{
						"name": "Start Site Audit",
						"value": "create_seo_audit",
						"action": "Start Site Audit",
						"description": "Site audit of up to options.depth pages (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/seo/audit"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Crawl Page",
						"value": "create_seo_crawl",
						"action": "Crawl Page",
						"description": "Fetch and parse one page (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/seo/crawl"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Start Report",
						"value": "create_seo_report",
						"action": "Start SEO Report",
						"description": "SEO report for a URL (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/seo/report"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Start Page Speed Check",
						"value": "get_pagespeed",
						"action": "Start Page Speed Check",
						"description": "Start a page speed check for one URL (async job). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/seo/pagespeed/jobs"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Check Search Ranking",
						"value": "track_serp",
						"action": "Check Search Ranking",
						"description": "Search ranking of a domain for one keyword. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/seo/serp/track"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Check Search Rankings (Batch)",
						"value": "track_serp_batch",
						"action": "Check Search Rankings (Batch)",
						"description": "Search ranking of a domain for up to 50 keywords. Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/seo/serp/batch"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					}
				]
			},
			{
				"displayName": "Operation",
				"name": "operation",
				"type": "options",
				"noDataExpression": true,
				"displayOptions": {
					"show": {
						"resource": [
							"aiPersonalization"
						]
					}
				},
				"default": "generate_ai_hook",
				"options": [
					{
						"name": "Generate Personalised Opener",
						"value": "generate_ai_hook",
						"action": "Generate Personalised Opener",
						"description": "Generate an AI hook for one lead (synchronous). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/ai/hook"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					},
					{
						"name": "Generate Subject Line",
						"value": "generate_ai_subject",
						"action": "Generate Subject Line",
						"description": "Generate an AI subject line for one lead (synchronous). Paid per call from your Meirra credit balance (https://api.meirra.com/v1/pricing).",
						"routing": {
							"request": {
								"method": "POST",
								"url": "/v1/ai/subject"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					}
				]
			},
			{
				"displayName": "Operation",
				"name": "operation",
				"type": "options",
				"noDataExpression": true,
				"displayOptions": {
					"show": {
						"resource": [
							"jobs"
						]
					}
				},
				"default": "get_job",
				"options": [
					{
						"name": "Get Result",
						"value": "get_job",
						"action": "Get Job Result",
						"description": "Poll an async job and read its result. Free.",
						"routing": {
							"request": {
								"method": "GET",
								"url": "=/v1/jobs/{{ encodeURIComponent($parameter[\"id\"]) }}"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					}
				]
			},
			{
				"displayName": "Operation",
				"name": "operation",
				"type": "options",
				"noDataExpression": true,
				"displayOptions": {
					"show": {
						"resource": [
							"account"
						]
					}
				},
				"default": "get_balance",
				"options": [
					{
						"name": "Get Credit Balance",
						"value": "get_balance",
						"action": "Get Credit Balance",
						"description": "Current prepaid credit balance. Free.",
						"routing": {
							"request": {
								"method": "GET",
								"url": "/v1/account/balance"
							},
							"output": {
								"postReceive": [
									{
										"type": "rootProperty",
										"properties": {
											"property": "data"
										}
									}
								]
							}
						}
					}
				]
			},
			{
				"displayName": "Email",
				"name": "email",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The one email address to check, such as \"jane@example.com\".",
				"routing": {
					"send": {
						"type": "body",
						"property": "email"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"verify_email"
						]
					}
				}
			},
			{
				"displayName": "Emails",
				"name": "emails",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The email addresses to verify, 1 to 100 in one request.",
				"hint": "One value per line or comma-separated",
				"routing": {
					"send": {
						"type": "body",
						"property": "emails",
						"value": "={{ String($value).split(/[\\n,]/).map((s) => s.trim()).filter(Boolean) }}"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"verify_email_batch"
						]
					}
				}
			},
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "domain"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"find_email"
						]
					}
				}
			},
			{
				"displayName": "First Name",
				"name": "firstName",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "firstName"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"find_email"
						]
					}
				}
			},
			{
				"displayName": "Last Name",
				"name": "lastName",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "lastName"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"find_email"
						]
					}
				}
			},
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "domain"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"guess_email"
						]
					}
				}
			},
			{
				"displayName": "First Name",
				"name": "firstName",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "firstName"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"guess_email"
						]
					}
				}
			},
			{
				"displayName": "Last Name",
				"name": "lastName",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "lastName"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"guess_email"
						]
					}
				}
			},
			{
				"displayName": "Email",
				"name": "email",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The one email address to score, such as \"jane@example.com\".",
				"routing": {
					"send": {
						"type": "body",
						"property": "email"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"score_email"
						]
					}
				}
			},
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "domain"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"enrich_company"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "enrichContactAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"enrich_contact"
						]
					}
				},
				"options": [
					{
						"displayName": "Email",
						"name": "email",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "email"
							}
						}
					},
					{
						"displayName": "Domain",
						"name": "domain",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "domain"
							}
						}
					},
					{
						"displayName": "First Name",
						"name": "firstName",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "firstName"
							}
						}
					},
					{
						"displayName": "Last Name",
						"name": "lastName",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "lastName"
							}
						}
					}
				]
			},
			{
				"displayName": "Country",
				"name": "country",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "country"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"search_leads"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "searchLeadsAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"search_leads"
						]
					}
				},
				"options": [
					{
						"displayName": "Query",
						"name": "query",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "query"
							}
						}
					},
					{
						"displayName": "Industry",
						"name": "industry",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "industry"
							}
						}
					},
					{
						"displayName": "City",
						"name": "city",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "city"
							}
						}
					},
					{
						"displayName": "Limit",
						"name": "limit",
						"type": "number",
						"default": 50,
						"routing": {
							"send": {
								"type": "body",
								"property": "limit"
							}
						}
					}
				]
			},
			{
				"displayName": "Query",
				"name": "query",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "query"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"search_leads_maps"
						]
					}
				}
			},
			{
				"displayName": "Country",
				"name": "country",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "country"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"search_leads_maps"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "searchLeadsMapsAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"search_leads_maps"
						]
					}
				},
				"options": [
					{
						"displayName": "City",
						"name": "city",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "city"
							}
						}
					},
					{
						"displayName": "Limit",
						"name": "limit",
						"type": "number",
						"default": 20,
						"routing": {
							"send": {
								"type": "body",
								"property": "limit"
							}
						}
					}
				]
			},
			{
				"displayName": "URL",
				"name": "url",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The full URL of the site to audit, including https://; the audit starts from this page.",
				"routing": {
					"send": {
						"type": "body",
						"property": "url"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"create_seo_audit"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "createSeoAuditAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"create_seo_audit"
						]
					}
				},
				"options": [
					{
						"displayName": "Options Depth",
						"name": "optionsDepth",
						"type": "number",
						"default": 0,
						"description": "How many pages to scan, 1 to 100 (default 10). The price depends on this page count.",
						"routing": {
							"send": {
								"type": "body",
								"property": "options.depth"
							}
						}
					}
				]
			},
			{
				"displayName": "URL",
				"name": "url",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The full URL of the one page to fetch, including https://.",
				"routing": {
					"send": {
						"type": "body",
						"property": "url"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"create_seo_crawl"
						]
					}
				}
			},
			{
				"displayName": "URL",
				"name": "url",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The full URL of the page to report on, including https://.",
				"routing": {
					"send": {
						"type": "body",
						"property": "url"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"create_seo_report"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "createSeoReportAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"create_seo_report"
						]
					}
				},
				"options": [
					{
						"displayName": "Website ID",
						"name": "websiteId",
						"type": "string",
						"default": "",
						"routing": {
							"send": {
								"type": "body",
								"property": "websiteId"
							}
						}
					}
				]
			},
			{
				"displayName": "URL",
				"name": "url",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The full URL of the page to measure, including https://.",
				"routing": {
					"send": {
						"type": "body",
						"property": "url"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"get_pagespeed"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "getPagespeedAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"get_pagespeed"
						]
					}
				},
				"options": [
					{
						"displayName": "Strategy",
						"name": "strategy",
						"type": "options",
						"default": "mobile",
						"description": "Measure as a phone (mobile, the default) or a desktop browser would load the page.",
						"options": [
							{
								"name": "mobile",
								"value": "mobile"
							},
							{
								"name": "desktop",
								"value": "desktop"
							}
						],
						"routing": {
							"send": {
								"type": "body",
								"property": "strategy"
							}
						}
					}
				]
			},
			{
				"displayName": "Keyword",
				"name": "keyword",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The search phrase to look up, exactly as a searcher would type it.",
				"routing": {
					"send": {
						"type": "body",
						"property": "keyword"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"track_serp"
						]
					}
				}
			},
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The domain to find in the results, without https:// or a path, such as \"example.com\".",
				"routing": {
					"send": {
						"type": "body",
						"property": "domain"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"track_serp"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "trackSerpAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"track_serp"
						]
					}
				},
				"options": [
					{
						"displayName": "Country",
						"name": "country",
						"type": "string",
						"default": "GB",
						"description": "The country to search from, as an ISO 3166 code such as \"GB\" or \"US\" (default GB).",
						"routing": {
							"send": {
								"type": "body",
								"property": "country"
							}
						}
					},
					{
						"displayName": "Language",
						"name": "language",
						"type": "string",
						"default": "en",
						"description": "The search language, as a language code such as \"en\" or \"de\" (default en).",
						"routing": {
							"send": {
								"type": "body",
								"property": "language"
							}
						}
					}
				]
			},
			{
				"displayName": "Keywords",
				"name": "keywords",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The search phrases to look up, 1 to 50 in one request, each exactly as a searcher would type it.",
				"hint": "One value per line or comma-separated",
				"routing": {
					"send": {
						"type": "body",
						"property": "keywords",
						"value": "={{ String($value).split(/[\\n,]/).map((s) => s.trim()).filter(Boolean) }}"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"track_serp_batch"
						]
					}
				}
			},
			{
				"displayName": "Domain",
				"name": "domain",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The domain to find in the results, without https:// or a path, such as \"example.com\".",
				"routing": {
					"send": {
						"type": "body",
						"property": "domain"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"track_serp_batch"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "trackSerpBatchAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"track_serp_batch"
						]
					}
				},
				"options": [
					{
						"displayName": "Country",
						"name": "country",
						"type": "string",
						"default": "GB",
						"description": "The country to search from, as an ISO 3166 code such as \"GB\" or \"US\" (default GB).",
						"routing": {
							"send": {
								"type": "body",
								"property": "country"
							}
						}
					},
					{
						"displayName": "Language",
						"name": "language",
						"type": "string",
						"default": "en",
						"description": "The search language, as a language code such as \"en\" or \"de\" (default en).",
						"routing": {
							"send": {
								"type": "body",
								"property": "language"
							}
						}
					}
				]
			},
			{
				"displayName": "Lead ID",
				"name": "leadId",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "leadId"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"generate_ai_hook"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "generateAiHookAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"generate_ai_hook"
						]
					}
				},
				"options": [
					{
						"displayName": "Locale",
						"name": "locale",
						"type": "string",
						"default": "en",
						"routing": {
							"send": {
								"type": "body",
								"property": "locale"
							}
						}
					},
					{
						"displayName": "Mode",
						"name": "mode",
						"type": "options",
						"default": "native",
						"options": [
							{
								"name": "native",
								"value": "native"
							},
							{
								"name": "translate",
								"value": "translate"
							}
						],
						"routing": {
							"send": {
								"type": "body",
								"property": "mode"
							}
						}
					},
					{
						"displayName": "Purpose",
						"name": "purpose",
						"type": "string",
						"default": "",
						"description": "Optional. One plain sentence saying what the email is for, e.g. the offer or the ask. The line is tied to it and never claims more. One line, no links, no template syntax. Without it the line is written with no email known.",
						"routing": {
							"send": {
								"type": "body",
								"property": "purpose"
							}
						}
					}
				]
			},
			{
				"displayName": "Lead ID",
				"name": "leadId",
				"type": "string",
				"required": true,
				"default": "",
				"routing": {
					"send": {
						"type": "body",
						"property": "leadId"
					}
				},
				"displayOptions": {
					"show": {
						"operation": [
							"generate_ai_subject"
						]
					}
				}
			},
			{
				"displayName": "Additional Fields",
				"name": "generateAiSubjectAdditionalFields",
				"type": "collection",
				"placeholder": "Add Field",
				"default": {},
				"displayOptions": {
					"show": {
						"operation": [
							"generate_ai_subject"
						]
					}
				},
				"options": [
					{
						"displayName": "Locale",
						"name": "locale",
						"type": "string",
						"default": "en",
						"routing": {
							"send": {
								"type": "body",
								"property": "locale"
							}
						}
					},
					{
						"displayName": "Mode",
						"name": "mode",
						"type": "options",
						"default": "native",
						"options": [
							{
								"name": "native",
								"value": "native"
							},
							{
								"name": "translate",
								"value": "translate"
							}
						],
						"routing": {
							"send": {
								"type": "body",
								"property": "mode"
							}
						}
					},
					{
						"displayName": "Purpose",
						"name": "purpose",
						"type": "string",
						"default": "",
						"description": "Optional. One plain sentence saying what the email is for, e.g. the offer or the ask. The line is tied to it and never claims more. One line, no links, no template syntax. Without it the line is written with no email known.",
						"routing": {
							"send": {
								"type": "body",
								"property": "purpose"
							}
						}
					}
				]
			},
			{
				"displayName": "ID",
				"name": "id",
				"type": "string",
				"required": true,
				"default": "",
				"description": "The `jobId` returned when the job was created.",
				"displayOptions": {
					"show": {
						"operation": [
							"get_job"
						]
					}
				}
			}
		]
	};
}
