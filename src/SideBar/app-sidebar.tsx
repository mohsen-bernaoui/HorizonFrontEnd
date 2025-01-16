import * as React from "react";
import {
  User,
  Users,
  UserCog,
  School,
  Home,
  GraduationCap,
  BookText,
  Receipt,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { NavUser } from "@/SideBar/SidebarContent/nav-user";
import { getUserName, getUserRole } from "@/utils/auth";
import { Collapsible } from "@/components/ui/collapsible";

const getFilteredNavMain = () => {
  const role = getUserRole();

  const navMain = [
    {
      title: "Personnel et Étudiants",
      items: [
        { title: "Étudiants", url: "/Etudiants", icon: User },
        { title: "Enseignants", url: "/Enseignant", icon: Users },
        {
          title: "Liste des Utilisateurs",
          url: "/list-sub-admin",
          icon: UserCog,
        }
      ],
    },
    {
      title: "Ressources",
      items: [
        { title: "Classes", url: "/Classe", icon: Home },
        { title: "Formation", url: "/Formations", icon: GraduationCap },
        { title: "Cours", url: "/Courses", icon: BookText },
        { title: "Salles", url: "/Salles", icon: School },
        { title: "Factures", url: "/Factures", icon: Receipt },
      ],
    },
  ];

  if (role === "sub-admin") {
    return navMain.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) => item.title !== "Liste des Utilisateurs"
      ),
    }));
  }

  return navMain;
};

function NavItem({
  item,
  collapsed,
}: {
  item: { title: string; url: string; icon?: React.ElementType };
  collapsed: boolean;
}) {
  const Icon = item.icon || React.Fragment;
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link
                to={item.url}
                className={cn(
                  "flex items-center gap-2 py-2",
                  collapsed ? "justify-center" : "px-2"
                )}
              >
                {item.icon && <Icon className="h-4 w-4" />}
                {!collapsed && <span>{item.title}</span>}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </TooltipTrigger>
        {collapsed && (
          <TooltipContent side="right">{item.title}</TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}

function NavGroup({
  group,
  collapsed,
}: {
  group: {
    title: string;
    items: Array<{ title: string; url: string; icon?: React.ElementType }>;
  };
  collapsed: boolean;
}) {
  return (
    <SidebarMenu>
      <Collapsible defaultOpen className="group/collapsible">
        {!collapsed && (
          <div className="mb-2 px-3 text-xs font-semibold uppercase text-muted-foreground">
            {group.title}
          </div>
        )}
        {group.items.map((item) => (
          <NavItem key={item.title} item={item} collapsed={collapsed} />
        ))}
      </Collapsible>
    </SidebarMenu>
  );
}

export default function AppSidebarFrancais() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter(Boolean);
  const [collapsed, setCollapsed] = React.useState(false);
  const filteredNavMain = getFilteredNavMain();

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar
          className={cn(
            "border-r transition-all duration-300 ease-in-out",
            collapsed ? "w-16" : "w-64"
          )}
          collapsible="icon"
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
        >
          <SidebarHeader className="p-4">
            {!collapsed && (
              <h2 className="text-lg font-semibold">Horizon Formation</h2>
            )}
          </SidebarHeader>
          <SidebarContent>
            {filteredNavMain.map((group) => (
              <NavGroup key={group.title} group={group} collapsed={collapsed} />
            ))}
          </SidebarContent>
          <SidebarFooter className="p-4">
            <NavUser
              user={{
                name: getUserName(),
                avatar: `https://api.dicebear.com/6.x/initials/svg?seed=${getUserName()}`,
              }}
            />
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex flex-1 flex-col w-full h-full overflow-hidden">
          <header className="flex h-16 shrink-0 items-center gap-2 px-4 border-b">
            <SidebarTrigger onClick={() => setCollapsed(!collapsed)} />
            <Separator orientation="vertical" className="h-4 mr-2" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    as={Link}
                    to="/"
                    className="text-foreground hover:text-primary"
                  >
                    Tableau de bord
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {pathnames.map((segment, index) => {
                  const url = `/${pathnames.slice(0, index + 1).join("/")}`;
                  return (
                    <React.Fragment key={url}>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink as={Link} to={url}>
                          {segment.replace(/-/g, " ")}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                    </React.Fragment>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <main className="flex-1 w-full p-4 overflow-auto">
            <Outlet />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
