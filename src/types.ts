export type Step =
  | "input"
  | "quote"
  | "exitIntercept"
  | "predicting"
  | "offer"
  | "waiting"
  | "notified"
  | "confirmed"
  | "cancelled";

export type BookingSource = "surge" | "drop";

export interface BookingContext {
  price: number;
  source: BookingSource;
}

export type CancelReason = "rejected" | "ignored" | null;

export type Tone = "muted" | "surge" | "drop" | "danger";
