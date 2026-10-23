import { VoximplantApiClient } from '@voximplant/apiclient-nodejs';

import { LogMessageGeneratorFactory } from '../../utils/log-message-generator';

export function isCredentialsFileParseError(error: Error): boolean {
  return (
    error.name === 'SyntaxError' &&
    (error.message.includes('JSON input') ||
      error.message.includes('is not valid JSON'))
  );
}

export class VoximplantContext {
  client: VoximplantApiClient;

  private lmg: LogMessageGeneratorFactory =
    LogMessageGeneratorFactory.getInstance();

  constructor(private credentials: string, private host?: string) {}

  init = async (): Promise<void> => {
    this.client = new VoximplantApiClient({
      pathToCredentials: this.credentials,
      host: this.host,
    });

    try {
      await this.client.ready();
    } catch (error) {
      const credentialsError = error as NodeJS.ErrnoException;
      if (credentialsError.code === 'ENOENT') {
        console.error(
          this.lmg.generate('ERR__INIT_FAILED', this.constructor.name),
        );
      }
      if (error instanceof Error && isCredentialsFileParseError(error)) {
        console.error(
          this.lmg.generate(
            'ERR__INIT_FAILED_WRONG_CREDENTIALS_FILE_FORMAT',
            this.constructor.name,
          ),
        );
      }
      throw error;
    }

    console.info(
      this.lmg.generate('INFO__INIT_SUCCESS', this.constructor.name),
    );
  };
}
