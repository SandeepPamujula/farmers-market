import ProfileCard from "./ProfileCard";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof ProfileCard> = {
  title: "Components/ProfileCard",
  component: ProfileCard,
};

export default meta;
type Story = StoryObj<typeof ProfileCard>;

export const Default: Story = {
  args: {
    profile: {
      id: 1,
      name: "John Doe",
      role: "Farmer",
      products: ["Apples", "Honey"],
    },
  },
};

