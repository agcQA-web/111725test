import { Button } from "@/components/ui/button";
import { Loader2, Mail, Download, Heart, Settings } from "lucide-react";

export default function ButtonShowcase() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Button Showcase</h1>
          <p className="text-muted-foreground">
            Explore all button variants and sizes available in the design system
          </p>
        </div>

        {/* Variants Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Variants</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant={"destructive"}>Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>
        </section>

        {/* Sizes Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Sizes</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* With Icons Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">With Icons</h2>
            <div className="flex flex-wrap gap-4">
              <Button>
                <Mail className="mr-2 h-4 w-4" />
                Login with Email
              </Button>
              <Button variant="secondary">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </div>
          </div>
        </section>

        {/* Loading States Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Loading States</h2>
            <div className="flex flex-wrap gap-4">
              <Button disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading
              </Button>
              <Button variant="secondary" disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing
              </Button>
              <Button variant="outline" disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </Button>
            </div>
          </div>
        </section>

        {/* Disabled States Section */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Disabled States</h2>
            <div className="flex flex-wrap gap-4">
              <Button disabled>Default Disabled</Button>
              <Button variant="secondary" disabled>
                Secondary Disabled
              </Button>
              <Button variant="destructive" disabled>
                Destructive Disabled
              </Button>
              <Button variant="outline" disabled>
                Outline Disabled
              </Button>
            </div>
          </div>
        </section>

        {/* All Combinations Grid */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">All Combinations</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-semibold">Variant</th>
                    <th className="text-left p-4 font-semibold">Small</th>
                    <th className="text-left p-4 font-semibold">Default</th>
                    <th className="text-left p-4 font-semibold">Large</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-medium">Default</td>
                    <td className="p-4">
                      <Button size="sm">Button</Button>
                    </td>
                    <td className="p-4">
                      <Button size="default">Button</Button>
                    </td>
                    <td className="p-4">
                      <Button size="lg">Button</Button>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium">Secondary</td>
                    <td className="p-4">
                      <Button variant="secondary" size="sm">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="secondary" size="default">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="secondary" size="lg">
                        Button
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium">Destructive</td>
                    <td className="p-4">
                      <Button variant="destructive" size="sm">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="destructive" size="default">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="destructive" size="lg">
                        Button
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium">Outline</td>
                    <td className="p-4">
                      <Button variant="outline" size="sm">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="outline" size="default">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="outline" size="lg">
                        Button
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-medium">Ghost</td>
                    <td className="p-4">
                      <Button variant="ghost" size="sm">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="default">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="lg">
                        Button
                      </Button>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">Link</td>
                    <td className="p-4">
                      <Button variant="link" size="sm">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="link" size="default">
                        Button
                      </Button>
                    </td>
                    <td className="p-4">
                      <Button variant="link" size="lg">
                        Button
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
