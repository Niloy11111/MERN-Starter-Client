export interface IProduct {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  thumbnail: string;
  isActive: boolean;
  numberOfReviews: number;
  averageRating?: number;
  ratingCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IApplication {
  id: number;
  applicationDate: Date;
  status: ApplicationStatus;
  property: Record<string, any>;
  landlordContactNumber: string;
  tenant: Record<string, any>;
  name: string;
  email: string;
  phoneNumber: string;
  message?: string;
  leaseId?: number;
  startDate: Date;
  endDate: Date;

  // for solve error

  _id?: string;
  // _id?: string | undefined;
}

export interface ILease {
  id: number;
  startDate: Date;
  endDate: Date;
  rent: number;
  deposit: number;
  propertyId: number;
  tenantCognitoId: string;
  applicationId?: number;
  payments: IPayment[];
}

export interface IPayment {
  id: number;
  amountDue: number;
  amountPaid: number;
  dueDate: Date;
  paymentDate: Date;
  paymentStatus: PaymentStatus;
  leaseId: number;
}

enum ApplicationStatus {
  Pending = "Pending",
  Denied = "Denied",
  Approved = "Approved",
}

enum PaymentStatus {
  Pending = "Pending",
  Paid = "Paid",
  Failed = "Failed",
  // PartiallyPaid = "PartiallyPaid",
  // Overdue = "Overdue",
}
