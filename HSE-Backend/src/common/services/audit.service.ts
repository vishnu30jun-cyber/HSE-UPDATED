import { Injectable, Logger } from '@nestjs/common';

export interface AuditLog {
  userId: string;
  action: string;
  module: string;
  description: string;
  timestamp?: Date;
  ipAddress?: string;
  userAgent?: string;
  status: 'SUCCESS' | 'FAILURE';
  details?: Record<string, any>;
}

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);
  private auditLogs: AuditLog[] = [];

  log(auditLog: AuditLog): void {
    const logEntry = {
      ...auditLog,
      timestamp: new Date(),
    };

    this.auditLogs.push(logEntry);

    // Log to console/file in production
    if (logEntry.status === 'FAILURE') {
      this.logger.warn(
        `AUDIT: User ${logEntry.userId} - ${logEntry.action} - ${logEntry.module} - ${logEntry.description}`,
      );
    } else {
      this.logger.log(
        `AUDIT: User ${logEntry.userId} - ${logEntry.action} - ${logEntry.module} - ${logEntry.description}`,
      );
    }

    // In production, save to database or external audit log
    this.saveAuditLog(logEntry);
  }

  getAuditLogs(userId?: string, limit: number = 100): AuditLog[] {
    let logs = this.auditLogs;
    if (userId) {
      logs = logs.filter(log => log.userId === userId);
    }
    return logs.slice(-limit);
  }

  private saveAuditLog(auditLog: AuditLog): void {
    // TODO: Save to database or external service
    // For now, just in-memory storage
  }
}
