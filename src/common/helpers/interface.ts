import mongoose from 'mongoose';

interface IAuditTrail {
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date;
  created_by?: string;
  updated_by?: string;
  deleted_by?: string;
  created_detail?: string;
  updated_detail?: string;
  deleted_detail?: string;
  admin_note?: string;
}

interface ICommon {
  _id: mongoose.Types.ObjectId;
  is_deleted: boolean;
  audit_trails: IAuditTrail;
}

interface IUniqueSequence {
  order_nbr?: number;
  chain_serial_nbr?: number;
  store_serial_nbr?: number;
  store_daily_serial_nbr?: number;
}

interface UploadToS3Params {
  payload: {
    fileData: Buffer;
    fileName: string;
    contentType: string;
    folderPath: string;
    isResizeImage: boolean;
    quality: number;
    height: number;
    width: number;
    imageType: "webp" | "jpeg" | "jpg" | "png" | "gif";
    extension: string;
  };
  cloud: {
    cloudName: "r2" | "robi";
  };
}

interface UploadResponseS3 {
  fullUrl: string;
  fullPath: string;
  shortPath: string;
  folder: string;
}

export { ICommon, IAuditTrail, IUniqueSequence, UploadToS3Params, UploadResponseS3 };
