import { AddCourseFormData } from "@/lib/schemas";
import { MotionProps as OriginalMotionProps } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { IUser } from "./user";

declare module "framer-motion" {
  interface MotionProps extends OriginalMotionProps {
    className?: string;
  }
}

export interface HeaderProps {
  title: string;
  subtitle: string;
}

export interface SidebarLinkProps {
  href: string;
  icon: LucideIcon;
  label: string;
}

export interface ImagePreviewsProps {
  images: string[];
}

export interface HeaderProps {
  title: string;
  subtitle: string;
}

export interface NavbarProps {
  isDashboard: boolean;
}

export interface AddCourseFormProps {
  onSubmit: (
    data: AddCourseFormData,
    imageFiles: File[],
    resetForm: () => void
  ) => Promise<void>;
  // userType: "admin" | "user" | undefined;
}

export interface User {
  userInfo: IUser;
  userRole: "admin" | "user";
}
