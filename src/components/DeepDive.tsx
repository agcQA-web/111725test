import { useState } from "react";
import { ChevronDown, ChevronUp, Info } from "lucide-react";
import Test from "@/components/Test";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface DeepDiveSection {
  id: string;
  title: string;
  content: string;
  tags?: string[];
}

interface DeepDiveProps {
  title?: string;
  description?: string;
  sections?: DeepDiveSection[];
}

export default function DeepDive({
  title = "Deep Dive Analysis",
  description = "Explore detailed insights and comprehensive information",
  sections = [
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
}: DeepDiveProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(["1"])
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
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Info className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          </div>
          <p className="text-muted-foreground text-lg">{description}</p>
        </div>

        {/* Sections */}
        <Test
          sections={sections}
          expandedSections={expandedSections}
          onToggleSection={toggleSection}
        />

        {/* Expand/Collapse All */}
        <div className="flex justify-center pt-4">
          <button
            onClick={() => {
              if (expandedSections.size === sections.length) {
                setExpandedSections(new Set());
              } else {
                setExpandedSections(new Set(sections.map((s) => s.id)));
              }
            }}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-accent rounded-lg transition-colors"
          >
            {expandedSections.size === sections.length ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Collapse All
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Expand All
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}