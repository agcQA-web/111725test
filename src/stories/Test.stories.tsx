import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Test from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component to handle state for interactive stories
const TestWithState = (args: any) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(args.expandedSections || [])
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  return (
    <Test
      sections={args.sections}
      expandedSections={expandedSections}
      onToggleSection={toggleSection}
    />
  );
};

export const Default: Story = {
  render: (args) => <TestWithState {...args} />,
  args: {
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
    ],
    expandedSections: ["1"],
  },
};

export const MultipleSections: Story = {
  render: (args) => <TestWithState {...args} />,
  args: {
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
    expandedSections: ["1"],
  },
};

export const AllExpanded: Story = {
  render: (args) => <TestWithState {...args} />,
  args: {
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
    ],
    expandedSections: ["1", "2"],
  },
};
