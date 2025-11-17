import type { Meta, StoryObj } from "@storybook/react";
import DeepDive from "@/components/DeepDive";

const meta = {
  title: "Components/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Deep Dive Analysis",
    description: "Explore detailed insights and comprehensive information",
    sections: [
      {
        id: "1",
        title: "Overview",
        content:
          "This section provides a comprehensive overview of the topic, covering key concepts and foundational knowledge that will help you understand the deeper aspects discussed in subsequent sections.",
        tags: ["Introduction", "Basics"],
      },
      {
        id: "2",
        title: "Technical Details",
        content:
          "Dive into the technical specifications, implementation details, and architectural decisions. This section explores the underlying mechanisms and provides insights into how everything works together.",
        tags: ["Technical", "Advanced"],
      },
      {
        id: "3",
        title: "Best Practices",
        content:
          "Learn about industry-standard best practices, common patterns, and recommended approaches. This section helps you avoid common pitfalls and implement solutions effectively.",
        tags: ["Guidelines", "Tips"],
      },
    ],
  },
};

export const CustomContent: Story = {
  args: {
    title: "Product Documentation",
    description:
      "Comprehensive guide to understanding our product features and capabilities",
    sections: [
      {
        id: "getting-started",
        title: "Getting Started",
        content:
          "Welcome to our product! This section will walk you through the initial setup process, account creation, and basic navigation. We'll cover everything you need to know to get up and running quickly.",
        tags: ["Beginner", "Setup"],
      },
      {
        id: "features",
        title: "Key Features",
        content:
          "Discover the powerful features that make our product unique. From advanced analytics to seamless integrations, learn how each feature can benefit your workflow and increase productivity.",
        tags: ["Features", "Benefits"],
      },
      {
        id: "troubleshooting",
        title: "Troubleshooting",
        content:
          "Having issues? This section covers common problems and their solutions. Find step-by-step guides to resolve the most frequently encountered issues and get back to work quickly.",
        tags: ["Support", "Help"],
      },
    ],
  },
};

export const SingleSection: Story = {
  args: {
    title: "Quick Reference",
    description: "Essential information at a glance",
    sections: [
      {
        id: "reference",
        title: "API Reference",
        content:
          "This comprehensive API reference provides detailed information about all available endpoints, request/response formats, authentication methods, and usage examples. Use this as your go-to resource for integration.",
        tags: ["API", "Reference", "Documentation"],
      },
    ],
  },
};

export const NoTags: Story = {
  args: {
    title: "Clean Layout",
    description: "Sections without tags for a cleaner appearance",
    sections: [
      {
        id: "intro",
        title: "Introduction",
        content:
          "This is an introduction section without any tags. The layout remains clean and focused on the content itself, perfect for situations where categorization isn't necessary.",
      },
      {
        id: "details",
        title: "Detailed Information",
        content:
          "Here's another section with detailed information. Notice how the absence of tags creates a more streamlined appearance while maintaining full functionality.",
      },
    ],
  },
};
