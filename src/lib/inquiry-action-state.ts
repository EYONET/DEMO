export type InquiryField =
  | "customer_name"
  | "email"
  | "phone"
  | "city"
  | "postal_code"
  | "property_type"
  | "size_or_room_count"
  | "move_cleaning_type"
  | "service_id"
  | "message";

export type InquiryActionState = {
  fieldErrors?: Partial<Record<InquiryField, string[]>>;
  message?: string;
  success?: boolean;
};
