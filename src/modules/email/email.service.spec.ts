import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { getQueueToken } from '@nestjs/bull';
import { EmailService } from './email.service';
import { Email, EmailDocument } from './schemas/email.schema';
import { SendEmailDto } from './dto/send-email.dto';

describe('EmailService', () => {
  let service: EmailService;
  let mockEmailModel: any;
  let mockEmailQueue: any;

  beforeEach(async () => {
    mockEmailModel = jest.fn().mockImplementation(() => ({
      save: jest.fn().mockResolvedValue({ _id: 'mock-id' }),
    }));
    mockEmailModel.find = jest.fn();
    mockEmailModel.findById = jest.fn();
    mockEmailModel.findByIdAndUpdate = jest.fn();
    mockEmailModel.countDocuments = jest.fn();
    mockEmailModel.aggregate = jest.fn();

    mockEmailQueue = {
      add: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailService,
        {
          provide: getModelToken(Email.name),
          useValue: mockEmailModel,
        },
        {
          provide: getQueueToken('email'),
          useValue: mockEmailQueue,
        },
      ],
    }).compile();

    service = module.get<EmailService>(EmailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('sendEmail', () => {
    it('should queue an email successfully', async () => {
      const sendEmailDto: SendEmailDto = {
        to: 'test@example.com',
        subject: 'Test Subject',
        body: 'Test Body',
      };

      const mockEmail = {
        _id: 'mock-id',
        save: jest.fn().mockResolvedValue({ _id: 'mock-id' }),
      };

      // mockEmailModel is now a constructor function
      mockEmailQueue.add.mockResolvedValue(undefined);

      const result = await service.sendEmail(sendEmailDto);

      expect(result.id).toBe('mock-id');
      expect(result.message).toBe('Email has been queued for delivery');
      expect(mockEmailQueue.add).toHaveBeenCalledWith('send-email', {
        emailId: 'mock-id',
        ...sendEmailDto,
      });
    });
  });
});
