import { Feather } from "@expo/vector-icons";

export type Tab = {
  href: string;
  label: string;
  icon: React.ComponentProps<typeof Feather>["name"];
};
