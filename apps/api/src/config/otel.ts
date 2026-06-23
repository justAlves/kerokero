import { opentelemetry } from '@elysiajs/opentelemetry';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-node';
import Elysia from 'elysia';

export const OtelModule = new Elysia({ name: 'OtelModule' }).use(
	opentelemetry({
		serviceName: 'kerokero-api',
		spanProcessors: [
			new BatchSpanProcessor(
				new OTLPTraceExporter({
					url: 'http://localhost:4318/v1/traces',
				}),
			),
		],
	}),
);
