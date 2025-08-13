import navigation from "@/components/headers/Navigation";
import { Login } from "@/components/logins";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { navItems } from "@/lib/classnames";
import { cn } from "@/lib/utils";
import React, { Fragment } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="h-24 p-4 flex shadow items-center">
      <div className="flex items-center justify-between w-full gap-6">
        <Link
        to="/"
        className="text-5xl tracking-widest text-red-500 font-bold text-shadow"
      >
        DUKE
      </Link>
      <NavigationMenu>
        <NavigationMenuList>
          {navigation.map((item, index) => (
            <Fragment key={index}>
              {item.hasSub && (
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{item.name}</NavigationMenuTrigger>
                  <NavigationMenuContent className="p-4 grid grid-cols-2 min-w-96">
                    {item.subs.map((subItem, subIndex) => (
                      <NavigationMenuLink
                        key={subIndex}
                        className={cn(navItems)}
                      >
                        {subItem.name}
                      </NavigationMenuLink>
                    ))}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              )}
              {!item.hasSub && (
                <NavigationMenuItem>
                  <NavigationMenuLink className={cn("text-sm font-medium")}>
                    {item.name}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )}
            </Fragment>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <div className="flex items-center gap-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Đăng nhập / Đăng ký</Button>
          </DialogTrigger>
          <DialogContent showCloseButton={false} className={"min-w-[700px] p-0"}>
            <DialogTitle></DialogTitle>
            <Login />
          </DialogContent>
        </Dialog>
        <Button variant={'outline'} size={'lg'} className="text-sm font-medium">
          Đăng tin
        </Button>
      </div>
      </div>
    </div>
  );
};

export default Header;
