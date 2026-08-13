import {
  Menu,
  ChevronDown,
  BarChart3,
  Sparkles,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const productItems = [
  {
    title: "Analytics",
    description: "Understand your business with powerful analytics.",
    icon: BarChart3,
  },
  {
    title: "Automation",
    description: "Automate repetitive tasks and workflows.",
    icon: Zap,
  },
  {
    title: "AI Tools",
    description: "Build smarter workflows with AI.",
    icon: Sparkles,
  },
];

const solutionsItems = [
  {
    title: "Startups",
    description: "Move faster and build better products.",
  },
  {
    title: "Teams",
    description: "Keep your entire team aligned.",
  },
  {
    title: "Enterprise",
    description: "Powerful tools for growing companies.",
  },
];

const resourcesItems = [
  {
    title: "Documentation",
    description: "Learn how Nexa works.",
  },
  {
    title: "Blog",
    description: "Ideas, guides and product updates.",
  },
  {
    title: "Help Center",
    description: "Get answers to common questions.",
  },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a
          href="/"
          className="text-xl font-semibold tracking-tight text-neutral-950"
        >
          Nexa
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex">

          {/* Product */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="gap-1 text-sm font-medium text-neutral-600 hover:text-neutral-950"
              >
                Product
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              className="w-80 p-2"
            >
              {productItems.map((item) => {
                const Icon = item.icon;

                return (
                  <DropdownMenuItem
                    key={item.title}
                    className="flex cursor-pointer gap-3 p-3"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0" />

                    <div>
                      <div className="font-medium">
                        {item.title}
                      </div>

                      <div className="text-xs text-neutral-500">
                        {item.description}
                      </div>
                    </div>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Solutions */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="gap-1 text-sm font-medium text-neutral-600 hover:text-neutral-950"
              >
                Solutions
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              className="w-72 p-2"
            >
              {solutionsItems.map((item) => (
                <DropdownMenuItem
                  key={item.title}
                  className="cursor-pointer p-3"
                >
                  <div>
                    <div className="font-medium">
                      {item.title}
                    </div>

                    <div className="text-xs text-neutral-500">
                      {item.description}
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Pricing */}
          <Button
            variant="ghost"
            asChild
            className="text-sm font-medium text-neutral-600 hover:text-neutral-950"
          >
            <a href="#pricing">Pricing</a>
          </Button>

          {/* Resources */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="gap-1 text-sm font-medium text-neutral-600 hover:text-neutral-950"
              >
                Resources
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="start"
              className="w-72 p-2"
            >
              {resourcesItems.map((item) => (
                <DropdownMenuItem
                  key={item.title}
                  className="cursor-pointer p-3"
                >
                  <div>
                    <div className="font-medium">
                      {item.title}
                    </div>

                    <div className="text-xs text-neutral-500">
                      {item.description}
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" asChild>
            <a href="/login">Log in</a>
          </Button>

          <Button asChild>
            <a href="/signup">Start free</a>
          </Button>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[320px] sm:w-[380px]"
            >
              <SheetHeader>
                <SheetTitle className="text-left text-xl">
                  Nexa
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-8 flex flex-col gap-2">

                <a
                  href="#product"
                  className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-neutral-100"
                >
                  Product
                </a>

                <a
                  href="#solutions"
                  className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-neutral-100"
                >
                  Solutions
                </a>

                <a
                  href="#pricing"
                  className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-neutral-100"
                >
                  Pricing
                </a>

                <a
                  href="#resources"
                  className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-neutral-100"
                >
                  Resources
                </a>

                <div className="my-4 h-px bg-neutral-200" />

                <Button
                  variant="outline"
                  asChild
                >
                  <a href="/login">Log in</a>
                </Button>

                <Button asChild>
                  <a href="/signup">Start free</a>
                </Button>

              </nav>
            </SheetContent>
          </Sheet>
        </div>

      </div>
    </header>
  );
}