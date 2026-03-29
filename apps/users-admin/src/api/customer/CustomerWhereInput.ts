import { StringFilter } from "../../util/StringFilter";
import { JsonFilter } from "../../util/JsonFilter";

export type CustomerWhereInput = {
  id?: StringFilter;
  name?: JsonFilter;
};
