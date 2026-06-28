import { Injectable, Logger } from '@nestjs/common';
import { Lawyer } from '../lawyers/lawyer.entity';
import { Lead } from '../leads/lead.entity';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async notifyLawyerAboutNewLead(lawyer: Lawyer, lead: Lead): Promise<void> {
    // TODO: тут підключити реальний транспорт — FCM push або email через SendGrid
    // можна також кинути подію через EventEmitter і обробляти окремо
    this.logger.log(`New lead #${lead.id} assigned to lawyer "${lawyer.name}"`);
  }
}
