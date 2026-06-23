import { swagger } from '@elysiajs/swagger';
import Elysia from 'elysia';

export const SwaggerModule = new Elysia({ name: 'SwaggerModule' }).use(
	swagger({
		documentation: {
			info: {
				title: 'Kerokero API',
				version: '1.0.0',
			},
		},
	}),
);
