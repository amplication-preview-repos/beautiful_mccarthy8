import { JsonValue } from "type-fest";

export type Customer = {
  createdAt: Date;
  id: string;
  name: JsonValue;
  updatedAt: Date;
};
