import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { Email, EmailDocument } from './schemas/email.schema';
import { SendEmailDto } from './dto/send-email.dto';
import { EmailLogsDto } from './dto/email-logs.dto';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter;

  constructor(
    @InjectModel(Email.name) private emailModel: Model<EmailDocument>,
    @InjectQueue('email') private emailQueue: Queue,
  ) {
    this.initializeTransporter();
  }

  private async initializeTransporter() {
    // Using Gmail SMTP for demo purposes
    // In production, use proper SMTP configuration
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendEmail(sendEmailDto: SendEmailDto): Promise<{ id: string; message: string }> {
    try {
      // Create email record in database
      const email = new this.emailModel({
        ...sendEmailDto,
        status: 'pending',
        attempts: 0,
        maxAttempts: 3,
      });
      
      const savedEmail = await email.save();
      
      // Add job to queue
      await this.emailQueue.add('send-email', {
        emailId: savedEmail._id.toString(),
        ...sendEmailDto,
      });

      this.logger.log(`Email queued for ${sendEmailDto.to} with ID: ${savedEmail._id}`);
      
      return {
        id: savedEmail._id.toString(),
        message: 'Email has been queued for delivery',
      };
    } catch (error) {
      this.logger.error(`Failed to queue email: ${error.message}`);
      throw error;
    }
  }

  async getEmailLogs(query: EmailLogsDto) {
    const { page = 1, limit = 10, status, startDate, endDate } = query;
    const skip = (page - 1) * limit;

    // Build filter
    const filter: any = {};
    if (status) filter.status = status;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    // Get paginated results
    const emails = await this.emailModel
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();

    // Get total count
    const total = await this.emailModel.countDocuments(filter);

    // Get today's statistics
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayStats = await this.emailModel.aggregate([
      {
        $match: {
          createdAt: { $gte: today, $lt: tomorrow }
        }
      },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const stats = {
      totalToday: 0,
      successfulToday: 0,
      failedToday: 0,
      pendingToday: 0,
    };

    todayStats.forEach(stat => {
      if (stat._id === 'sent') stats.successfulToday = stat.count;
      else if (stat._id === 'failed') stats.failedToday = stat.count;
      else if (stat._id === 'pending') stats.pendingToday = stat.count;
      stats.totalToday += stat.count;
    });

    return {
      emails,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      stats,
    };
  }

  async processEmailJob(jobData: any): Promise<void> {
    const { emailId, to, subject, body } = jobData;
    
    try {
      this.logger.log(`Processing email job for ID: ${emailId}`);
      
      // Update attempts
      await this.emailModel.findByIdAndUpdate(emailId, {
        $inc: { attempts: 1 }
      });

      // Send email
      await this.transporter.sendMail({
        from: process.env.EMAIL_USER,
        to,
        subject,
        text: body,
        html: body,
      });

      // Update status to sent
      await this.emailModel.findByIdAndUpdate(emailId, {
        status: 'sent',
        sentAt: new Date(),
      });

      this.logger.log(`Email sent successfully to ${to}`);
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}: ${error.message}`);
      
      // Check if max attempts reached
      const email = await this.emailModel.findById(emailId);
      if (email.attempts >= email.maxAttempts) {
        await this.emailModel.findByIdAndUpdate(emailId, {
          status: 'failed',
          failedAt: new Date(),
          errorDetails: error.message,
        });
        this.logger.error(`Email marked as failed after ${email.attempts} attempts`);
      } else {
        // Re-queue for retry
        throw error;
      }
    }
  }

  async getEmailById(id: string): Promise<EmailDocument | null> {
    return this.emailModel.findById(id).exec();
  }
}
