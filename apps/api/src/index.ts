import { Elysia } from 'elysia';
import { logger } from './config/logger';
import { env } from './config/env';
import { OtelModule } from './config/otel';
import { SwaggerModule } from './config/swagger';
import { BetterAuthModule } from './config/auth';

const app = new Elysia()
	.use(OtelModule)
	.use(SwaggerModule)
	.use(BetterAuthModule)
	.get('/health', () => 'OK')
	.listen(env.PORT || 3333);

logger.info(`Server is running at ${app.server?.hostname}:${app.server?.port}`);
