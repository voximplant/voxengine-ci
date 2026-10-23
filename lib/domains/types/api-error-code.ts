import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const nodeRequire = createRequire(__filename);
const clientEntry = nodeRequire.resolve('@voximplant/apiclient-nodejs');
const enumsModule = nodeRequire(join(dirname(clientEntry), 'Enums.js')) as {
  APIErrorCode: Record<number, string>;
};

export const APIErrorCode = enumsModule.APIErrorCode;
