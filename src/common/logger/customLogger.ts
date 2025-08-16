import { LoggerService, Injectable } from '@nestjs/common';
import 'colors';  // Import colors globally

@Injectable()
export class CustomLogger implements LoggerService {
  private getFormattedTimestamp(): string {
    const now = new Date();
    // Convert to BDT (UTC +6)
    const bdtTime = new Date(now.getTime() + 6 * 60 * 60 * 1000); // Adding 6 hours for BDT
    return bdtTime.toISOString().replace('T', ' ').slice(0, 19); // Format it as 'YYYY-MM-DD HH:mm:ss'
  }

  log(message: string) {
    const timestamp = this.getFormattedTimestamp();
    if (message.includes('Nest application successfully started')) {
      console.log(`[${timestamp}] [LOG]: ${message.green}!`);
    } else if (message.includes('Starting Nest application')) {
      console.log(`[${timestamp}] [LOG]: ${message.blue}!`);
    }
  }

  error(message: string) {}
  warn(message: string) {}
  debug(message: string) {}
  verbose(message: string) {}
}

