import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface Section {
  id: string;
  title: string;
  content: string;
  tags?: string[];
}

interface TestProps {
  sections?: Section[];
  expandedSections?: Set<string>;
  onToggleSection?: (sectionId: string) => void;
}

export default function Test({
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
  ],
  expandedSections = new Set(["1"]),
  onToggleSection = () => {},
}: TestProps) {
  return (
    <div className="space-y-4">
      {sections.map((section) => {
        const isExpanded = expandedSections.has(section.id);

        return (
          <div
            key={section.id}
            className="border border-border rounded-xl overflow-hidden bg-card transition-shadow hover:shadow-md"
          >
            {/* Section Header */}
            <button
              onClick={() => onToggleSection(section.id)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-card-foreground">
                  {section.title}
                </h2>
                {section.tags && section.tags.length > 0 && (
                  <div className="flex gap-2">
                    {section.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <div
                className={cn(
                  "transition-transform duration-200",
                  isExpanded && "rotate-180"
                )}
              >
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              </div>
            </button>

            {/* Section Content */}
            <div
              className={cn(
                "overflow-hidden transition-all duration-300",
                isExpanded ? "max-h-96" : "max-h-0"
              )}
            >
              <div className="px-6 py-4 border-t border-border bg-muted/30">
                <p className="text-muted-foreground leading-relaxed">
                  {section.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
